// Yhteiset apufunktiot testeille.
import { resolve } from "node:path";

/** Kansio, jonka sivut testataan. */
export const sivut = resolve(process.env.SIVUT ?? ".");

/** Listan #kaverit nimet järjestyksessä, ilman Poista-painikkeiden tekstejä. */
export const nimet = (page) =>
  page.locator("#kaverit li").evaluateAll((rivit) =>
    rivit.map((li) => {
      const kopio = li.cloneNode(true);
      kopio.querySelectorAll("button").forEach((painike) => painike.remove());
      return kopio.textContent.trim();
    }),
  );
