import assert from "node:assert/strict";
import { test } from "node:test";
import {
  absoluteUrl,
  createMetadata,
  organizationSchema,
  pageSeo,
  serviceSchemas,
  siteConfig,
  sitemapPages,
} from "../src/lib/seo.ts";

test("commercial pages allow indexing and snippets with distinct canonical URLs", () => {
  const canonicals = new Set();
  for (const page of sitemapPages) {
    const metadata = createMetadata(page);
    assert.equal(metadata.robots.index, true);
    assert.equal(metadata.robots.follow, true);
    assert.equal(metadata.alternates.canonical, page.path);
    assert.equal(metadata.title.absolute, `${page.title} | ${siteConfig.name}`);
    canonicals.add(absoluteUrl(page.path));
  }
  assert.equal(canonicals.size, sitemapPages.length);
  assert.equal(createMetadata(pageSeo.home).robots["max-snippet"], -1);
});

test("unfinished gallery and utility pages stay out of the search sitemap", () => {
  for (const page of [pageSeo.projekte, pageSeo.datenschutz, pageSeo.agb]) {
    const metadata = createMetadata(page);
    assert.equal(metadata.robots.index, false);
    assert.equal(metadata.robots.follow, true);
    assert.equal(
      sitemapPages.some(({ path }) => path === page.path),
      false,
    );
  }
});

test("services identify the same business, with office hours separate from site operations", () => {
  const business = organizationSchema["@graph"].find(
    (entity) => entity["@type"] === "GeneralContractor",
  );
  assert.ok(business);
  assert.deepEqual(
    business.openingHoursSpecification.map(({ dayOfWeek, opens, closes }) => [
      dayOfWeek,
      opens,
      closes,
    ]),
    [
      ["Wednesday", "14:00", "17:00"],
      ["Friday", "09:00", "15:30"],
    ],
  );
  assert.equal(business.location["@type"], "Place");
  assert.equal(business.location.address.addressLocality, "Frechen");
  assert.equal(business.address.addressLocality, "Leverkusen");
  for (const service of Object.values(serviceSchemas)) {
    assert.equal(service.provider["@id"], business["@id"]);
    assert.ok(
      sitemapPages.some(({ path }) => absoluteUrl(path) === service.url),
    );
  }
});
