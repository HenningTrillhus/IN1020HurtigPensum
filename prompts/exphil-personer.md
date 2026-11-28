# Exphil: delen «Personer» (kort oppsummering av 14 personer)

Hver person får **to bilder**: et **ikon** (rundt portrett i samme stil som filosofene på podkastikonene) og et **banner** (bakgrunn bak personens boks). Totalt 28 bilder. Jeg lager prompter i to nivåer: en **felles hovedprompt** du limer inn først hver gang (stilen og reglene), og en **kort personprompt** med det som er spesielt for akkurat den personen.

Du legger ved **et ekte bilde av personen** på ikon-promptene. Bildet brukes bare som forlegg for utseendet (ansiktsform, hår, briller, alder), og tegnes om til samme tegneseriestil som resten. På banner-promptene legger du ved et eksisterende banner (for eksempel `Banner/Vite.jpeg`) som stilreferanse, og **uten** personbildet.

| Person | Ikonfil | Bannerfil |
|---|---|---|
| Åsa Wikforss | `Person_Wikforss_Ikon.jpeg` | `Person_Wikforss_Banner.jpeg` |
| Sharon Street | `Person_Street_Ikon.jpeg` | `Person_Street_Banner.jpeg` |
| Imre Lakatos | `Person_Lakatos_Ikon.jpeg` | `Person_Lakatos_Banner.jpeg` |
| Sally Haslanger | `Person_Haslanger_Ikon.jpeg` | `Person_Haslanger_Banner.jpeg` |
| John Stuart Mill | `Person_Mill_Ikon.jpeg` | `Person_Mill_Banner.jpeg` |
| John Locke | `Person_Locke_Ikon.jpeg` | `Person_Locke_Banner.jpeg` |
| Richard Dawkins | `Person_Dawkins_Ikon.jpeg` | `Person_Dawkins_Banner.jpeg` |
| Galileo Galilei | `Person_Galilei_Ikon.jpeg` | `Person_Galilei_Banner.jpeg` |
| Albert Einstein | `Person_Einstein_Ikon.jpeg` | `Person_Einstein_Banner.jpeg` |
| Philippa Foot | `Person_Foot_Ikon.jpeg` | `Person_Foot_Banner.jpeg` |
| Arne Næss | `Person_Naess_Ikon.jpeg` | `Person_Naess_Banner.jpeg` |
| Sokrates | `Person_Sokrates_Ikon.jpeg` | `Person_Sokrates_Banner.jpeg` |
| Platon | `Person_Platon_Ikon.jpeg` | `Person_Platon_Banner.jpeg` |
| Aristoteles | `Person_Aristoteles_Ikon.jpeg` | `Person_Aristoteles_Banner.jpeg` |

Legg ikonene i `PodkastIconer/Personer/` og bannerne i `KapBanners/Personer/`.

Tips: Lag alle ikonene i **én samtale** hvis du kan, slik at tegnestilen og linjetykkelsen blir lik. Kjør bannerne i en annen samtale.

---

# DEL 1: Ikonene

## Hovedprompt for ikon (lim inn først, hver gang)

Legg ved: (1) bildet av personen som **referanse**, og (2) to eller tre av de eksisterende filosof-ikonene som stilreferanse.

Viktig om ordvalget: Gemini avviser ofte når den tror den skal **gjengi en virkelig person**. Derfor ber prompten om en **oppdiktet tegneseriefigur som ligner på** personen på referansebildet, i stedet for å tegne personen selv. Bildet brukes bare som inspirasjon for utseendet.

