# NotebookLM-prompter til de siste podkastene: 7.7 og kapittel 8 (ett delkapittel av gangen)

Kilde: `kap07.pdf` for 7.7, og kompendiet for kapittel 8 (`2026-10-25-kompendium.pdf`) for 8.1 til 8.8, begge fra mappen «Pensum Kompendier» eller kursets nettside. Lim hele prompten for ett delkapittel inn i «tilpass»-feltet i NotebookLM (Audio Overview), med riktig kapittel som kilde. Lag én podkast per delkapittel.

Lengde: kort, ca. 5 minutter (ca. 700 ord). NotebookLM styrer lengden løst. Kommer en podkast ut for lang, bytt «5 minutter» med «4 minutter» (ca. 550 ord) og kutt punktene som er merket «kan kuttes». Hver podkast står på egne ben.

**Tittel og plassering.** NotebookLM gir hver podkast en egen tittel. Jeg setter tittelen til delkapitlets navn når jeg legger den inn. Det som betyr noe, er at **filnavnet sier hvilket delkapittel den er**.

| # | Delkapittel | Kilde | Gi filen navnet |
|---|---|---|---|
| 7.7 | 7.7 Oppsummering (kapittel 7) | kap07 | `7.7.m4a` |
| 8.1 | 8.1 Maskinen og de tre spørsmålene | kapittel 8 | `8.1.m4a` |
| 8.2 | 8.2 Gjetting og spekulasjon | kapittel 8 | `8.2.m4a` |
| 8.3 | 8.3 Kjerner og tråder | kapittel 8 | `8.3.m4a` |
| 8.4 | 8.4 Bufferen og minnet | kapittel 8 | `8.4.m4a` |
| 8.5 | 8.5 Tre slags regneenheter | kapittel 8 | `8.5.m4a` |
| 8.6 | 8.6 Avbrudd og virtuelt minne | kapittel 8 | `8.6.m4a` |
| 8.7 | 8.7 Spectre: når maskinen røper et passord | kapittel 8 | `8.7.m4a` |
| 8.8 | 8.8 Hele stabelen | kapittel 8 | `8.8.m4a` |

Legg 7.7 i `Kap07/Podkast/` og 8.1 til 8.8 i `Kap08/Podkast/`.

Hovedpunktene er hentet fra videoene og delkapitlenes overskrifter. Kapitlet er fasit: der prompten og kapitlet ikke stemmer, gjelder kapitlet, og NotebookLM skal ikke fylle på med egne tall.

---

## 1. 7.7 Oppsummering (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 7 som kilde. Oppsummer hele kapitlet: minnehierarkiet, lokalitet, cachen, pipelinen og hasardene. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Dette er en oppsummering, ikke en ny gjennomgang: ikke gå dypt inn i eksemplene.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: kapitlet handlet om to ting som ser helt ulike ut, minnet og samlebåndet, men som egentlig er samme idé to ganger: de nekter å vente.
2. Problemet: minnet er mye tregere enn prosessoren. Løsningen er et hierarki, lag på lag, der det vi bruker mest ligger øverst.
3. Hvorfor det virker: lokalitet. Det vi brukte nylig, bruker vi snart igjen, og det som ligger ved siden av, trenger vi ofte etterpå. Cachen utnytter det, og de få bommene betyr mer enn alle treffene.
4. Pipelinen: i stedet for å vente på at én ordre blir ferdig, starter neste mens forrige er halvveis, som et samlebånd.
5. Der begge feiler: begge bygger på et mønster. Brytes mønsteret, stopper de opp: cachen med bom, pipelinen med hasarder. Cachen og pipelinen er raske bare så lenge programmet oppfører seg forutsigbart. (kan kuttes)
6. Avslutt rolig: begge nekter å vente, og begge feiler når mønsteret brytes.

