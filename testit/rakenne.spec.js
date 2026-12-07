// Tarkistaa tiedostot suoraan, ilman selainta.
import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { HtmlValidate } from "html-validate";
import { sivut } from "./apu.js";

const html = () => readFileSync(join(sivut, "index.html"), "utf-8");

test.describe("Rakenne", () => {
  test("index.html on oikeaoppista HTML:ää", async () => {
    const raportti = await new HtmlValidate({ extends: ["html-validate:standard"] }).validateFile(join(sivut, "index.html"));
    const virheet = raportti.results.flatMap((tulos) => tulos.messages.map((v) => `rivi ${v.line}: ${v.message}`));
    expect(virheet, "HTML-virheet").toEqual([]);
  });

  test("sivulla ovat kenttä #nimi, painikkeet #lisaa ja #jarjesta sekä lista #kaverit", () => {
    for (const [tunnus, elementti] of [["nimi", "input"], ["lisaa", "button"], ["jarjesta", "button"], ["kaverit", "ul"]]) {
      expect(html(), `Älä poista elementtiä <${elementti} id="${tunnus}">`).toMatch(new RegExp(`<${elementti}[^>]*\\sid="${tunnus}"`));
    }
  });

  test("JavaScript on tiedostossa script.js", () => {
    expect(html(), "Liitä koodi sivuun: <script src=\"script.js\">").toMatch(/<script[^>]*\ssrc="(\.\/)?script\.js"/);
    const upotettu = [...html().matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)].filter((m) => m[1].trim());
    expect(upotettu.length, "Kirjoita koodi script.js-tiedostoon, älä <script>-elementin sisään").toBe(0);
  });
});
