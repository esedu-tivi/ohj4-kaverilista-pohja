// Yhteiset apufunktiot testeille.
import { expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";

/** Kansio, jonka sivut testataan. */
export const sivut = resolve(process.env.SIVUT ?? ".");

/** script.js ilman kommentteja, jotta kommentoitu koodi ei kelpaa. */
export const koodi = () =>
  readFileSync(join(sivut, "script.js"), "utf-8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");

/** Listan #kaverit nimet järjestyksessä, ilman painikkeiden tekstejä. */
export const nimet = (page) =>
  page.locator("#kaverit li").evaluateAll((rivit) =>
    rivit.map((li) => {
      const kopio = li.cloneNode(true);
      kopio.querySelectorAll("button").forEach((painike) => painike.remove());
      return kopio.textContent.trim();
    }),
  );

/** Sivun taulukko kaverit, tai null, jos sitä ei ole. */
export const taulukko = (page) =>
  page.evaluate(() => (typeof kaverit === "undefined" || !Array.isArray(kaverit) ? null : [...kaverit]));

/** Avaa sivun ja palauttaa taulukon alkuperäiset nimet. */
export const avaa = async (page) => {
  await page.goto("./");
  const alku = await taulukko(page);
  expect(alku, "script.js:ssä pitää olla taulukko: let kaverit = [...]").not.toBeNull();
  expect(alku.length, "Taulukossa kaverit pitää olla aluksi vähintään kolme nimeä").toBeGreaterThanOrEqual(3);
  return alku;
};

/** Tarkistaa, että lista ja taulukko ovat samat ja sisältävät odotetut nimet. */
export const tarkista = async (page, odotetut, viesti = "Listan nimet") => {
  await expect.poll(() => nimet(page), { message: viesti }).toEqual(odotetut);
  expect(await taulukko(page), "Taulukon kaverit pitää sisältää samat nimet kuin sivun lista").toEqual(odotetut);
};

export const lisaa = async (page, ...lisattavat) => {
  for (const nimi of lisattavat) {
    await page.locator("#nimi").fill(nimi);
    await page.locator("#lisaa").click();
  }
};

export const poista = async (page, nimi) => {
  const rivi = (await nimet(page)).indexOf(nimi);
  expect(rivi, `Listassa pitää olla nimi ${nimi}`).toBeGreaterThan(-1);
  const painike = page.locator("#kaverit li").nth(rivi).getByRole("button", { name: "Poista" });
  await expect(painike, "Jokaisella rivillä pitää olla painike, jonka teksti on Poista").toHaveCount(1);
  await painike.click();
};

export const jarjesta = (page) => page.locator("#jarjesta").click();

/** Suomen aakkosjärjestys isoista ja pienistä kirjaimista välittämättä. */
export const aakkosjarjestys = (lista) => [...lista].sort((a, b) => a.localeCompare(b, "fi", { sensitivity: "base" }));
