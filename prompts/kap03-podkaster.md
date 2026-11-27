# NotebookLM-prompter til korte podkaster: ett delkapittel av gangen (kapittel 3)

Kilde: `kap03.pdf` fra mappen «Pensum Kompendier». Lim hele prompten for ett delkapittel inn i «tilpass»-feltet i NotebookLM (Audio Overview), med kapittel 3 som kilde. Lag én podkast per delkapittel.

Lengde: kort, ca. 5 minutter (ca. 700 ord) per podkast. NotebookLM styrer lengden løst, så ordtallet er et ønske, ikke en garanti. Kommer en podkast ut for lang, bytt «5 minutter» med «4 minutter» (ca. 550 ord) og kutt punktene som er merket «kan kuttes». Hver podkast står på egne ben.

**Tittel og plassering.** NotebookLM gir hver podkast en egen tittel som ikke sier hvilket delkapittel den hører til. Det spiller ingen rolle: jeg setter tittelen til delkapitlets navn når jeg legger den inn (for eksempel «3.5 Hent og utfør»). Det som betyr noe, er at **filnavnet sier hvilket delkapittel den er**, så gi hver fil navnet i tabellen under (`3.1.m4a`, `3.2.m4a` og så videre) før du legger den i mappen.

Hele-kapitlet-podkasten for kapittel 3 finnes fra før, så den lages ikke på nytt.

| # | Delkapittel | Lengde | Gi filen navnet |
|---|---|---|---|
| 3.1 | 3.1 Introduksjon | ca. 5 min (ca. 700 ord) | `3.1.m4a` |
| 3.2 | 3.2 Fra språk til maskin | ca. 5 min (ca. 700 ord) | `3.2.m4a` |
| 3.3 | 3.3 Rommet med hundre postkasser | ca. 5 min (ca. 700 ord) | `3.3.m4a` |
| 3.4 | 3.4 Ordren som et tall | ca. 5 min (ca. 700 ord) | `3.4.m4a` |
| 3.5 | 3.5 Hent og utfør | ca. 5 min (ca. 700 ord) | `3.5.m4a` |
| 3.6 | 3.6 Instruksjonssettet og de første programmene | ca. 5 min (ca. 700 ord) | `3.6.m4a` |
| 3.7 | 3.7 Assembler: navn i stedet for tall | ca. 5 min (ca. 700 ord) | `3.7.m4a` |
| 3.8 | 3.8 Kontrollflyt | ca. 5 min (ca. 700 ord) | `3.8.m4a` |
| 3.9 | 3.9 Adresser, etiketter og data | ca. 5 min (ca. 700 ord) | `3.9.m4a` |
| 3.10 | 3.10 Oppsummering | ca. 5 min (ca. 700 ord) | `3.10.m4a` |

Legg filene i `Kap03/Podkast/`.

---

## 1. 3.1 Introduksjon (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 3 («Instruksjoner») som kilde. Hold deg bare til åpningen av kapitlet og delen om at et program er tall i minnet. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar hvordan maskinen kjører instruksjoner i detalj: det kommer i de neste podkastene.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: i 1930-årenes USA fantes det rom fulle av mennesker som regnet. De ble kalt computers, for det betydde «en som regner», og de fleste var kvinner.
2. Hver hadde en regnemaskin, papir og en liste med instruksjoner, for eksempel «ta tallet i rad 17, gang med 2,71828». Ingen trengte å vite hva tabellen skulle brukes til. De fulgte listen.
3. Det er nettopp derfor arbeidet lot seg overta av en maskin: den trenger ikke forstå, bare følge ordre.
4. Poenget: et program er tall i minnet, og maskinen kan ikke se forskjell på et tall den skal regne med og et tall den skal adlyde. Forskjellen ligger bare i hvordan tallet blir brukt.
5. Koblingen til forrige kapittel: et bitmønster betyr ingenting uten en tolkning, og her møter vi den viktigste av dem. (kan kuttes)
6. Avslutt rolig: maskinen leser et tall og gjør det tallet sier.