```
Create one simple round icon: a friendly, FICTIONAL cartoon character who looks SIMILAR to the person in the attached reference photo, in exactly the same style as the attached reference icons.

HOW TO USE THE PHOTO
- The photo is only inspiration. Do not copy it and do not try to reproduce the real person. Invent an original cartoon character that has a similar general look: similar face shape, hairstyle and hair color, facial hair, glasses, apparent age and mood.
- The result should feel like "someone who resembles them", clearly an illustration and clearly an invented character, not a portrait.
- Draw from the shoulders up, turned slightly toward the viewer, with a calm, kind expression. Clothes in simple, neutral stone colors (or in the style of the era, if described below).

FORMAT
- Square image, 1024 x 1024 px, white background outside the medal. One large, centered, round medal with a thick, even border in muted stone (about RGB 140, 130, 108). The whole figure sits comfortably inside the circle.

STYLE
- Flat vector illustration in cartoon style, thick dark outlines, clean shapes, no gradients, no gloss, no 3D, not photorealistic. Same drawing style and line weight as the reference icons.
- The background inside the medal is one calm stone color (dark stone gray, sandstone or light marble white) with one small, simple object beside the character, described below.
- ABSOLUTELY NO TEXT: no names, letters, numbers, logos or watermarks.
- It must read as a small icon at 56 px: large figure, few details, strong contrast.

THIS IS SPECIFIC FOR THIS CHARACTER:
```

## Personprompter for ikon

Lim inn hovedprompten først, og så ett av disse tilleggene (på norsk går fint, eller oversett det). Tillegget sier hva slags figur som skal **ligne** personen, og hva som skal stå i bakgrunnen. Personen på referansebildet brukes bare som inspirasjon.

### Åsa Wikforss

```
Bakgrunn: lys marmorhvit. Lite motiv: en åpen bok uten tekst og et forstørrelsesglass med en liten hake (bare to streker i V-form) ved siden av, som symboliserer å sjekke fakta. Alder: moderne, rundt femti år. Klær: enkel, mørk genser.
```

### Sharon Street

```
Bakgrunn: sandstein. Lite motiv: en liten DNA-spiral og en tynn vekt i balanse bak skulderen. Moderne, mellom førti og femti. Klær: enkel, mørk jakke.
```

### Imre Lakatos

```
Bakgrunn: mørk steingrå. Lite motiv: et lite skjold som omgir en liten kjerne (en ring innenfor en ring) og en liten komet med hale. Ungarsk filosof fra 1900-tallet: dress og slips i dempede farger, rundt femti år.
```

### Sally Haslanger

```
Bakgrunn: lys marmorhvit. Lite motiv: tre små, sammenlåste byggeklosser og en tynn linje med prikker som forbinder dem (et lite nettverk). Moderne, rundt seksti år. Klær: enkel jakke i dempede farger.
```

### John Stuart Mill

```
Bakgrunn: sandstein. Lite motiv: en liten vekt som har mange små stjerner på den ene skåla. Viktoriansk stil fra 1800-tallet: mørk frakk og et hvitt skjerf, rolig og alvorlig, med skjegg slik det vises på fotografiet.
```

### John Locke

```
Bakgrunn: mørk steingrå. Lite motiv: en liten rullet pergamentrull og en fjærpenn. 1600-tallet: lang parykk med krøller og en enkel, mørk frakk med hvit krave.
```

### Richard Dawkins

```
Bakgrunn: lys marmorhvit. Lite motiv: en liten DNA-spiral og en rund kolbe med bobler i (urtsuppen). Moderne, eldre mann med hvitt hår, mørk dress uten slips.
```

### Galileo Galilei

```
Bakgrunn: mørk steingrå. Lite motiv: et lite teleskop og en liten sol med noen få mørke flekker. Renessanse (rundt 1600): skjegg, lang mørk kappe med hvit krave.
```

### Albert Einstein

```
Bakgrunn: sandstein. Lite motiv: en liten klokke og en tynn, krum rutenettflate (rom og tid). Vilt, hvitt hår og bart slik det vises på fotografiet, enkel genser eller jakke.
```

### Philippa Foot