STIL
- Bruk bilder og metaforer (en pult, en hylle og et bibliotek, et samlebånd). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 2. 8.1 Maskinen og de tre spørsmålene (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 8 som kilde. Hold deg bare til åpningen: en moderne maskin med kjerner, buffer, minne, grafikk og nevral motor, og de tre spørsmålene kapitlet svarer på. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar de enkelte delene i dybden: de kommer i de neste podkastene.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: du har lært å bygge en liten maskin, helt ned til kretsene. Nå ser vi på en ekte, moderne maskin og spør hvordan den kan være så fort.
2. Maskinen på ett brett: åtte kjerner, delt buffer, arbeidsminne, integrert grafikk og en nevral motor, samlet på én brikke (SoC). Bruk tallene fra kapitlet. Pek på at alt dette er deler du allerede kjenner igjen, bare mange flere.
3. De tre spørsmålene kapitlet svarer på: bruk nøyaktig de tre som kapitlet formulerer, og knytt hvert av dem til én del av maskinen.
4. Ytelse: hva vi egentlig mener når vi sier at en maskin er rask. Klokkefrekvensen i gigahertz sier ikke alt. (kan kuttes)
5. Avslutt rolig: ingenting i maskinen er magi, alt har en grunn, og vi skal finne grunnene.

STIL
- Bruk bilder og metaforer (en by med mange arbeidere og felles lager, en brikke som et lite samfunn). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 3. 8.2 Gjetting og spekulasjon (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 8 som kilde. Hold deg bare til delen om videresending, forgreningsprediksjon, superskalar, utføring ute av rekkefølge og spekulativ utføring. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar Spectre eller cachen i detalj.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: en pipeline er et samlebånd, men et samlebånd må vite hva som kommer. Noen ganger vet det ikke, og da må maskinen gjette.
2. Videresending: i stedet for å vente på at et resultat skrives tilbake, rekkes det over bordet til neste ordre som trenger det. Det fjerner konsekvensen av en hasard.
3. Forgreningsprediksjon: ved et hopp gjetter maskinen hvilken vei det går, og starter allerede der. Den gjetter riktig over 95 prosent av gangene, og feil gjetting koster en tømt pipeline.
4. Flere samlebånd: superskalar betyr flere ordrer samtidig. Utføring ute av rekkefølge: maskinen kan ta ordrer i en annen rekkefølge, men fullfører dem i programmets rekkefølge, så ingen merker forskjellen. (kan kuttes)
5. Spekulativ utføring: maskinen regner videre på en gjetning og kaster kladden hvis den var feil. Poenget er at ingenting blir synlig før gjetningen er bekreftet.
6. Avslutt rolig: maskinen er rask fordi den gjetter, og trygg fordi den kaster det den gjettet feil.

STIL
- Bruk bilder og metaforer (en kokk som starter på neste rett før han vet bestillingen, en kladd som kastes). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 4. 8.3 Kjerner og tråder (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 8 som kilde. Hold deg bare til delen om kjerner, tråder, prosesser, SMT og Amdahls lov. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar cachen eller virtuelt minne.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: hvorfor har maskinen åtte kjerner, og ikke én kjerne som går åtte ganger så fort? Fordi vi har gått tom for måter å gjøre én kjerne raskere på.
2. Prosesser, tråder og kjerner: trådene er arbeidet, og kjernene er arbeiderne. En prosess kan ha flere tråder. Operativsystemet fordeler trådene på kjernene.
3. SMT: én kjerne kan late som den er to, ved å bruke ventetiden til den ene tråden til å gjøre noe for den andre. Gevinsten er bare 10 til 30 prosent, ikke dobbelt.
4. Amdahls lov: den delen av programmet som ikke kan deles, bestemmer taket. Åtte kjerner gir sjelden åtte ganger så rask kjøring. Bruk regneeksemplet fra kapitlet.
5. Prisen for flere kjerner: samtidighetsfeil. Når flere tråder rører de samme dataene, kan resultatet bli feil på måter som er vanskelige å finne. (kan kuttes)
6. Avslutt rolig: flere kjerner hjelper bare så mye som programmet kan deles.

STIL
- Bruk bilder og metaforer (et kjøkken med flere kokker, en kø der noen ting må gjøres av én person). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 5. 8.4 Bufferen og minnet (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 8 som kilde. Hold deg bare til delen om hvorfor maskinen har en stor, delt buffer når minnet er mye tregere. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke gå dypt inn i cache-mekanikken, den er dekket i kapittel 7.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: minnet er omtrent hundre ganger for tregt for prosessoren. Hele maskinen er bygget for å skjule det.
2. Bufferen: en liten, rask kopi av det vi nylig brukte, tett på kjernene. Treff er raskt, bom koster dyrt. Den virker fordi programmer har lokalitet.
3. Lagene: L1 og L2 ligger hos hver kjerne, og L3 er delt mellom alle kjernene. Bruk tallene fra kapitlet.
4. Hvorfor delt? En delt buffer holder dataene nær alle kjernene, og kjerner som jobber med de samme dataene slipper å hente dem hver for seg. Kjerner som hviler, gir plass til de som trenger den. (kan kuttes)
5. Bufferen er usynlig for programmet: du skriver aldri «legg dette i cachen». Maskinen gjør det selv.
6. Avslutt rolig: en stor, delt buffer holder dataene nær, og derfor ser minnet raskere ut enn det er.

STIL
- Bruk bilder og metaforer (en felles kjøkkenbenk mellom mange kokker, et lager langt unna). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 6. 8.5 Tre slags regneenheter (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 8 som kilde. Hold deg bare til delen om CPU, GPU og nevral motor, kretser som bare kan én ting, og hvorfor transport koster mer enn regning. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar kjerner, tråder eller cache.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: i maskinen sitter tre helt forskjellige slags regnere. Spørsmålet er ikke hvilken som er best, men hvordan oppgaven ser ut.
2. CPU mot GPU: bildet i kapitlet er noen få kokker mot en skoleklasse. CPU-en klarer valg og hopp, GPU-en gjør det samme på tusenvis av tall samtidig.
3. Kretser som kan én ting: fleksibilitet koster strøm. En krets som bare kan én oppgave, gjør den mye mer effektivt.
4. Nevral motor: kunstige nevrale nett er mest en lang rekke vektede summer. Bruk det kapitlet sier om hva en nevral motor gjør.
5. Det overraskende: for nevrale nett er det ikke regningen som koster mest, men transporten. Det koster mer å flytte et tall enn å gange det. (kan kuttes)
6. Avslutt rolig: valget av regner handler om hvordan oppgaven ser ut, og om hvor langt tallene må flyttes.

STIL
- Bruk bilder og metaforer (noen få kokker mot en skoleklasse, et verktøy som kan én ting veldig bra). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 7. 8.6 Avbrudd og virtuelt minne (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 8 som kilde. Hold deg bare til delen om avbrudd og virtuelt minne. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar Spectre eller cachen.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: du trykker på en tast mens et program kjører. Programmet merker ingenting, og likevel dukker bokstaven opp. Hvordan?
2. Avbrudd: en ledning prosessoren ser på. Når den slår ut, lagrer maskinen tilstanden, kjører en avbruddsrutine, og fortsetter akkurat der programmet slapp. Programmet vet ikke at det har vært borte.
3. Bildet: en leser som blir avbrutt midt i en setning, og som setter fingeren på ordet og leser videre etterpå. (kan kuttes)
4. Virtuelt minne: to programmer sier «kasse 42», og havner i hvert sitt rom. Hvert program får sitt eget adresserom, så de kan ikke se eller ødelegge hverandres data.
5. Hvordan: maskinen oversetter hver adresse programmet bruker, til en ekte adresse, med en tabell. Bruk bare det kapitlet sier om sider og oversettelse. (kan kuttes)
6. Avslutt rolig: avbrudd lar maskinen gjøre flere ting uten at noen merker det, og virtuelt minne gir hvert program sitt eget rom.

STIL
- Bruk bilder og metaforer (en leser som avbrytes, hotellrom med samme romnummer i ulike etasjer). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 8. 8.7 Spectre: når maskinen røper et passord (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 8 som kilde. Hold deg bare til delen om Spectre: hvordan spekulasjon og cache sammen lar tiden avsløre en hemmelighet. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke gi en oppskrift på et angrep: forklar ideen, ikke fremgangsmåten.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: ingen har brutt noen regel. Programmet gjorde ingen feil, og maskinen gjorde ingen feil. Likevel kan et passord lekke.
2. De to sannhetene: maskinen gjetter og regner videre, og kaster resultatet hvis den gjettet feil. Og cachen husker det som ble hentet, også når gjetningen ble kastet. Begge utsagn er sanne, og sammen er de et sikkerhetshull.
3. Ideen med fem steg og et stoppeur: det ble gjettet feil, men det spor som ble igjen i cachen, kan måles. Ett av 256 oppslag går fort, og tiden røper hvilket. Tiden er en sidekanal. Forklar på et overordnet nivå, uten detaljer ut over det kapitlet sier.
4. Hvorfor dette er så grunnleggende: en hemmelig verdi ble brukt som adresse, og adressen avgjør hva som havner i cachen. Ingen feil i programmet, bare laget under som lekker.
5. Hva gjør man? Lapper (patch) i programvare og maskinvare, men de koster ytelse. Ytelse mot sikkerhet er en avveining. (kan kuttes)
6. Avslutt rolig: du kan ikke se hva maskinen gjettet, men tiden røper det.

STIL
- Bruk bilder og metaforer (en bibliotekar som henter bøker på forhånd og la dem på pulten, selv om bestillingen ble trukket). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 9. 8.8 Hele stabelen (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 8 som kilde. Hold deg bare til slutten: alle lagene fra kode til transistorer satt sammen. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Dette er en oppsummering av hele faget sett fra toppen, ikke en ny gjennomgang.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: vi starter med én linje: «svar er a pluss b». Hva skjer på veien ned til transistorene?
2. Stigen nedover: koden blir maskinkode, maskinkoden blir bit, bit blir styresignaler, styresignaler blir spenning og ladning i transistorer. Følg bildet fra kapitlet og fortell det som en reise.
3. Hvert lag er en kontrakt: laget over trenger ikke vite hvordan laget under gjør det. Det er det som gjør det mulig å bygge noe så stort.
4. Alt har en avveining, og hver egenskap ved maskinen har en grunn: hvorfor cache, hvorfor pipeline, hvorfor flere kjerner, hvorfor virtuelt minne. Nevn dem kort, hver med sin grunn.
5. Tiden følger med hele veien: hver ting maskinen gjør, tar tid, og mye av arbeidet i en moderne maskin handler om å skjule ventetid. (kan kuttes)
6. Avslutt rolig: ingen av lagene er magi lenger.

STIL
- Bruk bilder og metaforer (en trapp ned i en kjeller, en stabel av lag som hver gjør én jobb). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## Etter generering

Gi hver fil navnet fra tabellen, legg dem i riktig mappe og gi meg beskjed. Jeg legger dem inn i riktig delkapittel, setter delkapitlets navn som tittel og velger ikon med mann og dame fra kapittelets podkastikoner (kapittel 8 har ikoner fra før). Jeg sjekker at lengden stemmer og at de starter raskt.