STIL
- Bruk bilder og metaforer (et rom fullt av regnere med hver sin liste, en kokebok uten å vite hva middagen er). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 2. 3.2 Fra språk til maskin (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 3 («Instruksjoner») som kilde. Hold deg bare til delen om nedstigningen fra Python til maskinkode, kompilator mot tolk, og hvorfor vi går helt ned. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar LMC eller instruksjoner i detalj.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: du skriver «svar = a + b» i Python, én linje. Men prosessoren kan ikke lese den, den kan ikke lese bokstaver i det hele tatt. Så noe må skje på veien.
2. Stigen: øverst høynivåspråk som Python, Java og C, laget for mennesker. Nederst maskinkode, bare tall. Mellom dem assemblerspråk, maskinkoden med navn på, ett navn per instruksjon.
3. Kompilator: oversetter hele programmet én gang, før det kjøres, og resultatet er en fil med maskinkode. C og Rust gjør det slik.
4. Tolk: tar programmet linje for linje mens det kjører. Python oversetter først til bytekode, og så leser selve tolken, skrevet i C, bytekoden. Det finnes aldri maskinkode for din Python. Den ferdige oversettelsen er raskere å kjøre, tolken raskere å komme i gang med.
5. Hvorfor gå helt ned når du kanskje aldri skriver assembler igjen? Tre grunner: abstraksjonene lekker, så svaret på uforklarlig tregt eller minnefeil ligger under. Sikkerhetshull bor her nede. Og resten av faget bygger på dette. (kan kuttes)
6. Kan kuttes: Simula, objektorientert programmering ble oppfunnet i Oslo av Ole-Johan Dahl og Kristen Nygaard i 1960-årene. (kan kuttes)
7. Avslutt rolig: ingen maskin leser Python, den leser tall.

STIL
- Bruk bilder og metaforer (en stige ned i en kjeller, en oversetter som tolker mens du snakker mot en som oversetter hele boka). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 3. 3.3 Rommet med hundre postkasser (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 3 («Instruksjoner») som kilde. Hold deg bare til delen om Little Man Computer: rommet, postkassene, kontoristen og regelen om at en ordre og en verdi ser like ut. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar instruksjonene eller hent-utfør-syklusen i detalj: de kommer i andre podkaster.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: vi skal bruke en lekemaskin, Little Man Computer, LMC, laget av Stuart Madnick ved MIT. Simulatoren i nettleseren er laget av Peter Higginson. Den regner i titallssystemet, så vi kan forstå instruksjoner uten å tenke på bit.
2. Rommet: et lukket rom med hundre postkasser, 00 til 99, hver med en lapp med et tresifret tall. En kalkulator som viser tre sifre, en teller, en innkurv og en utkurv. En kontorist som bare kan det som finnes i rommet.
3. Hvorfor akkurat hundre? Fordi en adresse skal få plass i to sifre. Flere postkasser ville krevd et tredje siffer og ikke latt plass til noe annet i en tresifret instruksjon.
4. Sted mot verdi: postkasse 42 er et sted, tallet 42 en verdi, som en pakkeboks: nummeret sier hvor, ikke hva som ligger der. ADD 99 betyr «legg til det som ligger i postkasse 99», ikke «legg til 99».
5. Regelen som bærer resten av kapitlet: kontoristen kan ikke se forskjell på en ordre og en verdi. Det avgjøres av om han kommer dit for å hente en ordre eller en verdi. (kan kuttes: simulatoren, bruk Step og husk Reset)
6. Avslutt rolig: adressen sier hvor, innholdet sier hva, og hva et tall er, avgjøres av hvordan det brukes.

STIL
- Bruk bilder og metaforer (et postkontor, en pakkeboks, en kontorist i et lukket rom). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 4. 3.4 Ordren som et tall (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 3 («Instruksjoner») som kilde. Hold deg bare til delen om hvordan en instruksjon er bygget: opkode og adressedel, instruksjoner uten adresse og instruksjonssettets størrelse. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar hent-utfør-syklusen eller programmer.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: en instruksjon i LMC er et tresifret tall. Det er alt en instruksjon er.
2. To deler: det første sifferet sier hva som skal gjøres (opkoden), de to siste sier hvor (adressedelen). 542 er hent verdien i postkasse 42. 199 er legg postkasse 99 til kalkulatoren. 000 er stopp. Hvilket tall som betyr hva, er et valg noen har tatt.
3. Stopp: 000 har også en adressedel, men den brukes ikke. Alle tall som begynner på null, stopper maskinen: 017 stopper like effektivt.
4. Uten adresse: 901 leser et tall fra innkurven, 902 skriver til utkurven, 922 skriver ett tegn. Alle har opkode 9, og de to siste sifrene skiller dem. 901 betyr ikke «gjør noe med postkasse 01».
5. Elleve instruksjoner: ni opkoder (4 står ledig), og opkode 9 dekker tre. Lite, men nok: kraften kommer av at enkle operasjoner gjentas svært mange ganger. I en ekte maskin er ordren et bitmønster delt i to felt, med samme avveining: flere bit til opkoden gir flere ordrer, flere til adressen gir mer minne. (kan kuttes)
6. Avslutt rolig: opkoden sier hva, adressen sier hvor.

STIL
- Bruk bilder og metaforer (et skjema med to felt, en kommandolinje med et nummer). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 5. 3.5 Hent og utfør (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 3 («Instruksjoner») som kilde. Hold deg bare til delen om hent-utfør-syklusen, registrene og programtelleren. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar hele instruksjonssettet eller programmer.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: nå vet vi hva en ordre er, og nå skal vi se hvordan den blir utført. Kontoristen gjør det samme om og om igjen, i en løkke som aldri varierer: hent-utfør-syklusen.
2. Fire steg: hent (bruk telleren som adresse, hent ordren og klikk telleren ett hakk fram), del (opkoden til instruksjonsregisteret, adressedelen til adresseregisteret), utfør, gjenta.
3. En runde med tall: telleren står på 25, postkasse 25 inneholder 589, postkasse 89 inneholder 222, og kalkulatoren viser 333. Ordren hentes, telleren blir 26, 589 deles i 5 og 89, opkode 5 betyr hent, og kalkulatoren viser 222. Postkasse 89 er uendret, men 333 er borte for godt.
4. De fire registrene: akkumulatoren (kalkulatoren), programtelleren, instruksjonsregisteret og adresseregisteret: små lagringsplasser i prosessoren, langt raskere enn en postkasse.
5. Telleren klikkes under hentingen og peker alltid på den neste ordren, som å flytte fingeren ned til neste linje før du gjør det linja sa. Derfor virker hopp: ordren overskriver klikket. (kan kuttes)
6. Den viktigste konsekvensen: syklusen spør aldri om det den hentet er en ordre. Legger du data der kontoristen henter sin neste ordre, blir dataene utført. Det er her hacking kan skje. (kan kuttes)
7. Avslutt rolig: hent, del, utfør og gjenta er hele maskinen.

STIL
- Bruk bilder og metaforer (en nummerert huskeliste med fingeren din, en kontorist som alltid gjør de samme fire tingene). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 6. 3.6 Instruksjonssettet og de første programmene (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 3 («Instruksjoner») som kilde. Hold deg bare til delen om instruksjonssettet og de første programmene: addisjon, postkasse 99, tre tall og tekst. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar assembler, etiketter eller hopp i detalj.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: her er alle ordrene kontoristen forstår, tolv stykker fra HLT til DAT: stopp, legg til, trekk fra, lagre, hent, tre slags hopp, les, skriv, skriv tegn og sett av en postkasse.
2. Det første programmet: legg sammen to tall. 901 les første tall, 399 lagre i postkasse 99, 901 les andre tall, 199 legg til det som ligger i 99, 902 skriv ut, 000 stopp. Kjørt med 12 og 5 blir svaret 17, og postkasse 99 er fortsatt 12: ADD leser, den tømmer ikke.
3. Hvorfor lagre det første tallet? Fordi kalkulatoren bare har plass til ett tall. Leser vi det andre rett inn, blir det første borte. Akkumulatoren er en arbeidsbenk, ikke et lager, og derfor finnes STA.
4. Hvorfor postkasse 99? Fordi den er langt unna programmet. Legger du data i postkasse 03, blir et datatall utført. Å glemme HLT er den vanligste feilen: kontoristen fortsetter inn i dataene.
5. Tre tall: les, legg til, lagre tilbake, det samme mønsteret som en løkke bruker. (kan kuttes)
6. Tegn er tall: 104, 101 og 105 er h, e og i, og 922 skriver hver ut som tegn, så programmet skriver «hei». Hadde HLT manglet, ville tallet 104 blitt lest som en ordre: ADD 04. Tallet er både bokstaven h og ordren. (kan kuttes)
7. Avslutt rolig: akkumulatoren er en arbeidsbenk, data skal ligge langt unna, og husk å stoppe.

STIL
- Bruk bilder og metaforer (en arbeidsbenk og et lager, et kjøkken, en oppskrift som må ha et slutt). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 7. 3.7 Assembler: navn i stedet for tall (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 3 («Instruksjoner») som kilde. Hold deg bare til delen om assembler: hvorfor tall er tungvint og hva en assembler faktisk er. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar etiketter, DAT eller hopp.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: se på dette programmet: 901 399 901 199 902 000. Hva gjør det? Du vet svaret, for du leste det for to sider siden. Men du ser det ikke, du husker det. Det er problemet med maskinkode: den er ikke laget for mennesker.
2. Fire grunner til at tall er tungvint: du må huske hva hvert tall betyr, du kan ikke se hva programmet gjør, du ser ikke hva som er data og hva som er kode, og setter du inn én instruksjon, må alle adresser rettes. Den fjerde er verst.
3. Løsningen: gi instruksjonene navn, og skriv et program som bytter navnene tilbake til tall. Det er en assembler, og språket heter assemblerspråk. INP, STA 99, INP, ADD 99, OUT, HLT: nå ser du hva programmet gjør.
4. En assembler er en én-til-én-oversettelse: hver linje blir nøyaktig én postkasse. Det skiller den fra en kompilator, som kan gjøre én Python-linje om til hundre instruksjoner, eller til null.
5. Maskinen har aldri sett LDA. Den er noe vi skriver, og assembleren er programmet som fjerner det igjen. Dette er abstraksjon, og her kan du se gjennom den. (kan kuttes)
6. Avslutt rolig: det ligger alltid bare tall i postkassene.

STIL
- Bruk bilder og metaforer (et språk med navn mot et med nummer, en oversetter som aldri legger til noe). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 8. 3.8 Kontrollflyt (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 3 («Instruksjoner») som kilde. Hold deg bare til delen om hopp og kontrollflyt: BRA, BRZ, BRP, løkker og if. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar etiketter eller selvmodifiserende kode.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: alt vi har skrevet til nå, kjører rett fram. En maskin som bare kan det, er en kalkulator. Det som gjør en datamaskin til noe annet, er at den kan velge, og valget er bygd av muligheten til å sette programtelleren til hva som helst.
2. De tre hoppene: BRA hopper alltid, BRZ hopper hvis akkumulatoren er null, BRP hopper hvis den er null eller positiv. Fellen: null er positivt i BRP. Hoppene ser bare på akkumulatoren, ikke på ordren over. Alle sammenligninger blir en subtraksjon og et hopp.
3. Nedtelling fra 10: LDA, OUT, SUB 1 og BRA tilbake. Med BRA hopper løkka alltid og kommer aldri til HLT. Byttes BRA med BRP, skrives 10 til 0 og så stopper det, fordi minus 1 ikke er positivt. I simulatoren stopper den bare til slutt fordi kalkulatoren har tre sifre.
4. Samme i Python: fire linjer mot sju postkasser. I Python står betingelsen øverst i løkka, i LMC står hoppet nederst og betingelsen er en subtraksjon lenger opp. Rekkefølgen snur.
5. If-else: en BRP som hopper forbi else-grenen. Les to tall og skriv ut forskjellen som positivt tall. (kan kuttes)
6. Feilen: dataene ligger rett etter HLT. Taster brukeren 7, leses det som en stoppordre og alt ser bra ut, men 512 blir lest som LDA 12. Feilen viser seg bare for noen inndata, den verste typen. (kan kuttes)
7. Avslutt rolig: et betinget hopp er veiskillet som lar en løkke ende.

STIL
- Bruk bilder og metaforer (et veiskille, en løkke på en bane, en dørklokke). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 9. 3.9 Adresser, etiketter og data (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 3 («Instruksjoner») som kilde. Hold deg bare til delen om adresser, etiketter og data: problemet med tall som adresser, etiketter, DAT, hva som ligger i postkassen, selvmodifiserende kode og hva som kan gå galt. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar hent-utfør-syklusen eller hopp i detalj.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: programmene våre blir lange nok til å bli upraktiske, og de er skjøre. Se på nedtellingen: legger du til en INP øverst, forskyves alt ett hakk, og tre adresser peker feil. Ingen feilmelding, programmet gjør bare noe annet.
2. Etiketter: et navn på en adresse. Døp en postkasse i venstre kolonne, pek på den i høyre. Assembleren regner ut adressene på nytt hver gang. Ikke det samme som en Python-variabel: en variabel er et navn på en verdi som kan flytte seg, en etikett er et navn på en adresse som ligger fast.
3. DAT: ikke en instruksjon, men en beskjed til assembleren om å sette av en postkasse og eventuelt legge et starttall i den. En DAT uten starttall inneholder det som lå der forrige gang, så programmet virker kanskje første gang og feiler andre gang. Initialiser alltid dataene dine.
4. Hva ligger i postkassen? «en DAT 1» i 00 gir 001, «peker DAT en» i 01 gir 000, og «hent LDA en» i 02 gir 500. En etikett er bare et tall, en instruksjon er bare et tall, og forskjellen er sifferet lengst til venstre.
5. Selvmodifiserende kode: LDA 12 er tallet 512, og legger du til én, blir det LDA 13. Programmet kan skrive om sin egen instruksjon for å gå gjennom en liste. Det som legges til, er adressedelen, ikke verdien. Ekte prosessorer bruker indeksregistre i stedet. (kan kuttes)
6. Er det lov? Operativsystemer merker minne som skrivbart eller kjørbart, som regel ikke begge deler, men nettleseren skriver kode med vilje når den kjører JavaScript. Grensen mellom kode og data finnes i operativsystemet, ikke i silisiumet. Skriver et program til feil adresse, overskrives det som lå der: data gir feil svar, en instruksjon gir feil kjøring, og kan en utenforstående styre adressen, bestemmer vedkommende hva som kjøres. Det ligger under mange sikkerhetshull. (kan kuttes)
7. Avslutt rolig: etiketter løser forskyvningen, og grensen mellom kode og data er noe vi håndhever.

STIL
- Bruk bilder og metaforer (et leilighetsbygg der noen flytter dørnumre, en gjesteliste, en oppskrift som endrer seg selv). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 10. 3.10 Oppsummering (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 3 («Instruksjoner») som kilde. Oppsummer hele kapitlet: de ti begrepene i tabellen og den røde tråden. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Dette er en oppsummering, ikke en ny gjennomgang: ikke gå dypt inn i eksemplene.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: kapitlet startet med en Python-linje og endte med et program som redigerer seg selv. Veien mellom dem gikk gjennom én idé, gjentatt fire ganger.
2. Begrepene: maskinkode er programmet som tall. Assembler er navn på tallene, og et program som fjerner navnene igjen. Opkode er første siffer og sier hva, adressedelen er de to siste og sier hvor. Akkumulatoren er arbeidsbenken. Programtelleren er adressen til neste instruksjon.
3. Hent-utfør: hent, del, utfør, gjenta, og telleren klikkes under hentingen. Betinget hopp setter telleren hvis akkumulatoren oppfyller en betingelse. Etikett er et navn på en adresse som forsvinner når assembleren er ferdig, og DAT er en beskjed til assembleren om å sette av en postkasse.
4. Den røde tråden: et tall i minnet kan være både data og instruksjon. Den kom igjen som en advarsel om hvor data skal ligge, som forklaring på hva et program uten HLT gjør, som trikset bak selvmodifiserende kode, og som årsak bak en hel klasse sikkerhetshull.
5. Kontoristen var aldri der: det sitter ingen i maskinen din. Noe annet klikker telleren, deler instruksjonen i to og legger tall sammen. Det er kretser. (kan kuttes)
6. Samme ordre i tre former: som assembler LDA 42, som tall 542, og som bit et mønster av nuller og enere. (kan kuttes)
7. Avslutt rolig: det er bare tall i postkassene, og hva et tall er, avgjøres av hvordan det brukes.

STIL
- Bruk bilder og metaforer (en kontorist i et rom, en kjede som kommer igjen). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## Etter generering

Gi hver fil navnet fra tabellen (`3.1.m4a` til `3.10.m4a`), legg dem i `Kap03/Podkast/` og gi meg beskjed. Jeg legger dem inn i riktig delkapittel, setter delkapitlets navn som tittel og velger et ikon med både mann og dame fra kapittel 3 sine podkastikoner. Jeg sjekker at lengden stemmer og at de starter raskt.