```
Bakgrunn: lys marmorhvit. Lite motiv: en liten vekt i balanse med to små hender på hver sin side (rettferdighet og barmhjertighet). Britisk filosof fra 1900-tallet: eldre kvinne, enkel, mørk kjole eller jakke.
```

### Arne Næss

```
Bakgrunn: mørk steingrå. Lite motiv: en liten snødekt fjelltopp og et tre, forbundet med en tynn linje. Norsk filosof og fjellklatrer: eldre mann, ullgenser og klatrelue om fotografiet viser det, ellers enkel genser.
```

### Sokrates

```
Bakgrunn: sandstein. Lite motiv: en liten klegg (en flue med vinger) og en liten gresk søyle. Antikk: skallet hode med bart og skjegg, bred nese, en enkel hvit tunika over én skulder. (Det finnes ikke noe ekte fotografi, så bruk et vedlagt skulpturbilde som forlegg om du har det, ellers tegn en klassisk Sokrates-skikkelse.)
```

### Platon

```
Bakgrunn: lys marmorhvit. Lite motiv: en liten kule, en kube og en pyramide (formene) og en bokrull. Antikk: skjegg og bølgete hår, hvit tunika med mørk kappe. (Ingen ekte fotografi: bruk et vedlagt skulpturbilde som forlegg om du har det.)
```

### Aristoteles

```
Bakgrunn: mørk steingrå. Lite motiv: fire små kuber på rad (de fire årsakene) og et lite eikenøtt som blir til et lite tre. Antikk: bølgete hår og skjegg, grå tunika med en kappe festet på skulderen. (Ingen ekte fotografi: bruk et vedlagt skulpturbilde som forlegg om du har det.)
```

---

# DEL 2: Bannerne

Bannerne ligger bak hver persons boks (med navn og kort oppsummering). De er brede og lave, så teksten kan leses over.

## Hovedprompt for banner (lim inn først, hver gang)

Legg ved ett eksisterende banner (for eksempel `Banner/Vite.jpeg`) som stilreferanse. **Ikke** legg ved personbildet.

```
Lag et bakgrunnsbilde til en studieapp, i nøyaktig samme visuelle stil som det vedlagte referansebanneret: flat vektorstil, tynne jevne linjer, ingen gradienter, ingen skygger, ingen glans, ingen 3D, ingen fotorealisme.

FORMAT
- 3:1 (2400 x 800 piksler). Skal tåle å beskjæres til både 2:1 og 4:1 uten at noe viktig forsvinner.
- Den venstre tredjedelen og midten er rolige og nesten tomme (der ikon, navn og tekst ligger). Motivene ligger i høyre halvdel og langs høyre kant, og blir gradvis tydeligere mot høyre.

FARGER (bare disse tre tonene)
- Bakgrunn: mørk, varm steingrå, omtrent RGB 38, 35, 31.
- Linjer: dempet sandstein, omtrent RGB 201, 191, 165.
- En svak aksent av marmorhvit, omtrent RGB 235, 229, 214, brukt sjelden.
- Alt har LAVT kontrast mot bakgrunnen, så bildet fungerer som en subtil tekstur bak hvit tekst. Ingen knall-farger.

REGLER
- Bare konturer og tynne linjer, litt prikker. Ingen utfylte flater.
- ABSOLUTT INGEN personer, ingen ansikter, ingen tekst, ingen bokstaver, ingen tall.
- Rolig, ryddig og lowkey. Maks fem eller seks små motiver, med god luft mellom.

MOTIVER FOR DENNE PERSONEN (tegnes som tomme konturer):
```

## Personprompter for banner

### Åsa Wikforss

```
Forstørrelsesglass, en åpen bok uten tekst, en enkel sjekkliste med tomme hakebokser (bare firkanter og streker), en liten lysstråle fra en lampe og noen kryssende tynne linjer som antyder kilder som peker mot hverandre.
```

### Sharon Street

```
En DNA-spiral, et lite evolusjonstre med grener og prikker, en vekt i balanse, noen fotspor på en sti og en liten krum linje som viser hvordan noe utvikler seg over tid.
```

