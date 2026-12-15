import path from "node:path";
import type { Rental, User } from "../payload-types";
import { APIError, type CollectionConfig } from "payload";
import { adminOnly, publishedOrStaff, staffOnly } from "./access";
import { rentalCategories, validateStock } from "../lib/rentals";

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "Benutzer", plural: "Benutzer" },
  auth: true,
  hooks: {
    beforeChange: [
      ({ data, operation, req, context }) => {
        // Payload's first-register endpoint bypasses collection access. Bootstrap only via CLI.
        if (
          operation === "create" &&
          req.user?.role !== "admin" &&
          context.bootstrap !== true
        )
          throw new APIError(
            "Benutzer können nur durch die Administration angelegt werden.",
            403,
          );
        return data;
      },
    ],
  },
  admin: { useAsTitle: "email" },
  access: {
    create: adminOnly,
    read: ({ req }) =>
      req.user?.role === "admin"
        ? true
        : req.user
          ? { id: { equals: req.user.id } }
          : false,
    update: ({ req, data: input }) => {
      const data = input as Partial<User> | undefined;
      if (req.user?.role === "admin") return true;
      if (
        !req.user ||
        (data?.role !== undefined && data.role !== req.user.role) ||
        (data?.email !== undefined && data.email !== req.user.email)
      )
        return false;
      return { id: { equals: req.user.id } };
    },
    delete: adminOnly,
    admin: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: "role",
      label: "Berechtigung",
      type: "select",
      required: true,
      defaultValue: "editor",
      options: [
        { label: "Administration", value: "admin" },
        { label: "Vermietung pflegen", value: "editor" },
      ],
      access: { update: ({ req }) => req.user?.role === "admin" },
    },
  ],
};

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Bild", plural: "Bilder" },
  admin: { useAsTitle: "alt" },
  access: {
    read: () => true,
    create: staffOnly,
    update: staffOnly,
    delete: adminOnly,
  },
  upload: {
    staticDir: path.resolve(process.cwd(), "media"),
    mimeTypes: ["image/jpeg", "image/png", "image/webp"],
    imageSizes: [
      {
        name: "card",
        width: 900,
        height: 650,
        fit: "inside",
        withoutEnlargement: true,
      },
    ],
    adminThumbnail: "card",
  },
  fields: [
    { name: "alt", label: "Bildbeschreibung", type: "text", required: true },
  ],
};

const moneyField = (name: string, label: string) => ({
  name,
  label,
  type: "number" as const,
  min: 0,
  admin: {
    description:
      "Betrag in Euro, z. B. 45 für 45,00 €. Mietpreise inklusive Mehrwertsteuer eingeben.",
  },
  validate: (value: number | null | undefined) =>
    value == null ||
    Math.abs(value * 100 - Math.round(value * 100)) < 0.000001 ||
    "Bitte höchstens zwei Nachkommastellen eingeben.",
});

