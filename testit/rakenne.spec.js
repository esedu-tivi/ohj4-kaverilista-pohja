// Tarkistaa tiedostot suoraan, ilman selainta: rakenteen, HTML:n oikeellisuuden ja taulukon metodit.
import { test, expect } from "@playwright/test";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { HtmlValidate } from "html-validate";
import { sivut } from "./apu.js";

const lue = (polku) => readFileSync(join(sivut, polku), "utf-8");
// Kommentit pois, jotta kommentoitu koodi ei kelpaa.
const koodi = (polku) => lue(polku).replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
const validaattori = new HtmlValidate({ extends: ["html-validate:standard"] });

test.describe("Rakenne", () => {
  for (const polku of ["index.html", "versio1/index.html", "versio1/script.js", "versio2/index.html", "versio2/script.js"]) {
    test(`tiedosto ${polku} on olemassa`, () => {
      expect(existsSync(join(sivut, polku)), `Tiedosto ${polku} puuttuu`).toBe(true);
    });
  }

  for (const polku of ["index.html", "versio1/index.html", "versio2/index.html"]) {
    test(`${polku} on oikeaoppista HTML:ää`, async () => {
      const raportti = await validaattori.validateFile(join(sivut, polku));
      const virheet = raportti.results.flatMap((tulos) => tulos.messages.map((v) => `rivi ${v.line}: ${v.message}`));
      expect(virheet, `HTML-virheet tiedostossa ${polku}`).toEqual([]);
    });
  }

  test("etusivu linkittää molempiin versioihin", () => {
    const html = lue("index.html");
    expect(html, "index.html:stä puuttuu linkki versioon 1").toMatch(/href="(\.\/)?versio1\/?(index\.html)?"/);
    expect(html, "index.html:stä puuttuu linkki versioon 2").toMatch(/href="(\.\/)?versio2\/?(index\.html)?"/);
  });

  for (const versio of ["versio1", "versio2"]) {
    test(`${versio}: JavaScript on omassa tiedostossaan script.js`, () => {
      const html = lue(`${versio}/index.html`);
      expect(html, "Liitä koodi sivuun: <script src=\"script.js\">").toMatch(/<script[^>]*\ssrc="(\.\/)?script\.js"/);
      const upotettu = [...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)].filter((m) => m[1].trim());
      expect(upotettu.length, "Kirjoita koodi script.js-tiedostoon, älä <script>-elementin sisään").toBe(0);
    });
  }

  test("versio1: kaverit tallennetaan taulukkoon ja nimiä kysytään promptilla", () => {
    const js = koodi("versio1/script.js");
    expect(js, "Luo taulukko, esim. const kaverit = []").toMatch(/=\s*\[|new Array\(/);
    expect(js, "Lisää nimet taulukkoon push()-metodilla").toMatch(/\.push\(/);
    expect(js, "Kysy nimet prompt()-funktiolla").toMatch(/prompt\(/);
  });

  test("versio2: taulukon metodeja käytetään lisäämiseen, poistamiseen ja järjestämiseen", () => {
    const js = koodi("versio2/script.js");
    expect(js, "Luo taulukko, esim. let kaverit = []").toMatch(/=\s*\[|new Array\(/);
    expect(js, "Lisää nimi taulukkoon push()-metodilla").toMatch(/\.push\(/);
    expect(js, "Poista nimi taulukosta splice()- tai filter()-metodilla").toMatch(/\.(splice|filter)\(/);
    expect(js, "Järjestä taulukko sort()-metodilla").toMatch(/\.sort\(/);
  });
});
