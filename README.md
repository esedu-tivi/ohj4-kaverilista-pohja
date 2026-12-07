# JavaScript: Kaverilista

Tässä repositoriossa teet Kaverilista-projektin kaksi versiota. Repositoriossa on valmiina
automaattiset testit. Ne tarkistavat, että sovellus toimii ja täyttää alla olevat vaatimukset.
Testit ajetaan GitHubissa aina, kun pushaat muutoksia.

## Aloitus

1. Paina GitHubissa **Use this template → Create a new repository**. Tee repositoriosta julkinen,
   jotta voit julkaista sen GitHub Pagesissa.
2. Kloonaa repositorio koneellesi ja avaa se VS Codessa.
3. Toteuta versiot kansioihin `versio1` ja `versio2`.

## Vaatimukset

Ulkoasun saat tehdä vapaasti. Testit etsivät sivulta alla olevat elementit **id-tunnusten**
perusteella, joten käytä täsmälleen näitä tunnuksia.

### Tiedostot

| Tiedosto | Sisältö |
|---|---|
| `index.html` | Etusivu, josta on linkki kumpaankin versioon (valmiina) |
| `versio1/index.html` ja `versio1/script.js` | Versio 1 |
| `versio2/index.html` ja `versio2/script.js` | Versio 2 |

Kirjoita JavaScript aina `script.js`-tiedostoon, älä HTML-tiedoston `<script>`-elementin sisään.
CSS-tiedostoja voit lisätä tarpeen mukaan.

### Versio 1: kymmenen kaveria

- Sivu kysyy `prompt()`-funktiolla kymmenen kaverin nimet.
- Nimet tallennetaan taulukkoon (`Array`) `push()`-metodilla.
- Nimet näytetään kysymisjärjestyksessä listassa `<ul id="kaverit">`, jokainen nimi omassa
  `<li>`-elementissään.

### Versio 2: muokattava kaverilista

- Nimi kirjoitetaan kenttään `<input id="nimi">` ja lisätään painikkeella `<button id="lisaa">`.
  Kenttä tyhjenee lisäyksen jälkeen.
- Tyhjää nimeä tai pelkkiä välilyöntejä ei lisätä.
- Nimet näkyvät listassa `<ul id="kaverit">`. Jokaisessa `<li>`-elementissä on nimi ja painike,
  jonka teksti on **Poista**. Painike poistaa juuri sen nimen.
- Painike `<button id="jarjesta">` lajittelee listan aakkosjärjestykseen niin, että isoilla ja
  pienillä kirjaimilla ei ole väliä: `aino` tulee ennen `Berttaa`. Vinkki: `localeCompare()`.
- Lista päivittyy heti jokaisen muutoksen jälkeen.
- Nimet ovat taulukossa, ja sitä käsitellään taulukon metodeilla: lisäys `push()`, poisto
  `splice()` tai `filter()` ja järjestäminen `sort()`.

## Testien tulokset GitHubissa

Avaa repositoriosi **Actions**-välilehti. Vihreä merkki tarkoittaa, että kaikki testit menivät
läpi, ja punainen, että jokin testi epäonnistui. Avaa ajo ja kohta **Aja testit**: siellä näkyy,
mikä testi epäonnistui ja miksi. Epäonnistuneen ajon lopussa on myös ladattava **testiraportti**.

Testit epäonnistuvat aluksi, koska sovellusta ei ole vielä tehty. Se on tarkoitus: tee
sovellusta, kunnes kaikki testit menevät läpi.

## Testien ajaminen omalla koneella

Tarvitset [Node.js:n](https://nodejs.org/). Aja repositorion kansiossa:

```bash
npm install
npx playwright install chromium
npm test
```

Ensimmäiset kaksi komentoa tarvitaan vain kerran. `npm run raportti` avaa selaimeen raportin,
jossa näkyy jokaisen testin vaiheet.

Kun sivu on julkaistu, voit testata myös julkaistun version:

```bash
BASE_URL=https://kayttajatunnus.github.io/repositorion-nimi/ npm test
```

## Julkaisu GitHub Pagesissa

Avaa repositorion **Settings → Pages**, valitse kohtaan *Branch* `main` ja kansioksi `/ (root)`
ja tallenna. Sivu julkaistaan osoitteeseen `https://kayttajatunnus.github.io/repositorion-nimi/`
muutaman minuutin kuluttua.

## Älä muuta näitä

Kansio `testit`, tiedosto `playwright.config.js` ja kansio `.github` kuuluvat testeihin. Opettaja
tarkistaa palautuksen omilla kopioillaan testeistä, joten niiden muuttaminen ei auta.
