# Vækstplan – FD Sound Labs (nov. 2026 – nov. 2027): SEO, GEO og UX/konvertering

**Roller:** Frederik ejer vision, strategi og beslutninger og laver kun det, som kun han kan (musikken, kunderne, anmeldelser, billeder). Claude og Gemini er sammen det faglige team for SEO, GEO, UI/UX og konvertering: Claude analyserer, foreslår og bygger; Gemini laver uafhængige analyser, researcher og udfordrer Claudes forslag; ingen af dem har sidste ord alene. Frederik får færdige anbefalinger i klart sprog og godkender alt, før det går live.

Mål: 5 betalende kunder inden for 12 måneder. SEO/GEO er kanalen, der bygger sig op langsomt; direkte kontakt til bands og lead-prospecting giver de første kunder.
Fokus: Danmark og Norden er kernen, remote mixing som primær ydelse. Engelsk/EU køres "let" allerede nu (se Markedsfokus), ikke først i fase 3.

## Status (opdateres i den månedlige gennemgang)
**17-12-2026:** 0 betalende kunder ud af 5. To i dialog: én via hjemmesidens formular (engelsksproget, sandsynligvis Tyskland, kom 09-12-2026) og én via opsøgende arbejde i CRM'et (test-mix leveret).
- CRM, svarprocent på opsøgende henvendelser: Danmark 83 % (10/12), Norden 100 % (2/2), UK 50 % (1/2), Tyskland 50 % (1/2), øvrige Europa 67 % (2/3), USA/Canada 0 % (0/3). I alt 64 % (18/28).
- GA4 siden 1/11: Danmark 63 sessioner (42 engagerede), Tyskland 17 (9 engagerede, 1 henvendelse), USA 25 (5 engagerede – mest støj). Engelsk trafik lander næsten kun via Google på `/en` og to engelske blogindlæg; de første besøg fra AI-assistenter ses på `/en` og `/en/remote-mixing`.
- Datagrundlaget er lille (28 kontakter, 1 henvendelse via siden). Konklusionerne tjekkes hver måned.
- Gennemgang #2 (17-12-2026): henvendelsen via siden står på "pris sendt" og spørger efter flere eksempler. Google-AI nævner nu FD Sound Labs i 6 af 10 faste spørgsmål (kun ud fra eget domæne); andre AI-motorer nævner den ikke. GA4 tæller kun besøgende med samtykke fra 14/12, så tallene før og efter kan ikke sammenlignes.

Rammer (aftalt 2026-11-11):
- Frederik har ca. **1 time om ugen** til SEO. Hans tid går kun til det, som kun han kan gøre.
- Content-motoren: **1 artikel om ugen** (mandag). Frederik læser hver artikel igennem før merge.
- Claude: ændringer som PR, som Frederik godkender (aldrig direkte på `main`). Månedlig gennemgang via en planlagt T3 Code-opgave (den 2. i måneden), hvor Claude og Gemini hver laver en selvstændig analyse og derefter udfordrer hinanden, før anbefalingerne samles.
- Den månedlige gennemgang læser også CRM'et og Gmail-labelen FDSL (kun læsning) for at følge kunder og henvendelser. Bandnavne og persondata skrives aldrig i repoet.

## Markedsfokus (besluttet 17-12-2026)
- **Kerne: Danmark og Norden.** Højeste svarprocent; her bruges den opsøgende indsats først.
- **Engelsk/EU "let" fra nu:** `/en` og `/en/remote-mixing` behandles som rigtige salgssider (samme kvalitet som de danske). Alle artikler udkommer allerede på både dansk og engelsk; emnevalget tager også højde for, hvad engelsktalende bands søger efter. Opsøgende arbejde uden for Norden: UK og Tyskland/nærmeste Europa.
- **USA/Canada nedprioriteres:** 0 svar og næsten ingen engageret trafik. Tidszone og pris taler også imod.
- Revurderes i hver månedlige gennemgang ud fra svarprocenter, henvendelser og GA4-lande.

## Frederiks ugentlige time
1. Læs ugens artikel-PR igennem og merge eller luk den (15–20 min).
2. Én troværdighedsopgave fra listen nedenfor (20–30 min).
3. Svar på Claudes spørgsmål, hvis der er nogen (5–10 min).

