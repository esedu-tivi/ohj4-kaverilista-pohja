// Tehtävän vaiheet 1–4. Tee vaiheet järjestyksessä: jokainen vaihe käyttää edellisiä.
import { test, expect } from "@playwright/test";
import { avaa, tarkista, lisaa, poista, jarjesta, aakkosjarjestys, koodi } from "./apu.js";

test.describe("Vaihe 1: nimet näkyvät listassa", () => {
  test("taulukon nimet näkyvät listassa #kaverit samassa järjestyksessä", async ({ page }) => {
    const alku = await avaa(page);
    await tarkista(page, alku, "Jokaisen taulukon nimen pitää näkyä omassa <li>-elementissään");
  });
});

test.describe("Vaihe 2: lisääminen", () => {
  test("lisää nimen taulukkoon ja listan loppuun", async ({ page }) => {
    const alku = await avaa(page);
    await lisaa(page, "Daniel");
    await tarkista(page, [...alku, "Daniel"]);
    await lisaa(page, "Eetu");
    await tarkista(page, [...alku, "Daniel", "Eetu"]);
  });

  test("tyhjentää kentän lisäyksen jälkeen", async ({ page }) => {
    await avaa(page);
    await lisaa(page, "Daniel");
    await expect(page.locator("#nimi")).toHaveValue("");
  });

  test("ei lisää tyhjää nimeä eikä pelkkiä välilyöntejä", async ({ page }) => {
    const alku = await avaa(page);
    await lisaa(page, "", "   ");
    await tarkista(page, alku);
  });

  test("poistaa välilyönnit nimen alusta ja lopusta", async ({ page }) => {
    const alku = await avaa(page);
    await lisaa(page, "  Daniel  ");
    await tarkista(page, [...alku, "Daniel"], "Vinkki: trim()");
  });

  test("lisää nimen taulukkoon push()-metodilla", () => {
    expect(koodi(), "Käytä push()-metodia").toMatch(/\.push\(/);
  });
});

test.describe("Vaihe 3: poistaminen", () => {
  test("poistaa oikean nimen taulukosta ja listasta", async ({ page }) => {
    const alku = await avaa(page);
    await poista(page, alku[1]);
    await tarkista(page, [alku[0], ...alku.slice(2)]);
    await poista(page, alku[0]);
    await tarkista(page, alku.slice(2));
  });

  test("poistaa myös lisätyn nimen", async ({ page }) => {
    const alku = await avaa(page);
    await lisaa(page, "Daniel", "Eetu");
    await poista(page, "Daniel");
    await tarkista(page, [...alku, "Eetu"]);
  });

  test("poistaa nimen taulukosta splice()- tai filter()-metodilla", () => {
    expect(koodi(), "Käytä splice()- tai filter()-metodia").toMatch(/\.(splice|filter)\(/);
  });
});

test.describe("Vaihe 4: järjestäminen", () => {
  test("järjestää aakkosjärjestykseen isoista ja pienistä kirjaimista välittämättä", async ({ page }) => {
    const alku = await avaa(page);
    await lisaa(page, "aatu", "Zeynep", "cecilia");
    await jarjesta(page);
    await tarkista(page, aakkosjarjestys([...alku, "aatu", "Zeynep", "cecilia"]), "Vinkki: localeCompare()");
  });

  test("järjestää ä:n ja ö:n suomen aakkosten mukaan", async ({ page }) => {
    const alku = await avaa(page);
    await lisaa(page, "Örjan", "Zeynep", "Äijä");
    await jarjesta(page);
    await tarkista(page, aakkosjarjestys([...alku, "Örjan", "Zeynep", "Äijä"]));
  });

  test("poistaa oikean nimen järjestämisen jälkeen", async ({ page }) => {
    const alku = await avaa(page);
    await lisaa(page, "aatu", "Zeynep");
    await jarjesta(page);
    const jarjestetty = aakkosjarjestys([...alku, "aatu", "Zeynep"]);
    await poista(page, jarjestetty[1]);
    await tarkista(page, jarjestetty.filter((_, i) => i !== 1), "Väärä nimi poistui. Piirrä lista aina uudelleen taulukosta.");
  });

  test("järjestää taulukon sort()-metodilla", () => {
    expect(koodi(), "Käytä sort()-metodia").toMatch(/\.sort\(/);
  });
});