### Imre Lakatos

```
Konsentriske ringer som viser en hard kjerne omgitt av et beskyttelsesbelte, en komet med hale, noen små piler som treffer beltet og preller av, og en tynn, stigende kurve som viser fremgang.
```

### Sally Haslanger

```
Sammenlåste byggeklosser og stillas, et nettverk av noder med tynne linjer mellom, en tegnet «form» som deles i to deler, og noen små figurer av enkle former (sirkel, firkant, trekant) som henger sammen.
```

### John Stuart Mill

```
En vekt med mange små stjerner på den ene skåla, en liten stige med sol øverst (høyere gleder), et vingeslag av en fjærpenn og en bokstabel, i viktoriansk stil med tynne dekorative kanter.
```

### John Locke

```
Et tre, et gjerde rundt en liten åker, en rullet pergamentrull med et segl (uten tekst), en fjærpenn, en vekt, en liten bro mellom to bygninger og noen tynne linjer som antyder en kontrakt.
```

### Richard Dawkins

```
En DNA-spiral, en rund kolbe med bobler (urtsuppen), små, like kopier av et molekyl på rad, en liten kropp-robot i omriss, og et par prikker som fører fra et gen til en kropp.
```

### Galileo Galilei

```
Et teleskop på stativ, en sirkel som viser solen med noen få mørke flekker i parallelle baner, en måne med kratere og noen stjerner forbundet med tynne linjer.
```

### Albert Einstein

```
En klokke, en krum rutenettflate (romtid), en liten planetbane rundt en sol, en lysstråle som bøyer seg, og et speil der lyset reflekteres.
```

### Philippa Foot

```
En vekt i balanse mellom to hender, en liten nøkkel (rettigheter) og et hjerte i omriss (barmhjertighet), en tynn sti som deler seg og en lys som brenner.
```

### Arne Næss

```
Snødekte fjelltopper, et tre med røtter som brer seg i et nett, en isøks og en tau-linje, en bekk og noen forbundne sirkler som viser et økosystem (relasjonell helhet).
```

### Sokrates

```
En klegg (flue med vinger), greske søyler fra torget, en tynn spørsmålslinje (en krum linje med en prikk under, uten å være en bokstav), en fakkel og en liten lykt som lyser i mørket.
```

### Platon

```
Geometriske former (kule, kube, pyramide) som svever over en stige opp mot et lys, en bokrull, en tynn sirkel og en trekant som antyder geometri, og søyler ved siden.
```

### Aristoteles

```
Fire like kuber (de fire årsakene) på rad, en statue med meisel, en eikenøtt som blir til et tre, en bokrull og en liten lyre.
```

---

## Etter generering

Gi meg ikonene og bannerne (i mappene over). Jeg komprimerer dem og legger dem inn. For selve delen trenger jeg i tillegg **de korte oppsummeringene**: skriv gjerne to eller tre setninger per person om hva de står for i exphil, eller si fra at jeg skal skrive dem ut fra notatene dine (episode-PDF-ene), så får du dem til gjennomlesing før de legges inn. Jeg lager også gjerne en egen del-knapp på Exphil-siden, med et navn du velger (forslag: «Personer»).

---

# NY VERSJON: ikoner uten foto og uten navn (for dem Gemini avviser)

Gemini avviser ofte å tegne om et fotografi av en virkelig, navngitt person. Da funker det bedre å **ikke legge ved noe fotografi og ikke skrive navnet**, men beskrive en **fiktiv tegneseriefigur** med alder, hår, klær og gjenstander. Du får en figur som passer til personen og som har samme tegnestil som resten, men som ikke er et portrett av en virkelig person. Bruk denne versjonen til Richard Dawkins, Galileo Galilei, Albert Einstein, Philippa Foot, Arne Næss, Sokrates, Platon og Aristoteles. Du kan også bruke den på de andre hvis noen av dem blir avvist.

