export const rentalCategories = {
  equipment: "Baustellengeräte",
  site: "Baustelleneinrichtung",
  accessories: "Zubehör",
} as const;

export type Stock = {
  availabilityMode: "stock" | "on_request";
  totalQuantity: number;
  availableQuantity: number;
};

export function validateStock(stock: Stock): true | string {
  if (!Number.isInteger(stock.totalQuantity) || stock.totalQuantity < 1)
    return "Der Gesamtbestand muss eine ganze Zahl größer als null sein.";
  if (!Number.isInteger(stock.availableQuantity) || stock.availableQuantity < 0)
    return "Die verfügbare Anzahl muss eine ganze Zahl ab null sein.";
  if (stock.availableQuantity > stock.totalQuantity)
    return "Die verfügbare Anzahl darf den Gesamtbestand nicht überschreiten.";
  return true;
}

export function getAvailability(stock: Stock) {
  if (stock.availabilityMode === "on_request")
    return { label: "Auf Anfrage", tone: "neutral" as const };
  if (stock.availableQuantity === 0)
    return { label: "Derzeit nicht verfügbar", tone: "unavailable" as const };
  if (stock.availableQuantity < stock.totalQuantity)
    return { label: "Eingeschränkt verfügbar", tone: "limited" as const };
  return { label: "Verfügbar", tone: "available" as const };
}

export function formatEuro(amount: number) {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(amount);
}

export function formatRentalDate(date: string) {
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Europe/Berlin",
  }).format(new Date(date));
}

export const generalRentalInquiryHref = "/vermietung/anfrage";
export function rentalInquiryHref(id: number) {
  return `${generalRentalInquiryHref}?artikel=${id}`;
}
