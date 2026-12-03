import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";

const source = readFileSync(new URL("../data/i18n.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
});
const exports = {};
runInNewContext(outputText, { exports, URL, URLSearchParams });
const { dictionaries, locales, readLocale, languageBootstrap, languageStorageKey, saveLocale } = exports;
const unavailable = () => { throw new Error("Storage unavailable"); };

test("defaults to Traditional Chinese when query and preference are absent or invalid", () => {
  assert.equal(readLocale("", () => null), "zh-TW");
  assert.equal(readLocale("?lang=fr", () => "zh"), "zh-TW");
});

test("accepts all three locales and gives valid URL queries priority", () => {
  for (const locale of locales) {
    assert.equal(readLocale(`?lang=${locale}`, () => assert.fail("URL already chose a locale")), locale);
    assert.equal(readLocale("?lang=bad", () => locale), locale);
  }
  assert.equal(readLocale("?lang=th", () => "en"), "th");
});

test("restricted storage cannot break language initialization or URL updates", () => {
  assert.equal(readLocale("", unavailable), "zh-TW");
  assert.equal(readLocale("?lang=en", unavailable), "en");
  let next;
  saveLocale("th", {
    get localStorage() { return unavailable(); },
    location: { href: "https://example.test/?from=invite#rsvp" },
    history: { replaceState: (_state, _unused, url) => { next = url.href; } },
  });
  assert.equal(next, "https://example.test/?from=invite&lang=th#rsvp");
});

test("all three locales persist and replace only the language parameter", () => {
  for (const locale of locales) {
    const saved = [];
    let next;
    saveLocale(locale, {
      localStorage: { setItem: (key, value) => saved.push([key, value]) },
      location: { href: "https://example.test/?from=invite&lang=en&from=line#rsvp" },
      history: { replaceState: (_state, _unused, url) => { next = url; } },
    });
    assert.deepEqual(saved, [[languageStorageKey, locale]]);
    assert.equal(next.hash, "#rsvp");
    assert.deepEqual(next.searchParams.getAll("from"), ["invite", "line"]);
    assert.deepEqual(next.searchParams.getAll("lang"), [locale]);
  }
});

test("dictionaries contain all fields and format shared venue data", () => {
  const venue = { englishName: "Taipei Marriott Hotel", floor: 21, banquetHall: "御廳" };
  const expected = {
    "zh-TW": "Taipei Marriott Hotel｜21樓 御廳",
    en: "Taipei Marriott Hotel | 21st Floor, 御廳",
    th: "โรงแรมไทเป แมริออท | ชั้น 21 ห้องจัดเลี้ยง 御廳",
  };
  for (const locale of locales) {
    const dictionary = dictionaries[locale];
    for (const field of ["title", "greeting", "message", "open"]) assert.ok(dictionary.invitation[field]);
    for (const field of ["ceremony", "greeting", "message"]) assert.ok(dictionary.hero[field]);
    assert.ok(dictionary.language);
    assert.equal(dictionary.hero.venue(venue), expected[locale]);
  }
});

test("pre-paint HTML language follows query priority and restores the fallback if hydration stalls", () => {
  const attributes = new Set();
  const root = {
    lang: "zh-TW",
    hasAttribute: key => attributes.has(key),
    setAttribute: key => attributes.add(key),
    removeAttribute: key => attributes.delete(key),
  };
  let expire;
  runInNewContext(languageBootstrap, {
    URLSearchParams,
    location: { search: "?lang=th" },
    localStorage: { getItem: () => "en" },
    document: { documentElement: root },
    setTimeout: callback => { expire = callback; },
  });
  assert.equal(root.lang, "th");
  assert.ok(attributes.has("data-language-pending"));
  expire();
  assert.equal(root.lang, "zh-TW");
  assert.equal(attributes.size, 0);
});