Regler for denne versjonen:
- **Ikke legg ved fotografi** av personen. Legg bare ved to eller tre av de eksisterende filosof-ikonene som stilreferanse.
- **Ikke skriv personens navn** i prompten. Du vet selv hvem ikonet er til.
- Gi ikonet filnavnet som i tabellen øverst.

## Hovedprompt for ikon, uten foto (lim inn først, hver gang)

```
Lag ett enkelt, rundt ikon: en fiktiv, vennlig tegneseriefigur i en rund medalje, i nøyaktig samme stil som de vedlagte referanseikonene. Figuren er en oppdiktet karakter, ikke et portrett av noen bestemt, og beskrives helt av teksten under.

FORMAT
- Kvadratisk bilde, 1024 x 1024 piksler, hvit bakgrunn utenfor medaljen. Én stor, sentrert, rund medalje med en tykk, jevn, farget ytterkant (omtrent RGB 140, 130, 108, dempet stein). Hele figuren skal ligge godt innenfor sirkelen.
- Figuren er tegnet fra skuldrene og opp, vendt litt mot betrakteren, med et rolig og vennlig uttrykk.

STIL
- Flat vektorillustrasjon i tegneseriestil, tykke mørke konturer, rene former, ingen gradienter, ingen glans, ingen 3D, ingen fotorealisme. Samme tegnestil og linjetykkelse som referanseikonene.
- Bakgrunnen inni medaljen er én rolig steinfarge (mørk steingrå, sandstein eller lys marmorhvit) med ett lite, enkelt motiv ved siden av figuren, beskrevet under.
- ABSOLUTT INGEN TEKST: ingen navn, ingen bokstaver, ingen tall, ingen logo, ingen vannmerke.
- Ikonet skal kunne leses som et lite ikon på 56 piksler: stor figur, få detaljer, tydelig kontrast mellom figuren og bakgrunnen.

FIGUREN:
```

## Personprompter, uten foto

### Richard Dawkins (ikon)

```
En eldre britisk biolog: mager, smalt ansikt, tynt, kortklippet hvitt hår, glatt barbert, vennlige, skarpe øyne. Mørk jakke over en lys skjorte uten slips. Bakgrunn: lys marmorhvit. Lite motiv: en liten DNA-spiral og en rund kolbe med bobler i.
```

### Galileo Galilei (ikon)

```
En italiensk stjerneforsker fra renessansen (rundt 1600): bred panne, kraftig, gråsprengt skjegg og bart, langt, bølgete hår, lang mørk kappe med hvit, rund krave. Bakgrunn: mørk steingrå. Lite motiv: et lite teleskop og en liten sol med noen få mørke flekker.
```

### Albert Einstein (ikon)

```
En eldre fysiker fra 1900-tallet: vilt, hvitt, krøllete hår som står til alle kanter, stor, hvit bart, varme, litt trette øyne, enkel, litt rotete strikkegenser eller jakke uten slips. Bakgrunn: sandstein. Lite motiv: en liten klokke og en tynn, krum rutenettflate.
```

### Philippa Foot (ikon)

```
En eldre britisk filosof fra 1900-tallet (en kvinne): kort, grått hår lagt pent, milde, kloke øyne, små, runde briller, mørk kjole med en enkel, lys sjal eller kardigan. Bakgrunn: lys marmorhvit. Lite motiv: en liten vekt i balanse med en liten hånd på hver side.
```

### Arne Næss (ikon)

```
En eldre norsk filosof og fjellklatrer: markert, solbrent ansikt, tykt, hvitt hår, kraftige øyenbryn, varme øyne, tykk ullgenser med høy hals. Bakgrunn: mørk steingrå. Lite motiv: en liten, snødekt fjelltopp og et lite tre, forbundet med en tynn linje.
```

### Sokrates (ikon)

