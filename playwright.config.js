// Testien asetukset. Testit avaavat sivut selaimessa ja käyttävät niitä kuten käyttäjä.
//
//   npm test                                    testaa tämän kansion sivut
//   BASE_URL=https://tunnus.github.io/repo/ npm test   testaa julkaistun sivun
import { defineConfig } from "@playwright/test";

const portti = 4173;
const julkaistu = process.env.BASE_URL;

export default defineConfig({
  testDir: "testit",
  timeout: 15_000,
  fullyParallel: true,
  reporter: process.env.CI ? [["github"], ["list"], ["html", { open: "never" }]] : [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: julkaistu ? julkaistu.replace(/\/?$/, "/") : `http://localhost:${portti}/`,
    // Suomenkielinen selain, jotta aakkosjärjestys (ä, ö) on suomen mukainen.
    locale: "fi-FI",
  },
  webServer: julkaistu ? undefined : {
    command: `node testit/palvelin.js ${portti}`,
    url: `http://localhost:${portti}/`,
    reuseExistingServer: !process.env.CI,
  },
});