export const Rentals: CollectionConfig = {
  slug: "rentals",
  labels: { singular: "Mietangebot", plural: "Mietangebote" },
  admin: {
    useAsTitle: "title",
    defaultColumns: [
      "title",
      "code",
      "availableQuantity",
      "totalQuantity",
      "published",
    ],
    description:
      "Angebote, Bruttopreise und den aktuellen Bestand pflegen. Eine Anfrage ist noch keine Reservierung.",
  },
  access: {
    read: publishedOrStaff,
    create: staffOnly,
    update: staffOnly,
    delete: adminOnly,
    readVersions: staffOnly,
  },
  versions: { maxPerDoc: 30 },
  hooks: {
    afterRead: [
      ({ doc, req, overrideAccess }) => {
        if (req.user || overrideAccess) return doc as Rental;
        const publicOffer = { ...(doc as Partial<Rental>) };
        if (publicOffer.priceMode !== "fixed") {
          delete publicOffer.dayPrice;
          delete publicOffer.weekPrice;
        }
        if (publicOffer.availabilityMode !== "stock") {
          delete publicOffer.totalQuantity;
          delete publicOffer.availableQuantity;
          delete publicOffer.expectedAvailableDate;
        }
        return publicOffer;
      },
    ],
    beforeValidate: [
      ({ data, originalDoc }) => {
        const merged = {
          ...(originalDoc as Partial<Rental>),
          ...(data as Partial<Rental>),
        };
        const validation = validateStock({
          availabilityMode: merged.availabilityMode ?? "on_request",
          totalQuantity: merged.totalQuantity ?? 1,
          availableQuantity: merged.availableQuantity ?? 0,
        });
        if (validation !== true) throw new APIError(validation, 400);
        if (merged.priceMode === "fixed" && merged.dayPrice == null)
          throw new APIError(
            "Bei festen Preisen ist ein Tagespreis erforderlich.",
            400,
          );
        return data;
      },
    ],
    beforeChange: [
      ({ data, req, context }) => ({
        ...data,
        updatedBy: req.user?.id ?? null,
        changeSource: context.rentalMcp === true ? "Codex" : "Payload",
      }),
    ],
  },
  fields: [
    { name: "title", label: "Bezeichnung", type: "text", required: true },
    {
      name: "code",
      label: "Artikelkennung",
      type: "text",
      required: true,
      unique: true,
      index: true,
    },
    {
      name: "category",
      label: "Kategorie",
      type: "select",
      required: true,
      defaultValue: "equipment",
      options: Object.entries(rentalCategories).map(([value, label]) => ({
        value,
        label,
      })),
    },
    {
      name: "description",
      label: "Beschreibung",
      type: "textarea",
      required: true,
    },
    {
      name: "image",
      label: "Produktbild",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "specifications",
      label: "Technische Angaben",
      type: "array",
      maxRows: 8,
      fields: [
        { name: "label", label: "Eigenschaft", type: "text", required: true },
        { name: "value", label: "Wert", type: "text", required: true },
      ],
    },
    {
      type: "collapsible",
      label: "Preise und Mietbedingungen",
      fields: [
        {
          name: "priceMode",
          label: "Preisanzeige",
          type: "select",
          required: true,
          defaultValue: "on_request",
          options: [
            { label: "Preis auf Anfrage", value: "on_request" },
            { label: "Feste Bruttopreise", value: "fixed" },
          ],
        },
        moneyField("dayPrice", "Tagespreis (€)"),
        moneyField("weekPrice", "Wochenpreis (€)"),
        moneyField("deposit", "Kaution (€)"),
        {
          name: "rentalTerms",
          label: "Mietbedingungen und Zusatzkosten",
          type: "textarea",
          required: true,
          admin: {
            description:
              "Zum Beispiel Miettag/Betriebsstunden, Wochenregelung, Mindestmietdauer, Abholung, Lieferung und Reinigung.",
          },
        },
      ],
    },
    {
      type: "collapsible",
      label: "Aktuelle Verfügbarkeit",
      fields: [
        {
          name: "availabilityMode",
          label: "Verfügbarkeit anzeigen",
          type: "select",
          required: true,
          defaultValue: "on_request",
          options: [
            { label: "Individuell auf Anfrage", value: "on_request" },
            { label: "Aus aktuellem Bestand berechnen", value: "stock" },
          ],
        },
        {
          type: "row",
          fields: [
            {
              name: "totalQuantity",
              label: "Gesamtbestand",
              type: "number",
              required: true,
              min: 1,
              defaultValue: 1,
            },
            {
              name: "availableQuantity",
              label: "Davon aktuell verfügbar",
              type: "number",
              required: true,
              min: 0,
              defaultValue: 0,
            },
          ],
        },
        {
          name: "expectedAvailableDate",
          label: "Voraussichtlich wieder verfügbar ab",
          type: "date",
          admin: {
            date: { pickerAppearance: "dayOnly", displayFormat: "dd.MM.yyyy" },
            description:
              "Nur eine Prognose. Der Bestand wird erst nach Rückgabe und Prüfung manuell freigegeben.",
          },
        },
        {
          name: "internalNote",
          label: "Interne Notiz",
          type: "textarea",
          access: { read: ({ req }) => Boolean(req.user) },
        },
      ],
    },
    {
      name: "published",
      label: "Auf der Webseite veröffentlichen",
      type: "checkbox",
      defaultValue: false,
      index: true,
      admin: { position: "sidebar" },
    },
    {
      name: "isDemo",
      label: "Als Beispielangebot kennzeichnen",
      type: "checkbox",
      defaultValue: false,
      admin: { position: "sidebar" },
    },
    {
      name: "sortOrder",
      label: "Sortierung",
      type: "number",
      defaultValue: 0,
      admin: { position: "sidebar" },
    },
    {
      name: "changeSource",
      label: "Letzte Änderung über",
      type: "text",
      admin: { readOnly: true, position: "sidebar" },
      access: { read: ({ req }) => Boolean(req.user), update: () => false },
    },
    {
      name: "updatedBy",
      label: "Zuletzt geändert von",
      type: "relationship",
      relationTo: "users",
      admin: { readOnly: true, position: "sidebar" },
      access: { read: ({ req }) => Boolean(req.user), update: () => false },
    },
  ],
};