```
En gresk filosof fra antikken: skallet hode med noen krøller ved ørene, bred, flat nese, tykt, grått skjegg og bart, vennlig, litt skøyeraktig blikk, enkel hvit tunika festet over én skulder. Bakgrunn: sandstein. Lite motiv: en liten flue med vinger (en klegg) og en liten gresk søyle.
```

### Platon (ikon)

```
En gresk filosof fra antikken: høy panne, bølgete, mørkt hår, velstelt, mørkt skjegg, edelt og alvorlig blikk, hvit tunika med en mørk kappe over skulderen. Bakgrunn: lys marmorhvit. Lite motiv: en liten kule, en kube og en pyramide, og en liten bokrull.
```

### Aristoteles (ikon)

```
En gresk filosof fra antikken: kort, krøllete, mørkt hår, velstelt skjegg med litt grått, våkne, nysgjerrige øyne, grå tunika med en kappe festet med en spenne på skulderen. Bakgrunn: mørk steingrå. Lite motiv: fire små kuber på rad og en liten eikenøtt som blir til et lite tre.
```

## Hvis det fortsatt avvises

- Fjern ordet «filosof», «vitenskapsmann» og alle yrker, og beskriv bare utseendet og gjenstanden («en eldre mann med vilt, hvitt hår og stor bart»).
- Hvis det gjelder bannerne: de nevner ingen personer og skal ikke bli avvist. Skjer det likevel, fjern motivlista og lim inn bare to eller tre av motivene.
- Skriv til meg hvilke som ble avvist, og med hvilken tekst, så justerer jeg dem enkeltvis.

---

# VERSJON 3: engelsk, helt generiske figurer, og en reserve uten personer

Hvis Gemini fortsatt avviser, kan det være at beskrivelsene er så spesifikke at den leser dem som en bestemt, virkelig person (vilt hvitt hår og stor bart er for eksempel veldig gjenkjennelig). Her er derfor figurene gjort mer **generiske** (alder, rolig uttrykk, klær, én gjenstand), og promptene er på **engelsk**, som bildegeneratorer ofte tar bedre. Den enkleste måten å få det til å gå gjennom er å la **gjenstanden** vise hvem det er.

Legg ved bare filosof-ikonene som stilreferanse. Ingen foto, ingen navn.

## Hovedprompt for ikon, engelsk (lim inn først, hver gang)

```
Create one simple round icon: a friendly, fictional cartoon character inside a round medal, in exactly the same style as the attached reference icons. The character is an invented figure, not a portrait of anyone.

FORMAT
- Square image, 1024 x 1024 px, white background outside the medal. One large, centered, round medal with a thick, even border in muted stone (about RGB 140, 130, 108). The whole figure sits comfortably inside the circle.
- The character is drawn from the shoulders up, turned slightly toward the viewer, with a calm, kind expression.

STYLE
- Flat vector illustration in cartoon style, thick dark outlines, clean shapes, no gradients, no gloss, no 3D, not photorealistic. Same drawing style and line weight as the reference icons.
- The background inside the medal is one calm stone color (dark stone gray, sandstone, or light marble white) with one small, simple object beside the character, described below.
- ABSOLUTELY NO TEXT: no names, letters, numbers, logos or watermarks.
- It must read as a small icon at 56 px: large figure, few details, strong contrast.

THE CHARACTER AND THE OBJECT:
```

## Personprompter, engelsk og generisk

### Dawkins (ikon)

```
An elderly scientist with short, thin white hair, clean-shaven, a gentle smile, dark jacket over a light shirt. Background: light marble white. Object: a small DNA helix and a round flask with bubbles.
```

### Galilei (ikon)

```
A bearded scholar from around the year 1600, with a thoughtful look, long wavy hair, a dark gown with a white round collar. Background: dark stone gray. Object: a small telescope and a small sun with a few dark spots.
```

### Einstein (ikon)