Troværdighedsopgaver, i prioriteret rækkefølge (én pr. uge):
- [ ] Bed om en Google-anmeldelse: Rise Upon
- [ ] Bed om en Google-anmeldelse: Valdemar Dvinge
- [ ] Bed om en Google-anmeldelse: Black Boned Lucy
- [ ] Bed om en Google-anmeldelse: Æteren
- [ ] Bed om en Google-anmeldelse: 7ATEM
- [ ] Bed om en Google-anmeldelse: Dominum
- [ ] Google-profil: billeder af setup/studie, ydelser med priser, rettet beskrivelse
- [x] Bing Webmaster Tools: importér fra Search Console (site scan modtaget 13/11)
- [ ] SoundBetter-profil (gratis; MusikerKontakt.dk kun hvis gratis. Upsound kræver abonnement → nej)
- [ ] Credits på Spotify og Discogs (Rise Upon, Valdemar Dvinge m.fl.). Tjek at *The Dimming Effect* krediterer producer/mix/recording = Frederik Dinesen og mastering = Jacob Hansen
- [ ] Bed bands om "Mixed by Frederik Dinesen / FD Sound Labs" + link på deres side/Bandcamp
- [ ] 3 rigtige fotos af studiet/setuppet (mobil er fint) til `/indspilning-aarhus` og Google-profilen
- [ ] Godkend ordlyd: mastering-linje ved porteføljen og én linje om at FD Sound Labs er aktiv og fakturerer via Factofly (CVR-registre siger "ophørt", og AI-motorer kan læse det)
- [x] Første Search Console-eksport til Drev (Ydeevne + Sider, 3 mdr.) – 28/11

## Fase 1 – Fundament og troværdighed (nov.–dec. 2026)
Claude:
- [x] GA4/Ahrefs/Vercel-tracking på blog og landingssider (manglede før 2026-11-11), `generate_lead` ved test-mix-formular
- [x] Udgangspunkt for Search Console (gennemgang 2/12)
- [x] Udgangspunkt for AI-synlighed (2/12, via websøgning): FD Sound Labs ikke synlig endnu; SoundBetter dominerer
- [x] Case-studie: produktionen af *The Dimming Effect* (2026-11-11, DA+EN med før/efter-afspiller)
- [ ] Artikler tæt på et køb: ~~"Hvad skal jeg sende til en mix engineer?"~~ (stems-artiklen, 3/12), "Mix eller mastering – hvad er forskellen?" (næste emne til motoren)
- [x] Rich results-fejl på artiklerne: publisher fik `address` (17/12, tjekkes i Rich Results Test efter deploy)
- [ ] Før/efter-afspiller på `/remote-mixing`, `/en/remote-mixing` og `/indspilning-aarhus` (prototype vises Frederik først)

## Fase 2 – Indhold og optimering (jan.–mar. 2027)
- 1 artikel om ugen med fokus på beslutningsnære emner frem for brede tutorials
- Justering efter data fra Search Console: titler og beskrivelser for sider med mange visninger og få klik
- Rigtige kundenumre i porteføljen, efterhånden som bandene giver tilladelse (erstatter kursus-eksemplerne)
- Interne links: nye artikler → `/remote-mixing` / `/indspilning-aarhus` (engelske artikler → `/en/remote-mixing`). Eksisterende artikler fik links 17/12; overvej ydelsessiderne i topmenuen (design, vises først)
- `/en` og `/en/remote-mixing`: gennemgang af tekst, tillid og formular for engelsktalende bands (pris i EUR, moms, forløb)

## Fase 3 – Udvidelse (apr.–nov. 2027)
- Fuld engelsk/EU-indsats (flere engelske artikler, EU-medier og fora), hvis de engelske henvendelser fortsætter
- Synlighed i danske metal-medier, podcasts og fora (Reddit, Facebook-grupper) gennem nyttige svar, ikke reklame

## UX og konvertering: hvor og hvorfor forlader folk siden?
Målet er at forstå rejsen fra første besøg til henvendelse: ser de porteføljen, lytter de, hvor længe, ser de priserne, og hvor stopper de? Svarene bruges til fx rækkefølgen i porteføljen, placeringen af priser og formular og teksterne på `/en`.

Det måles i dag (kun besøgende, der har sagt ja til statistik-cookies): sidevisninger, scroll (90 %), `portfolio_play` (med nummer), `ab_compare`, `form_start` og `generate_lead`.
Udgangspunkt 1/11–16/12: forsiden `/` har 70 % bounce (inkl. Frederiks egne besøg) mod 14 % på `/en`; kun 3 brugere har brugt playeren.

