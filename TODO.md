# TODO – Fröb Partner

Idéer och nästa steg för [frobpartner.se](https://frobpartner.se).

## Tracking & Synlighet

- [ ] Lägg in cookie-fri besöks- och klick-tracking (t.ex. Umami Cloud, alternativt Plausible eller PostHog EU) — utan cookie-banner
- [ ] Spåra konverteringsklick på telefonnummer (`tel:`) per placering (hero, botten-CTA, `/utrustning`) samt framtida SMS/formulär-klick
- [ ] Verifiera `frobpartner.se` i Google Search Console och skicka in `https://frobpartner.se/sitemap.xml`
- [ ] Koppla / uppdatera Google Företagsprofil (Google Business Profile) med länk till hemsidan

## Konvertering & Bokning

- [ ] Lägg till låg-tröskel-kontakt utöver samtal: SMS-knapp (`sms:+46706296294?body=...`) per maskin och/eller enkelt förfrågningsformulär (t.ex. Web3Forms/Formspree) för kvälls- och helgbesökare
- [ ] Lägg in riktpriser ("Från X kr/dygn" / helgpris) och tydliggör privat vs företag (inkl./exkl. moms)
- [ ] Visa en kompakt förhandsvisning av utrustningen med bilder direkt på startsidan (`/`) så besökare ser utbudet direkt utan extra klick

## Praktisk info & Lokal SEO

- [ ] Lägg till ett "Så funkar det"-block + kort FAQ (upphämtningsplats, ev. utkörning, körkortskrav för grävmaskin på släp, bränsle/försäkring, Swish/faktura)
- [ ] Förtydliga lokala orter i Norrbotten (t.ex. var upphämtning sker och vilka områden ni täcker) för bättre lokala Google-träffar
- [ ] Lägg till Open Graph-metadata och delningsbild (OG-image) så länkar ser proffsiga ut i SMS, Facebook och Messenger
- [ ] Lägg till strukturerad data (JSON-LD `LocalBusiness`) för bättre lokal synlighet i Google

## Snabbputs & Småfixar

- [ ] Fixa stavfel i hero på `app/page.tsx`: `"Norbottenområdet"` -> `"Norrbotten"`
- [ ] Fixa stavfel och saknade punkter på `app/utrustning/page.tsx`: `"dubbla platformar"` -> `"dubbla plattformar"`
- [ ] Byt `<a href="/utrustning">` på `app/page.tsx` till Next.js `<Link>`
- [ ] Lägg till en kompakt ring-knapp/ikon i `app/components/Header.tsx` så telefonnumret alltid är ett klick bort på mobilen
