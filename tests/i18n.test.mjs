import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";

function loadModule(path, imports = {}) {
  const source = readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const exports = {};
  runInNewContext(outputText, {
    exports, URL, URLSearchParams, SyntaxError,
    require(id) {
      assert.ok(Object.hasOwn(imports, id), `Unexpected import ${id}`);
      return imports[id];
    },
  });
  return exports;
}

const rsvpErrors = loadModule("lib/rsvp-errors.ts");
const rsvp = loadModule("data/i18n-rsvp.ts", { "../lib/rsvp-errors": rsvpErrors });
const { dictionaries, locales, readLocale, languageBootstrap, languageStorageKey, saveLocale, formatCopy } = loadModule("data/i18n.ts", {
  "./i18n-sections": loadModule("data/i18n-sections.ts"),
  "./i18n-rsvp": rsvp,
});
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
    en: "Taipei Marriott Hotel | 21st Floor｜御廳",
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

test("all three languages contain the same section keys and use supported interpolation tokens", () => {
  function shape(value) {
    if (typeof value === "string") {
      for (const hit of value.matchAll(/\{(\w+)\}/g)) {
        assert.ok(["number", "total", "photo", "floor", "ordinalFloor", "hall", "name", "englishName", "label", "seconds"].includes(hit[1]));
      }
      return "text";
    }
    if (typeof value === "function") return "formatter";
    return Object.fromEntries(Object.keys(value).sort().map(key => [key, shape(value[key])]));
  }
  for (const locale of ["en", "th"]) assert.deepEqual(shape(dictionaries[locale]), shape(dictionaries["zh-TW"]));
  const venue = { floor: 21, hall: "御廳" };
  assert.equal(formatCopy(dictionaries.en.location.room, venue), "21st Floor｜御廳");
  assert.match(formatCopy(dictionaries.en.timeline.ceremony.description, venue), /on the 21st floor/);
  assert.equal(formatCopy(dictionaries.en.location.room, { ...venue, floor: 12 }), "12th Floor｜御廳");
  for (const locale of locales) {
    const room = formatCopy(dictionaries[locale].location.room, venue);
    assert.match(room, /21/);
    assert.match(room, /御廳/);
  }
});

test("every allowlisted validation message maps to its individual translation", async () => {
  const requestId = "ac24e2d0-e6a9-4f46-a305-8a7add8e49d4";
  for (const [key, canonical] of Object.entries(rsvpErrors.RSVP_VALIDATION_MESSAGES)) {
    const outcome = await rsvpErrors.readRSVPResponse(Response.json({
      success: false, code: "RSVP_VALIDATION_ERROR", error: canonical, requestId,
    }, { status: 400 }));
    assert.equal(outcome.uncertain, false);
    for (const locale of locales) {
      assert.equal(rsvp.localizeRSVPError(outcome.error, rsvp.rsvpCopy[locale]), rsvp.rsvpCopy[locale].validation[key]);
    }
  }
});

test("known error codes use localized safe copy rather than upstream content", async () => {
  const requestId = "ac24e2d0-e6a9-4f46-a305-8a7add8e49d4";
  for (const [code, { status }] of Object.entries(rsvpErrors.RSVP_ERRORS)) {
    const outcome = await rsvpErrors.readRSVPResponse(Response.json({
      success: false, code, error: "Unsafe upstream content", requestId,
    }, { status }));
    for (const locale of locales) {
      assert.equal(rsvp.localizeRSVPError(outcome.error, rsvp.rsvpCopy[locale]), rsvp.rsvpCopy[locale].errors[code]);
    }
  }
});

test("platform protection errors retain wait time and uncertainty in three languages", async () => {
  for (const [status, code] of [[413, "RSVP_PAYLOAD_TOO_LARGE"], [415, "RSVP_UNSUPPORTED_MEDIA_TYPE"], [429, "RSVP_RATE_LIMITED"]]) {
    const outcome = await rsvpErrors.readRSVPResponse(new Response("<html>private response</html>", {
      status, headers: { "Retry-After": "45" },
    }));
    assert.equal(outcome.uncertain, true);
    for (const locale of locales) {
      const copy = rsvp.rsvpCopy[locale];
      const parts = [copy.errors[code], ...(status === 429 ? [copy.retry.replace("{seconds}", "45")] : []), copy.errors.RSVP_SUBMISSION_UNCERTAIN];
      assert.equal(rsvp.localizeRSVPError(outcome.error, copy), parts.join(copy.separator));
    }
  }
});

test("unknown and network messages produce safe localized uncertainty", () => {
  for (const locale of locales) {
    const copy = rsvp.rsvpCopy[locale];
    const invalid = rsvpErrors.RSVP_ERRORS.RSVP_RATE_LIMITED.message + "建議至少等 86401 秒。";
    for (const input of ["Untrusted raw response", invalid]) {
      assert.equal(rsvp.localizeRSVPError(input, copy), [copy.unexpected, copy.errors.RSVP_SUBMISSION_UNCERTAIN].join(copy.separator));
    }
    assert.equal(rsvp.localizeRSVPError(rsvpErrors.RSVP_NETWORK_ERROR.error, copy),
      [copy.network, copy.errors.RSVP_SUBMISSION_UNCERTAIN].join(copy.separator));
  }
});
