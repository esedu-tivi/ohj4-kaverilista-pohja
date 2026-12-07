import { test, expect } from "@playwright/test";
import { nimet } from "./apu.js";

const lisaa = async (page, ...lisattavat) => {
  for (const nimi of lisattavat) {
    await page.locator("#nimi").fill(nimi);
    await page.locator("#lisaa").click();
  }
};

const poista = (page, nimi) =>
  page.locator("#kaverit li").filter({ hasText: nimi }).getByRole("button", { name: "Poista" }).click();

test.describe("Versio 2", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("versio2/");
  });

  test("sivulla on kenttä #nimi, painikkeet #lisaa ja #jarjesta sekä lista #kaverit", async ({ page }) => {
    await expect(page.locator("input#nimi"), "Puuttuu <input id=\"nimi\">").toBeVisible();
    await expect(page.locator("button#lisaa"), "Puuttuu <button id=\"lisaa\">").toBeVisible();
    await expect(page.locator("button#jarjesta"), "Puuttuu <button id=\"jarjesta\">").toBeVisible();
    await expect(page.locator("ul#kaverit"), "Puuttuu <ul id=\"kaverit\">").toBeAttached();
    expect(await nimet(page), "Listan pitää olla aluksi tyhjä").toEqual([]);
  });

  test("lisää nimet listan loppuun ja tyhjentää kentän", async ({ page }) => {
    await lisaa(page, "Aino", "Bertta", "Cecilia");
    expect(await nimet(page)).toEqual(["Aino", "Bertta", "Cecilia"]);
    await expect(page.locator("#nimi"), "Kentän pitää tyhjentyä lisäyksen jälkeen").toHaveValue("");
  });

  test("ei lisää tyhjää nimeä eikä pelkkiä välilyöntejä", async ({ page }) => {
    await lisaa(page, "Aino", "", "   ");
    expect(await nimet(page)).toEqual(["Aino"]);
  });

  test("poistaa oikean nimen Poista-painikkeella", async ({ page }) => {
    await lisaa(page, "Aino", "Bertta", "Cecilia");
    await poista(page, "Bertta");
    expect(await nimet(page)).toEqual(["Aino", "Cecilia"]);
    await poista(page, "Aino");
    expect(await nimet(page)).toEqual(["Cecilia"]);
  });

  test("lajittelee aakkosjärjestykseen isoista ja pienistä kirjaimista välittämättä", async ({ page }) => {
    await lisaa(page, "Pekka", "aino", "Örjan", "Bertta", "Äijä");
    await page.locator("#jarjesta").click();
    expect(await nimet(page)).toEqual(["aino", "Bertta", "Pekka", "Äijä", "Örjan"]);
  });

  test("poistaa oikean nimen myös lajittelun jälkeen", async ({ page }) => {
    await lisaa(page, "Pekka", "aino", "Bertta");
    await page.locator("#jarjesta").click();
    await poista(page, "Bertta");
    expect(await nimet(page)).toEqual(["aino", "Pekka"]);
    await lisaa(page, "Cecilia");
    expect(await nimet(page), "Lisäyksen jälkeen listassa pitää olla vain jäljellä olevat nimet").toEqual(["aino", "Pekka", "Cecilia"]);
  });
});