```
A kindly elderly physicist with untidy gray hair and a bushy mustache, a warm, tired smile, a simple knitted cardigan. Background: sandstone. Object: a small clock and a thin curved grid surface.
```

### Foot (ikon)

```
An elderly woman scholar with short gray hair, small round glasses and a calm, wise expression, a dark dress with a light cardigan. Background: light marble white. Object: a small balance scale with a tiny hand on each side.
```

### Næss (ikon)

```
An elderly outdoorsman professor with thick white hair, strong eyebrows and weathered skin, a chunky wool sweater with a high collar. Background: dark stone gray. Object: a small snow-capped mountain peak and a small tree joined by a thin line.
```

### Sokrates (ikon)

```
An ancient Greek thinker, bald with a few curls at the ears, a broad snub nose, a thick gray beard, a mischievous kind look, a simple white tunic over one shoulder. Background: sandstone. Object: a small winged fly and a small Greek column.
```

### Platon (ikon)

```
An ancient Greek thinker with a high forehead, wavy dark hair, a neat dark beard, a noble, serious look, a white tunic with a dark cloak. Background: light marble white. Object: a small sphere, cube and pyramid, and a small scroll.
```

### Aristoteles (ikon)

```
An ancient Greek thinker with short curly dark hair, a neat beard with a little gray, curious bright eyes, a gray tunic with a cloak fastened by a brooch. Background: dark stone gray. Object: four small cubes in a row and a small acorn growing into a tiny tree.
```

## Reserve: ikon uten person (virker alltid)

Hvis en person fortsatt blir avvist, lager du et ikon som bare viser **gjenstandene**, i samme medalje. Det er tryggere, og ikonene hører fortsatt tydelig sammen. Bruk den engelske hovedprompten, men bytt ut avsnittet «The character is drawn…» med dette, og lim inn objektlinjen under.

```
Instead of a character, the medal shows only the objects below, large and centered, arranged as a simple, balanced still life on a calm stone-colored background. No people, no faces, no hands.
```

| Person | Objekter (lim inn som siste linje) |
|---|---|
| Dawkins | A large DNA helix with a round flask with bubbles beside it. |
| Galilei | A large telescope on a stand pointing at a small sun with a few dark spots. |
| Einstein | A large clock above a thin curved grid surface, with a small planet orbiting a sun. |
| Foot | A large balance scale with a small key on one side and a small heart outline on the other. |
| Næss | A snow-capped mountain peak with a tree in front of it and a thin web of lines connecting them. |
| Sokrates | A large winged fly beside a Greek column and a small torch. |
| Platon | A sphere, a cube and a pyramid floating above a ladder that leads to a light, with a scroll. |
| Aristoteles | Four equal cubes in a row, a small statue with a chisel, and an acorn growing into a tree. |

Skriv til meg hva Gemini svarer hvis noen av disse fortsatt blir avvist (kopier teksten), så retter jeg dem enkeltvis.

---

# VERSJON 4: ansiktsløse figurer (når Gemini nekter å tegne «offentlige personer»)

Meldingen «jeg kan ikke avbilde enkelte offentlige personer» betyr at selve forespørselen blir lest som en bestemt, kjent person. Da hjelper det ikke å formulere seg annerledes rundt det samme: den gjenkjenner kombinasjonen av ansikt, navn og kjennetegn. Det som går gjennom, er å **ikke tegne et ansikt i det hele tatt**. Her er ikonene en rolig, ansiktsløs byste (en glatt, hudfarget oval uten øyne, nese og munn) i samme medalje, og det som viser hvem det er, er **hår, klær og gjenstanden**. Alle 14 får da lik stil, og ingen av dem er et portrett av noen.

Ingen foto, ingen navn. Legg bare ved filosof-ikonene som stilreferanse.

## Hovedprompt (engelsk, lim inn først, hver gang)

