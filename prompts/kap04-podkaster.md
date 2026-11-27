# NotebookLM-prompter til korte podkaster: ett delkapittel av gangen (kapittel 4)

Kilde: `kap04.pdf` fra mappen «Pensum Kompendier». Lim hele prompten for ett delkapittel inn i «tilpass»-feltet i NotebookLM (Audio Overview), med kapittel 4 som kilde. Lag én podkast per delkapittel.

Lengde: kort, ca. 5 minutter (ca. 700 ord) per podkast. NotebookLM styrer lengden løst, så ordtallet er et ønske, ikke en garanti. Kommer en podkast ut for lang, bytt «5 minutter» med «4 minutter» (ca. 550 ord) og kutt punktene som er merket «kan kuttes». Hver podkast står på egne ben.

**Tittel og plassering.** NotebookLM gir hver podkast en egen tittel som ikke sier hvilket delkapittel den hører til. Det spiller ingen rolle: jeg setter tittelen til delkapitlets navn når jeg legger den inn (for eksempel «4.6 Bussene»). Det som betyr noe, er at **filnavnet sier hvilket delkapittel den er**, så gi hver fil navnet i tabellen under (`4.1.m4a`, `4.2.m4a` og så videre) før du legger den i mappen.

| # | Delkapittel | Lengde | Gi filen navnet |
|---|---|---|---|
| 4.1 | 4.1 Introduksjon | ca. 5 min (ca. 700 ord) | `4.1.m4a` |
| 4.2 | 4.2 To ord for den samme maskinen | ca. 5 min (ca. 700 ord) | `4.2.m4a` |
| 4.3 | 4.3 Ordren som bitmønster | ca. 5 min (ca. 700 ord) | `4.3.m4a` |
| 4.4 | 4.4 Registrene | ca. 5 min (ca. 700 ord) | `4.4.m4a` |
| 4.5 | 4.5 Minnet sett fra prosessoren | ca. 5 min (ca. 700 ord) | `4.5.m4a` |
| 4.6 | 4.6 Bussene | ca. 5 min (ca. 700 ord) | `4.6.m4a` |
| 4.7 | 4.7 ALU-en | ca. 5 min (ca. 700 ord) | `4.7.m4a` |
| 4.8 | 4.8 Flaggene | ca. 5 min (ca. 700 ord) | `4.8.m4a` |
| 4.9 | 4.9 Kontrollenheten og datastien | ca. 5 min (ca. 700 ord) | `4.9.m4a` |
| 4.10 | 4.10 Modellen som binder det sammen | ca. 5 min (ca. 700 ord) | `4.10.m4a` |
| 4.11 | 4.11 Oppsummering | ca. 5 min (ca. 700 ord) | `4.11.m4a` |

Legg filene i `Kap04/Podkast/`.

Hovedpunktene under er hentet fra videoene mine og delkapitlenes overskrifter. Kapitlet er fasit: der prompten og kapitlet ikke stemmer, gjelder kapitlet, og NotebookLM skal ikke fylle på med egne tall.

---

## 1. 4.1 Introduksjon (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 4 som kilde. Hold deg bare til åpningen av kapitlet: bildet av to gravelag som møtes i fjellet, og hva kapitlet skal vise. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar registre, busser, ALU eller kontrollenhet i detalj: de kommer i de neste podkastene.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: i kapittel 3 sto vi utenfor og sendte ordrer inn i maskinen. Nå åpner vi lokket og ser hvordan prosessor og minne faktisk er bygget.
2. Bildet: to gravelag som graver fra hver sin side av et fjell, og som må møtes midt inne i fjellet. Det ene laget er programmereren, som skriver ordrer. Det andre er maskinbyggeren, som bygger kretsene. Møtepunktet er ordren skrevet i bit.
3. Det kapitlet skal svare på: hvordan blir et bitmønster til noe som skjer? Hva er det som hentes, regnes på, flyttes og holdes igjen?
4. De delene vi møter: registre, minneforbindelsen, bussene, ALU-en, flaggene og kontrollenheten, og til slutt modellen som binder dem sammen.
5. Koblingen til forrige kapittel: det meste er det samme som i kapittel 3, bare med riktige navn og et nivå mer detaljer. (kan kuttes)
6. Avslutt rolig: maskinen er ikke magi, den er kretser som følger en ordre i bit.