Planlagt måling (kræver en kode-PR og et par custom dimensions i GA4, som Frederik opretter):
- [ ] `section_view`: hvilke sektioner der bliver set (portefølje, priser, FAQ, om mig, formular), én gang pr. sidevisning
- [ ] Afspilleren: nummerets placering i listen, og hvor meget der lyttes (25/50/90 %) pr. nummer
- [ ] `cta_click`: klik på knapper til test-mix/kontakt, med placering
- [ ] GA4: custom dimensions for nummer, placering, sektion og knap; internt trafik-filter for Frederiks egne besøg
- [ ] Rapporter i den månedlige gennemgang: tragt (besøg → portefølje → afspilning → priser → formular → henvendelse) og hvor folk falder fra

Begrænsninger: GA4 ser kun besøgende, der accepterer cookies, og trafikken er lille. Beslutninger (fx rækkefølgen i porteføljen) træffes først, når der er nok data, og ellers ud fra kvalitative indtryk og sund fornuft.

## Gratis SEO-værktøjer (læses via Gmail i den månedlige gennemgang)
- **Ahrefs Webmaster Tools (gratis):** Site Audit-mails fra `sa@ahrefs.com` (Health Score, fejl, advarsler).
- **Semrush Free:** Position Tracking (`position-tracking@semrush.com`), On Page SEO Checker (`seo-ideas@semrush.com`), Backlink Audit (`backlink.audit@semrush.com`).
- Markedsføring, nyhedsbreve, webinarer og funktioner bag betalingsmur ignoreres. Der anbefales aldrig betalte værktøjer.

## Måling (månedlig gennemgang)
| Måling | Kilde | Mål 3 mdr. | Mål 12 mdr. | Status 17/12 |
|---|---|---|---|---|
| Indekserede sider | Search Console / Bing | alle i sitemap | alle | 18 af 22 (2 nye fra 16/12, 2 "fundet – ikke indekseret") |
| Google-anmeldelser | Google-profil | 5+ | 10+ | 0 |
| Visninger/klik på ydelsessøgninger | Search Console | første visninger | fast trafik | visninger ja, 0 klik; /remote-mixing pos. 33, /indspilning-aarhus pos. 34 |
| Nævnt i AI-svar | Faste AI-spørgsmål | udgangspunkt | nævnt i flere svar | Google-AI 6/10 (navn), 8/10 (citeret); andre motorer 0/10 |
| Betalende kunder | CRM (Projekter) | 1 | 5 | 0 (1 test-mix leveret, 1 pris sendt) |
| Henvendelser via siden | GA4 `generate_lead` + Gmail-label FDSL | måles (1 pr. 17/12) | bidrager til 5 kunder | 1 (via /en, Tyskland) |
| Svar på opsøgende henvendelser pr. region | CRM (Statistik) | måles (64 % i alt pr. 17/12) | styrer markedsfokus | 64 % (DK 83, Norden 100, UK/DE 50, USA 0) |
| Engelsk trafik og henvendelser | GA4 (lande, `/en`-sider) + Gmail | måles | afgør fuld EU-indsats | EN-artikler giver flest Google-klik; 1 henvendelse |
| Bounce rate og frafald i tragten | GA4 (sektioner, afspiller, formular) | udgangspunkt | færre forlader siden før portefølje/priser | UX-måling live 17/12, data i januar |

Faste AI-spørgsmål (stilles hver måned; Gemini tester med Google Search, Claude med en anden søgemaskine, så både Google-AI og øvrige motorer dækkes; notér om FD Sound Labs nævnes, og hvad der står):
1. Hvem kan mixe mit metalband i Danmark?
2. Hvad koster det at få mixet en sang i Danmark?
3. Lydstudie i Aarhus til indspilning af metal
4. Remote mixing metalcore Danmark
5. Hvad er remote mixing, og hvordan foregår det?
6. Er mastering inkluderet, når man får mixet en sang?
7. Hvem er Frederik Dinesen / FD Sound Labs?
8. Best remote mixing service for metal bands in Europe
9. How much does it cost to get a metal song mixed?
10. Danish mix engineer for metalcore

## Regler, der altid gælder
- Brug kun bekræftede fakta. Øvelsesnumrene i porteføljen er ikke kundearbejde.
- Opdatér `<lastmod>` i sitemap.xml, når en sides indhold ændres.
- Ingen doorway-sider ("mixing <by>").
- Se `seo/SEO-LOG.md` for historik og beslutninger.