```
Create one simple round icon: a calm, faceless cartoon bust inside a round medal, in exactly the same style as the attached reference icons. The figure has a smooth, plain skin-colored oval for a face with NO eyes, nose, mouth or other facial features, only the shape of the head, hair, ears and (if described) glasses, beard or mustache drawn as clean shapes. It is a symbolic figure, not a portrait of anyone.

FORMAT
- Square image, 1024 x 1024 px, white background outside the medal. One large, centered, round medal with a thick, even border in muted stone (about RGB 140, 130, 108). The figure is drawn from the shoulders up and sits comfortably inside the circle.

STYLE
- Flat vector illustration in cartoon style, thick dark outlines, clean shapes, no gradients, no gloss, no 3D, not photorealistic. Same line weight as the reference icons.
- The background inside the medal is one calm stone color (dark stone gray, sandstone or light marble white) with one small, simple object beside the figure, and the figure's hair and clothes as described below.
- ABSOLUTELY NO TEXT: no names, letters, numbers, logos or watermarks.
- It must read as a small icon at 56 px: large figure, few details, strong contrast.

THE FIGURE AND THE OBJECT:
```

## Tillegg per person (engelsk)

| Person | Lim inn etter hovedprompten |
|---|---|
| Åsa Wikforss | Shoulder-length light brown hair, dark sweater. Light marble background. Object: an open book and a small magnifying glass. |
| Sharon Street | Long dark hair, dark jacket. Sandstone background. Object: a small DNA helix and a balance scale. |
| Imre Lakatos | Short, receding hair, glasses, dark suit and tie. Dark stone background. Object: a small shield around a core, and a comet. |
| Sally Haslanger | Short gray hair, simple jacket. Light marble background. Object: three interlocking building blocks joined by thin lines. |
| John Stuart Mill | Short dark hair, full beard, black coat with a white scarf. Sandstone background. Object: a balance scale with many small stars on one side. |
| John Locke | A long curled wig, dark coat with a white collar. Dark stone background. Object: a scroll and a quill. |
| Richard Dawkins | Thin short white hair, dark jacket over a light shirt. Light marble background. Object: a DNA helix and a round flask with bubbles. |
| Galileo Galilei | Long wavy hair, full beard, dark gown with a white round collar. Dark stone background. Object: a small telescope and a sun with a few dark spots. |
| Albert Einstein | Wild, untidy white hair standing out in all directions, a large mustache, a knitted sweater. Sandstone background. Object: a small clock and a curved grid surface. |
| Philippa Foot | Short gray hair, small round glasses, a cardigan. Light marble background. Object: a balance scale with a small hand on each side. |
| Arne Næss | Thick white swept-back hair, a chunky wool sweater with a high collar. Dark stone background. Object: a snow-capped mountain peak and a small tree. |
| Sokrates | Bald head with side tufts of gray hair, a big gray beard, a white tunic. Sandstone background. Object: a winged fly and a small Greek column. |
| Platon | Wavy dark hair, a neat dark beard, a white tunic with a dark cloak. Light marble background. Object: a sphere, cube and pyramid, and a scroll. |
| Aristoteles | Short curly dark hair, a neat beard, a gray tunic with a cloak fastened by a brooch. Dark stone background. Object: four small cubes in a row and an acorn growing into a tree. |

Det er også lov å bytte de ansiktsløse bystene mot **bare gjenstandene** (se «Reserve: ikon uten person» i versjon 3). Velg én stil og bruk den på alle fjorten, så de hører sammen.

## Hvis du heller vil ha ansikter

Gemini er strengest på kjente, levende og nylig levende personer. Hvis du vil ha tegnede ansikter på alle, kan du lage dem i et annet bildeverktøy (for eksempel ChatGPT, Adobe Firefly eller Midjourney) med den engelske hovedprompten fra versjon 3 og beskrivelsene over. De har andre regler, og stilisert, oppdiktet tegneserie er ofte tillatt der. Hold stilreferansen lik på alle.