STIL
- Bruk bilder og metaforer (to gravelag som møtes midt i fjellet, et lokk som åpnes på en maskin). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 2. 4.2 To ord for den samme maskinen (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 4 som kilde. Hold deg bare til delen om forskjellen mellom ISA og mikroarkitektur, kompatibilitet, og RISC mot CISC med ARM og x86. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar registre, busser eller ALU.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: «arkitektur» brukes om to ting som ofte blandes sammen. Den ene er hva maskinen kan gjøre, den andre er hvordan den gjør det.
2. ISA, instruksjonssettarkitekturen: avtalen mellom programmerer og maskin. Hvilke ordrer finnes, hvordan de er kodet, og hvilke registre programmet kan se. Den du programmerer mot.
3. Mikroarkitekturen: hvordan avtalen holdes i silisium. Kretsene, bussene, hvor mange steg en ordre tar. Programmereren ser den ikke.
4. Bildet: rattet og motoren. Rattet er det samme i alle biler av samme slag, og motoren kan byttes uten at du merker det bak rattet.
5. Kompatible maskiner: to maskiner med samme ISA kjører samme program, selv om innmaten er helt ulik. Derfor kan en ny generasjon prosessor kjøre gamle programmer, og ny generasjon kan ha en gammel ISA.
6. RISC og CISC: to filosofier. RISC, få og enkle ordrer, ARM er et eksempel. CISC, mange og kraftige ordrer, x86 er et eksempel. Bruk bare det kapitlet sier om forskjellene. (kan kuttes)
7. Avslutt rolig: ISA er løftet, mikroarkitekturen er hvordan løftet holdes.

STIL
- Bruk bilder og metaforer (rattet og motoren, en kontrakt mot et verksted). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 3. 4.3 Ordren som bitmønster (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 4 som kilde. Hold deg bare til delen om hvordan en ordre blir et bitmønster: felt, avveiningen mellom opkode og adresse, å regne baklengs, MIPS-formatene og hvorfor programtelleren øker med fire. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar registre, busser eller kontrollenhet.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: i kapittel 3 var en ordre et tresifret tall. Maskinen bruker ikke titallssystemet, så nå skriver vi samme ordre i bit. LDA 42 blir 0101 00101010: fire bit opkode og åtte bit adresse, tolv bit til sammen.
2. Avveiningen: ordet har fast bredde, så hver bit du gir til opkoden, tar du fra adressen. Flere bit til opkoden gir flere ordrer, flere bit til adressen gir mer minne å peke på.
3. Å regne baklengs: fra kravene til hvor bredt ordet må være. Hvor mange ordrer trenger du, hvor mye minne skal du kunne peke på, og rund opp til et helt antall byte. Bruk bare regneeksemplet fra kapitlet.
4. Ekte maskin, MIPS: tre formater på 32 bit, R-, I- og J-format. Registre er billige å peke på, fordi et registernummer trenger bare noen få bit, mens en minneadresse trenger mange. (kan kuttes)
5. Hvorfor telleren øker med fire: minnet adresseres i byte, og en ordre på 32 bit er fire byte. Telleren må hoppe fire for å lande på neste ordre. (kan kuttes)
6. Avslutt rolig: en ordre er et ord delt i felt, og hvert felt koster plass.

STIL
- Bruk bilder og metaforer (et skjema med faste ruter, en bagasjelapp med plass til bare så mange tegn). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 4. 4.4 Registrene (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 4 som kilde. Hold deg bare til delen om registre: hva et register er, de fire registrene fra kapittel 3, generelle registre og registerfilen, og hvorfor registre finnes. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar MAR, MDR, busser eller ALU.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: et register er en liten lagringsplass inne i selve prosessoren. Bildet er lommer, ikke garderobe: lommene dine er alltid for hånden, men det er få av dem.
2. Hva som gjør et register til et register: det har en fast jobb, og det har ikke en adresse. Det er kablet til sin rolle.
3. De fire du kjenner: akkumulatoren, programtelleren, instruksjonsregisteret og adresseregisteret. Si kort hva hvert av dem gjør.
4. Og flere: generelle registre, samlet i en registerfil. Registre og ordrebredde henger sammen, for et registernummer må få plass i ordren.
5. Hvorfor registre finnes: minnet tar tid. Eksempelet i kapitlet: med registre går tellingen ned fra seks turer til minnet til én. Bruk bare tallene fra kapitlet. (kan kuttes)
6. Registerallokering: kompilatoren velger hvilke verdier som får bo i registrene, og hvilke som må ut i minnet. (kan kuttes)
7. Avslutt rolig: registre er prosessorens lommer, få og raske.

STIL
- Bruk bilder og metaforer (lommer mot garderobe, en arbeidsbenk med noen få skuffer innen rekkevidde). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 5. 4.5 Minnet sett fra prosessoren (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 4 som kilde. Hold deg bare til delen om minnet sett fra prosessoren: MAR og MDR, lese/skriv-linja og aktiveringslinja, og hvorfor 32 bit stoppet på fire gigabyte. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar bussene i detalj, de har en egen podkast.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: prosessoren snakker ikke direkte med minnet. Mellom dem ligger to registre, og de har hver sin enkle jobb.
2. MAR, minneadresseregisteret: holder adressen prosessoren vil til, og informasjonen går bare én vei, ut mot minnet. MDR, minnedataregisteret: holder verdien, og den går begge veier, inn og ut.
3. Bildet: MAR er lappen med postkassenummer, MDR er hånden som legger inn eller tar ut pakken.
4. Lese eller skrive: lese/skriv-linja bestemmer retningen, aktiveringslinja bestemmer tidspunktet. Uten aktivering skjer ingenting, selv om adresse og verdi står klare.
5. Hvorfor 32 bit stoppet på fire gigabyte: bredden på MAR setter taket for hvor mye minne du kan peke på. Adressefeltet i ordren kan være smalere enn MAR, og de to er ikke det samme. Bruk bare tallene fra kapitlet. (kan kuttes)
6. Avslutt rolig: MAR sier hvor, MDR bærer hva, og to linjer styrer retning og tidspunkt.

STIL
- Bruk bilder og metaforer (en lapp med postkassenummer, en hånd som legger inn og tar ut, en bryter som sier «nå»). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 6. 4.6 Bussene (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 4 som kilde. Hold deg bare til delen om bussene: adressebuss, databuss og kontrollbuss, bussbredde, og hvorfor brede busser likevel taper mot serielle. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar MAR og MDR i detalj.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: en buss er ledninger som flere deler kan bruke. Ikke en bil, men en bunt ledninger. Bussbredden er antall ledninger.
2. Tre busser, tre jobber: adressebussen bærer adressen, fra prosessor til minne. Databussen bærer verdien, begge veier. Kontrollbussen bærer signalene som sier lese eller skriv og nå.
3. Bredden avgjør noe: brede adressebusser gir mer adresserbart minne, brede databusser flytter mer per tur. Bruk bare det kapitlet sier.
4. Det rare: hvorfor brede busser likevel taper. Skjevhet: signalene på ledningene kommer ikke helt samtidig, og jo raskere klokka går og jo flere parallelle ledninger, desto verre. Skjevhet setter et tak på parallelle busser.
5. Løsningen: serielle busser, én ledning (eller få) med svært høy hastighet. USB og PCIe er eksempler på det. Smale og raske vinner. (kan kuttes)
6. Minnebussen som eksempel på en buss prosessoren bruker hele tiden. (kan kuttes)
7. Avslutt rolig: tre jobber, tre busser, og smal og rask slår bred og treg.

STIL
- Bruk bilder og metaforer (en bunt ledninger, en lang rad løpere som ikke kommer helt samtidig i mål, en enkeltfilsvei som går veldig fort). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 7. 4.7 ALU-en (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 4 som kilde. Hold deg bare til delen om ALU-en: tre inn og to ut, hva den kan regne, og hvordan en bred ALU er bygget av mange små. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar flaggene i detalj, de har en egen podkast.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: ALU-en, den aritmetisk-logiske enheten, er stedet i prosessoren der regningen skjer. Alt annet flytter og holder tall, her skjer det noe med dem.
2. Tre inn, to ut: to datainnganger og ett styresignal fra opkoden. Ut kommer resultatet og flagg. Styresignalet velger hva ALU-en gjør, og det er opkoden som setter det.
3. Hva den kan: addisjon, subtraksjon, logikk og skift. Subtraksjon kan gjøres som addisjon. Multiplikasjon og divisjon kan bygges fra addisjon, men ikke alt kan bygges av addisjon, så noen operasjoner trenger egne kretser. Flyttall har ofte en egen flyttallsenhet.
4. Mange små, satt sammen: en 64-bits ALU er 64 små enheter på ett bit hver, koblet i en kjede. Addisjon blir en kjede via menten: hver liten enhet sender menten videre til naboen.
5. Hvorfor kjeden betyr noe: menten må vandre hele veien, og det er derfor addisjon tar tid. (kan kuttes)
6. Avslutt rolig: ALU-en er en kalkulator styrt av opkoden, bygget av mange små enheter.

STIL
- Bruk bilder og metaforer (en kalkulator med en velger på siden, en rekke små regnere som sender mente videre til naboen). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 8. 4.8 Flaggene (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 4 som kilde. Hold deg bare til delen om flaggene: Z, N, C og V, hvordan et betinget hopp bruker dem, forskjellen på mente og overflyt, og hva menten brukes til. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar resten av ALU-en.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: etter hver regneoperasjon legger ALU-en igjen en liten kvittering: noen ettbits-flagg i et statusregister. De sier noe om resultatet uten at du må se på selve tallet.
2. De fire vanlige: Z, null: resultatet ble null. N, negativ: resultatet er negativt. C, mente: det gikk en mente ut av øverste bit. V, overflyt: svaret passer ikke i bitene vi har.
3. Slik bruker et betinget hopp dem: i en ekte maskin er det flaggene hoppet ser på. Å sammenligne to tall er å trekke dem fra hverandre og se på flaggene, og V må være med, ellers kan sammenligningen bli feil.
4. Mente og overflyt er ikke det samme. Mente alene er ufarlig. Overflyt betyr at svaret er galt. Hvilken som gjelder, avhenger av om vi tolker tallene med eller uten fortegn. Ingen sjekker flagget for deg: maskinen ser det ikke selv.
5. Hva mente brukes til: når en 32-bits ALU legger sammen 64-bits tall, brukes menten til å føre en rest videre fra første halvdel til andre. Maskinen sjekker ikke flagget selv: programmet må gjøre det. (kan kuttes)
6. Avslutt rolig: flagg er små kvitteringer, og det er programmet som må lese dem.

STIL
- Bruk bilder og metaforer (kvittering etter et kjøp, små lamper på et dashbord). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 9. 4.9 Kontrollenheten og datastien (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 4 som kilde. Hold deg bare til delen om kontrollenheten og datastien: dekoderen, veiene data kan ta, hvordan LDA 42 utføres steg for steg, ADD, STA og hopp, og klokka. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar registre, busser eller ALU på nytt.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: vi har registre, busser og en ALU. Hvem bestemmer hva som skjer og når? Svaret er kontrollenheten.
2. Fra opkode til styresignal: en dekoder tar opkoden og slår på nøyaktig én linje. Den linjen setter i gang de riktige styresignalene. Kontrollenheten tenker ikke, den slår på linjer.
3. Datastien: veiene data kan ta mellom registre, ALU og minne. Kontrollenheten åpner og stenger dem. MAR brukes to ganger per ordre: én gang for å hente ordren, én gang for å hente dataene.
4. LDA 42 steg for steg: fem steg gjennom registrene. Hent ordren via MAR og MDR til instruksjonsregisteret, klikk telleren, del opp, send adressen 42 til MAR, hent verdien via MDR til akkumulatoren. Poenget: det meste er flytting av tall. Bruk stegene slik kapitlet har dem.
5. ADD, STA og hopp: ADD og STA ligner LDA, bare med andre veier åpne. I et hopp går adressedelen rett til programtelleren. (kan kuttes)
6. Klokka: holder takten, og alle steg skjer i takt med den. Tempoet må rekke over det tregeste steget. Klokkefrekvensen måles i hertz, og kapitlet nevner megahertz. (kan kuttes)
7. Avslutt rolig: en dekoder, noen veier og en klokke gjør tall til handling.

STIL
- Bruk bilder og metaforer (en dirigent og et orkester, en sporskifter som åpner riktig vei, en metronom). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 10. 4.10 Modellen som binder det sammen (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 4 som kilde. Hold deg bare til delen om von Neumann-modellen og flaskehalsen. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Ikke forklar registre, busser eller ALU i detalj.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: alt vi har gått gjennom, passer inn i én modell, oppkalt etter von Neumann. Den ligger under nesten alle datamaskiner du har brukt.
2. Fire regler, og den viktigste er lagret program: programmet ligger i minnet, som tall, på samme sted og på samme måte som dataene. Minnet er lineært adressert, adressen sier ingenting om hva som ligger der, og ordrer utføres i rekkefølge. Bruk reglene slik kapitlet formulerer dem.
3. Bildet: et kjøkken der oppskriften og råvarene står i samme skap. Det gjør kjøkkenet fleksibelt: bytter du oppskrift, lager du noe helt annet, uten å bygge om kjøkkenet.
4. Flaskehalsen: program og data deler veien til prosessoren, så alt må gjennom én åpning. Kokken må hente både oppskriften og råvarene fra samme skap, gjennom samme dør. Det kalles von Neumann-flaskehalsen.
5. Koblingen til tidligere: dette er det samme som kapittel 3 sa: kode og data er bare tall i minnet. Her ser vi prisen: de deler samme vei. (kan kuttes)
6. Avslutt rolig: lagret program gir fleksibilitet, og samme vei gir flaskehalsen.

STIL
- Bruk bilder og metaforer (kjøkkenet med oppskrift og råvarer i samme skap, én smal dør). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## 11. 4.11 Oppsummering (ca. 5 minutter)

```
Lag en kort podkast på norsk bokmål, ca. 5 minutter (ca. 700 ord), for en student som leser IN1020 (Universitetet i Oslo). To programverter snakker sammen: den ene er nysgjerrig og stiller de spørsmålene en student ville stilt, den andre forklarer rolig og med glimt i øyet. Hyggelig kjemi, som to venner som koser seg over et fag de liker. Muntlig og avslappet, aldri oppramsing.

KILDE OG AVGRENSNING
Hold deg til ca. fem minutter: heller kutte detaljer enn å fylle på.
Bruk kapittel 4 som kilde. Oppsummer hele kapitlet: begrepene i tabellen og den røde tråden. Bruk bare tall og eksempler som står i kapitlet. Ikke finn på detaljer. Dette er en oppsummering, ikke en ny gjennomgang: ikke gå dypt inn i eksemplene.

HOVEDLINJE (fortell det som én sammenhengende historie, ikke som en liste)
1. Åpning: det meste i dette kapitlet er kapittel 3 med riktige navn. Kontoristen i rommet med postkassene viste seg å være kretser.
2. Begrepene, i rekkefølge langs veien en ordre tar: ISA er avtalen, mikroarkitekturen er gjennomføringen. Ordren er et bitmønster delt i felt. Registre er prosessorens lommer. MAR og MDR står mellom prosessor og minne. Bussene er ledninger med tre jobber. ALU-en regner, flaggene er kvitteringen, kontrollenheten med dekoderen og klokka får det hele til å skje i takt.
3. Modellen som binder det sammen: von Neumann, lagret program, og prisen er flaskehalsen.
4. Den ene ideen som kom igjen fire ganger: alt er tall, og hva et tall betyr, avgjøres av hvordan det brukes. Bruk de fire stedene kapitlet selv peker på.
5. Hva som kommer videre: ordren er nå forklart helt ned til kretsene. Neste steg er hva som skjer rundt maskinen. (kan kuttes)
6. Avslutt rolig: en ordre er bit, og bit er kretser som flytter og regner.

STIL
- Bruk bilder og metaforer (en reise langs en ordre, to gravelag som har møttes). Hold deg til få tall om gangen. Gjenta de viktigste begrepene noen ganger, slik at de sitter.
- Ikke annonser seksjonsnumre, kapittelnumre eller «nå går vi til neste del». La overgangene komme naturlig.
- Ikke snakk om stemmene, verten selv eller at dette er en podkast. Ingen hilsen eller avskjed med navn. Ikke nevn andre podkaster eller videoer.
- Avslutt med en kort, rolig oppsummering.
```

---

## Etter generering

Gi hver fil navnet fra tabellen (`4.1.m4a` til `4.11.m4a`), legg dem i `Kap04/Podkast/` og gi meg beskjed. Jeg legger dem inn i riktig delkapittel, setter delkapitlets navn som tittel og velger et ikon med mann og dame fra kapittel 4 sine podkastikoner (bare dame på introen). Jeg sjekker at lengden stemmer og at de starter raskt.
