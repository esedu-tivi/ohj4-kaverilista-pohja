import { test, expect } from "@playwright/test";
import { nimet } from "./apu.js";

const kaverit = ["Aino", "Bertta", "Cecilia", "Daniel", "Eetu", "Fanni", "Ganesh", "Hilla", "Iivari", "Jenna"];

test.describe("Versio 1", () => {
  test("kysyy kymmenen nimeä ja näyttää ne listassa samassa järjestyksessä", async ({ page }) => {
    const kysymykset = [];
    page.on("dialog", async (ikkuna) => {
      if (ikkuna.type() === "prompt") {
        kysymykset.push(ikkuna.message());
        await ikkuna.accept(kaverit[kysymykset.length - 1] ?? "Ylimääräinen");
      } else {
        await ikkuna.accept();
      }
    });

    await page.goto("versio1/");
    await expect(page.locator("#kaverit"), "Sivulla pitää olla lista <ul id=\"kaverit\">").toBeVisible();
    await expect.poll(() => nimet(page), { message: "Listassa pitää näkyä kaikki kymmenen nimeä" }).toEqual(kaverit);
    expect(kysymykset.length, "Nimiä pitää kysyä prompt()-funktiolla täsmälleen kymmenen kertaa").toBe(10);
  });
});
