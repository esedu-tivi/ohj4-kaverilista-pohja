# JavaScript: Kaverilista

Teet tässä projektissa kaverilistan, johon voi lisätä nimiä, josta voi poistaa nimiä ja jonka voi
järjestää aakkosjärjestykseen. Kavereiden nimet tallennetaan taulukkoon (`Array`), ja sivun lista
tehdään aina taulukon pohjalta.

Sivun HTML on valmiina tiedostossa `index.html`. Sinä kirjoitat JavaScriptin tiedostoon `script.js`
ja tyylit tiedostoon `tyyli.css`. Tehtävä etenee neljässä vaiheessa, ja automaattiset testit
kertovat, milloin kukin vaihe toimii.

## Aloitus

1. Paina GitHubissa **Use this template → Create a new repository**. Tee repositoriosta julkinen,
   jotta voit julkaista sen GitHub Pagesissa.
2. Kloonaa repositorio koneellesi ja avaa se VS Codessa.
3. Täytä ennen koodaamista `README.md`:n työaikataulukkoon arvio siitä, kuinka kauan kukin vaihe
   vie.
4. Avaa `index.html` selaimessa (VS Codessa esimerkiksi Live Server -laajennuksella).

## Raportti

Raportti kirjoitetaan repositorion `README.md`-tiedostoon, jossa on valmiina otsikot. Se näkyy
repositoriosi etusivulla GitHubissa.

- **Ennen aloitusta:** arvioi työaikataulukkoon, kuinka kauan kukin vaihe vie.
- **Työn aikana:** kirjaa toteutunut aika vaihe kerrallaan.
- **Lopuksi:** lisää linkki julkaistuun sivuun ja vastaa kysymyksiin tavoitteista, ongelmista ja
  oppimastasi. Muutama virke kuhunkin riittää, kunhan kerrot omin sanoin.

## Vaiheet

Tee vaiheet järjestyksessä. Pushaa jokaisen vaiheen jälkeen ja katso, menevätkö sen testit läpi.

### Vaihe 1: nimet näkyvät listassa

`script.js`:ssä on valmiina taulukko `kaverit`, jossa on kolme nimeä. Täydennä funktio
`naytaKaverit()` niin, että se tekee jokaisesta taulukon nimestä `<li>`-elementin listaan
`<ul id="kaverit">`.

Vinkki: tyhjennä lista ensin (`lista.innerHTML = ""`) ja käy taulukko läpi silmukalla. Tee uusi
elementti `document.createElement("li")`-kutsulla ja lisää se listaan `appendChild`-metodilla.

**Tärkeää:** kutsu `naytaKaverit()`-funktiota aina, kun taulukko muuttuu. Älä muokkaa sivun listaa
muuten. Kun lista piirretään aina taulukosta, ne pysyvät samoina.

### Vaihe 2: lisääminen

Kun painiketta **Lisää** (`#lisaa`) painetaan, kentän `#nimi` nimi lisätään taulukon loppuun
`push()`-metodilla ja lista päivitetään.

- Kenttä tyhjenee lisäyksen jälkeen.
- Välilyönnit poistetaan nimen alusta ja lopusta (`trim()`).
- Tyhjää nimeä ei lisätä.

### Vaihe 3: poistaminen

Jokaisen nimen rivillä on painike, jonka teksti on **Poista**. Painike poistaa juuri sen nimen
taulukosta `splice()`- tai `filter()`-metodilla, ja lista päivitetään.

Vinkki: tee painike samassa silmukassa kuin `<li>`-elementti. Silmukassa tiedät nimen paikan
taulukossa.

### Vaihe 4: järjestäminen

Painike `#jarjesta` järjestää taulukon aakkosjärjestykseen `sort()`-metodilla, ja lista
päivitetään. Isoilla ja pienillä kirjaimilla ei ole väliä: `aatu` tulee ennen `Berttaa`.
Suomen aakkosten mukaisesti `Ä` ja `Ö` tulevat `Z`:n jälkeen.

Vinkki: pelkkä `sort()` laittaa isot kirjaimet pienten edelle. Kokeile vertailufunktiota:
`kaverit.sort((a, b) => a.localeCompare(b, "fi", { sensitivity: "base" }))`.

### Lisätehtävät

Lisätehtävät eivät ole pakollisia. Jos kaikki vaiheet toimivat, kokeile näitä:

- **Kavereiden määrä:** elementti `#maara` näyttää taulukon nimien määrän.
- **Sama nimi vain kerran:** nimeä, joka on jo listassa, ei lisätä, vaikka se olisi kirjoitettu
  eri kokoisilla kirjaimilla. Kerro siitä käyttäjälle.
- **Enter lisää nimen:** Enter-näppäin kentässä toimii kuten Lisää-painike.
- **Lista säilyy:** tallenna taulukko `localStorage`en jokaisen muutoksen jälkeen ja lue se, kun
  sivu ladataan. Vinkki: `JSON.stringify` ja `JSON.parse`.

## Testien tulokset GitHubissa

Avaa repositoriosi **Actions**-välilehti. Vihreä merkki tarkoittaa, että vaiheiden 1–4 testit
menivät läpi, ja punainen, että jokin testi epäonnistui. Avaa ajo ja kohta **Aja testit**: siellä
näkyy, mikä testi epäonnistui ja miksi. Testien nimet alkavat vaiheen numerolla. Epäonnistuneen
ajon lopussa on myös ladattava **testiraportti**.

Lisätehtävien tulokset näkyvät kohdassa **Lisätehtävät (vapaaehtoiset)**. Niiden epäonnistuminen
ei tee ajosta punaista.

Aluksi suurin osa testeistä epäonnistuu, koska sovellusta ei ole vielä tehty. Se on tarkoitus.

## Kun jokin ei toimi

- Avaa selaimen kehittäjätyökalut **F12**-näppäimellä ja katso **Console**-välilehti. Siellä
  näkyvät JavaScriptin virheilmoitukset ja rivi, jolla virhe on.
- Tulosta muuttujien arvoja: `console.log(kaverit)` näyttää taulukon sisällön konsolissa.
- Lue epäonnistuneen testin viesti. Se kertoo, mitä testi odotti ja mitä sivulla oli.

## Testien ajaminen omalla koneella

Tarvitset [Node.js:n](https://nodejs.org/). Aja repositorion kansiossa:

```bash
npm install
npx playwright install chromium
npm test
```

Ensimmäiset kaksi komentoa tarvitaan vain kerran. `npm run lisatehtavat` ajaa lisätehtävien
testit, ja `npm run raportti` avaa selaimeen raportin, jossa näkyvät jokaisen testin vaiheet.

Kun sivu on julkaistu, voit testata myös julkaistun version:

```bash
BASE_URL=https://kayttajatunnus.github.io/repositorion-nimi/ npm test
```

## Julkaisu GitHub Pagesissa

Avaa repositorion **Settings → Pages**, valitse kohtaan *Branch* `main` ja kansioksi `/ (root)`
ja tallenna. Sivu julkaistaan osoitteeseen `https://kayttajatunnus.github.io/repositorion-nimi/`
muutaman minuutin kuluttua.

## Älä muuta näitä

- `index.html`:n id-tunnukset (`nimi`, `lisaa`, `kaverit`, `jarjesta`, `maara`) ja taulukon nimi
  `kaverit`. Testit etsivät niitä. Muuten voit muokata HTML:ää vapaasti.
- Kansio `testit`, tiedosto `playwright.config.js` ja kansio `.github`. Opettaja ajaa
  tarkistuksessa testien alkuperäiset versiot, joten niiden muuttaminen ei auta.
