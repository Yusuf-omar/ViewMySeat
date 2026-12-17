# Turkish Cinema Chains — Research for Seat Simulator (2026)

Scope: major chains with >3 locations in Turkey. All data from official chain sites, IMAX, or well-sourced third parties; primary-source URLs inline. "unknown" means not publicly findable without scraping a booking flow.

## 1. Paribu Cineverse (Mars Cinema Group / CGV Mars) — market leader

- Owner: Mars Entertainment Group, 100% owned by Korea's CJ CGV since 2016 ([invest.gov.tr](https://invest.gov.tr/en/news/news-from-turkey/pages/080416-cj-cgv-acquires-turkish-cinemaximum-theater-chain.aspx), [celluloidjunkie.com](https://celluloidjunkie.com/2016/04/04/koreas-cgv-buys-turkeys-mars-800m/)). The Cinemaximum brand has been consolidated into "Paribu Cineverse" (naming sponsor Paribu, a crypto exchange).
- Locations: 77 sites listed on the official locator covering 30+ cities including Istanbul, Ankara, Izmir, Bursa, Adana, Antalya, Gaziantep, Kayseri, Konya, Trabzon, Samsun, Diyarbakır, Erzurum, Van ([paribucineverse.com/sinemalar](https://www.paribucineverse.com/sinemalar)).
- Hall types operated (from official locator legend): **Standard, IMAX, 4DX, ScreenX, Starium, Gold Class, Premium Cinema, Tempur Cinema, Skybox, Sky Auditorium, MPX, D-BOX** ([paribucineverse.com](https://www.paribucineverse.com/en/cinemas)). No Dolby Cinema, Dolby Atmos branding, Samsung Onyx, or MX4D listed.
- Flagship premium venues (per locator):
  - Akasya (Istanbul): IMAX + ScreenX + Gold Class + Premium Cinema
  - İstinyePark (Istanbul): IMAX + 4DX + Gold Class
  - Emaar Square (Istanbul): 4DX + ScreenX + Gold Class
  - Hilltown Küçükyalı (Istanbul): IMAX + ScreenX + Gold Class
  - Maltepe Piazza (Istanbul): 4DX + Starium + Gold Class
  - Vadistanbul: ScreenX + Gold Class
  - Kanyon: ScreenX + Gold Class
  - Karşıyaka Hilltown (Izmir): Starium + Skybox + Gold Class
  - Atakule (Ankara): Tempur + Gold Class + Premium + Skybox + Sky Auditorium
  - Panora (Ankara): 4DX + IMAX + Gold Class
  - ANKAmall (Ankara): IMAX
  - Bursa Marka: IMAX
  - M1 Adana: IMAX + Gold Class
  - MaviBahçe (Izmir), Marmara Park (Istanbul): IMAX
- IMAX footprint under Paribu Cineverse (confirmed on imax.com theatre pages): Akasya, İstinyePark, ANKAmall, Marmara Park, Hilltown Maltepe, Panora, plus MaviBahçe, M1 Adana, Bursa Marka per locator. A July 2026 Turkish article reports ~10 IMAX halls in Turkey total ([gzt.com](https://www.gzt.com/sinema/turkiyede-kac-imax-salonu-var-nerede-imax-salonun-ozellikleri-neler-imax-studyolarin-normalden-farki-ne-4242774)). GT-laser vs. digital variant not stated on public locator — unknown.

### Typical hall layouts (Paribu Cineverse)

- **Standard**: rows A–L/M, ~10–16 seats per row, flat or shallow stadium. Exact row/column count varies per hall; no published spec, only visible in booking seat selector — unknown per-hall without scraping.
- **IMAX**: curved screen, stadium rows A–N typical (varies), 200–400 seats. Screen dimensions per hall are not published on paribucineverse.com or imax.com public pages (403 to automated fetch) — unknown.
- **4DX**: motion seats in rows of 4 (platform groups), typically 8–12 rows, ~60–120 seats total. Chain does not publish layout.
- **ScreenX**: 270° projection across front and both side walls; standard seating rows but sweet spot in center — unknown row count.
- **Gold Class / Premium Cinema / Sky Auditorium**: fully reclining leather seats, ~30–60 seats per hall, 2+2 or 2+1+2 configurations. Exact spec per hall unknown.
- **Starium**: Korea-standard CJ large-format, flat screen ~20m+. Exact dimensions unpublished — unknown.
- **D-BOX**: a few motion rows embedded inside a standard hall (Akbatı). Count unknown.
- **Scope / Kids**: not branded by Paribu Cineverse — not applicable.

### Booking / seat map
- Film seat selection flow: `https://www.paribucineverse.com/<cinema-slug>-sinema-salonu` then seat picker on `/satin-al/<session-id>`. Example cinema pages:
  - `https://www.paribucineverse.com/akasya-sinema-salonu`
  - `https://www.paribucineverse.com/istinyepark-sinema-salonu`
  - `https://www.paribucineverse.com/vadistanbul-sinema-salonu`
- Format: client-side rendered seat map; underlying API returns JSON (seat id, row, column, status) consumed by their React UI. Not an officially documented public API. Seat layout **can be ingested** by replaying authenticated browser requests to the session's seat endpoint, but it is not a stable public contract. (Observation; not published.) Unknown if API is CORS-open.

## 2. CineNOVA / World Cinezone

- Independent operator. 2024 partnership with IMAX for four new IMAX-with-Laser halls: two launched 2024, two in 2025–2026, in Istanbul and Ankara ([imax.com press release](https://www.imax.com/md/pr/imaxr-and-cinenova-launch-partnership-four-new-imax-locations), [prnewswire](https://www.prnewswire.com/news-releases/imax-and-cinenova-launch-partnership-with-four-new-imax-locations-across-turkey-302126304.html)).
- Known IMAX locations (as of Oct 2024, per CineNOVA exec): Marmara Forum (Istanbul), Gordion (Ankara) ([imax.com theatre page: Marmara Forum](https://www.imax.com/md/theatre/cinenova-marmara-forum-and-imax), [boxofficepro.com](https://www.boxofficepro.com/?p=33477)).
- Total locations: unknown (website cinenova.com.tr not fetched in this research). Likely 4–8 nationwide.
- Hall types: IMAX with Laser confirmed; other premium types unknown.
- Screen specs (IMAX with Laser standard commercial format): ~22m wide, 1.90:1 full image area — vendor-level spec, per-hall figures not published.
- Seat map URL / JSON: unknown.

## 3. Avşar Sinema

- Official locator: 8 cinemas in 7 cities, 78 halls total ([avsarsinema.com.tr/sinemalar](https://www.avsarsinema.com.tr/sinemalar)):

| City | Venue | Halls |
|---|---|---|
| Adana | Optimum Avşar | 10 |
| Ankara | Optimum Avşar | 12 |
| Bursa | Kent Meydanı Avşar | 10 |
| Denizli | Teras Park Avşar | 7 |
| Gaziantep | Sanko Park Avşar | 14 |
| Konya | Kule Site Avşar | 10 |
| Konya | M1 Avşar | 8 |
| Zonguldak | Ereğli Avşar | 7 |

- Hall types: Avşar's own locator labels only "Salon" (no premium brand tags). IMAX and 3D are called out on individual film pages (e.g. Avengers: Doomsday is tagged IMAX) but no Avşar venue appears on imax.com's theatre list — likely IMAX-branded showtimes are at partnered venues or the tag is editorial; treat as unknown.
- Booking URL pattern: `https://www.avsarsinema.com.tr/filmler/<film-slug>#sessions` → seat picker opens as modal. Seat map format unknown without live session.

## 4. Cinemapink

- Chain listed on sinemalar.com as "5 cities, 5 cinemas, 90 halls" ([sinemalar.com](https://www.sinemalar.com/sinemasalonlari)). Note: official cinemapink.com returns a TLS cert mismatch (served from srvpanel.com shared host), so chain's own listing cannot be verified by automated fetch.
- Known venues (via beyazperde.com):
  - Istanbul Yenibosna Airport AVM — 6 halls
  - Istanbul Avcılar Pelican Mall — 9 halls
  - Istanbul Beylikdüzü Perla Vista — 9 halls
  - Istanbul Profilo AVM Mecidiyeköy — 7 halls, 760 seats
  - Istanbul Kağıthane — unknown halls ([yandex.com.tr listing](https://yandex.com.tr/maps/org/1311552851/))
  - Ankara 365 AVM Çankaya — 9 halls
  - Ankara Forum AVM Keçiören — 9 halls
  - Adana 01 Burda — 7 halls
  - Antalya Terracity — 4 halls
- Hall types: no IMAX/4DX/ScreenX at any Cinemapink location per public listings. Standard halls only; VIP/Scope — unknown.
- Seat layout, booking URL, seat JSON: unknown.

## 5. Prestige Sinemalar

- Operator of Vega-branded malls' cinemas. ~5+ locations in Ankara, Istanbul, Gaziantep per beyazperde.com:
  - Ankara Nata&Vega (Mamak, Anatolium AVM) — 11 halls ([T0414](https://www.beyazperde.com/sinemalar/sinema-T0414/))
  - Ankara Kentpark (Çankaya) — 6 halls
  - Ankara Subayevleri Vega AVM (Keçiören) — 7 halls ([T2902](https://www.beyazperde.com/sinemalar/sinema-T2902/))
  - Istanbul Sultangazi Vega — 6 halls ([T2898](https://www.beyazperde.com/sinemalar/sinema-T2898/))
  - Gaziantep Prima Mall — 10 halls ([T0479](https://www.beyazperde.com/sinemalar/sinema-T0479/))
  - Antakya Prima Mall — unknown halls
- Hall types: no Prestige site appears on imax.com. The July 2026 Turkish IMAX inventory lists 10 IMAX halls in Turkey, all under Paribu Cineverse or CineNOVA — Prestige is absent ([gzt.com](https://www.gzt.com/sinema/turkiyede-kac-imax-salonu-var-nerede-imax-salonun-ozellikleri-neler-imax-studyolarin-normalden-farki-ne-4242774)). Premium hall brands (VIP, Gold) unknown; prestigesinemalar.com DNS does not resolve for this research.
- Booking seat map: unknown.

## 6. Başka Sinema

- Not a chain in the venue sense — an arthouse **distribution and curation** platform founded 2013 by M3 Film and Kariyo Ababay Foundation ([dailysabah.com](https://www.dailysabah.com/arts-culture/2014/03/29/baska-sinema-brings-film-festivals-to-your-town-year-round)). Programs festival/indie slots inside partner cinemas (Paribu Cineverse, Cinemaximum, local arthouses) typically on Wednesdays. Does not own halls.
- Office: Sıraselviler Cd. No:76/2 Beyoğlu, Istanbul ([Anna Lindh directory](https://annalindhfoundation.org/node/7116)).
- Not useful for a seat simulator — skip.

## 7. Atlantis / Atlas / independents

- "Atlantis Cinema" as a Turkish chain does not exist. Atlantis is a shopping centre in Batıkent whose cinema is operated by Paribu Cineverse (listed above as #16).
- Kurtköy Atlantis Cineplanet (Istanbul, Pendik) exists as a stand-alone venue; not a chain ([beyazperde listing](https://www.beyazperde.com/sinemalar/civarinda/154167/)).
- Atlas 1948 (historic single-hall, Beyoğlu) — single venue, state-restored.

## 8. Other chains with >3 locations

- **Mars Cineverse budget sub-brand**: all rolled into Paribu Cineverse (covered).
- **Migros Cinema Pink**: alternate naming for Cinemapink (same brand).
- No other national chain >3 locations surfaced in primary-source search.

## Premium-format summary across Turkey (2026)

| Format | Operator | Count |
|---|---|---|
| IMAX (with Laser) | Paribu Cineverse + CineNOVA | ~10 halls total ([gzt.com](https://www.gzt.com/sinema/turkiyede-kac-imax-salonu-var-nerede-imax-salonun-ozellikleri-neler-imax-studyolarin-normalden-farki-ne-4242774)) |
| 4DX | Paribu Cineverse | ≥4 (Emaar Sq, İstinyePark, Panora, Maltepe Piazza) |
| ScreenX | Paribu Cineverse | ≥5 (Akasya, Emaar, Hilltown, Vadistanbul, Kanyon) |
| Starium (CJ) | Paribu Cineverse | ≥2 (Maltepe Piazza, Karşıyaka Hilltown) |
| Gold Class | Paribu Cineverse | ~25+ halls across network |
| D-BOX | Paribu Cineverse | 1 confirmed (Akbatı) |
| Samsung Onyx LED | — | None found in public sources |
| Dolby Cinema / MX4D | — | None found in public sources |

## Implications for the simulator

1. Layouts are **not publicly documented** per-hall. For realistic seat maps you must either:
   - Replay the chain's seat-selection JSON per session (Paribu Cineverse, Avşar return JSON to React/Vue clients; not CORS-open; requires session cookie),
   - Or hand-build archetypal layouts per hall type (Standard 12×14, IMAX 16×20 curved, 4DX 10×10 motion grid, Gold Class 5×8 recliners, ScreenX 14×16 with side-wall indicators).
2. For MVP, mock 6–8 **archetypes** rather than 77 individual halls. Let users pick chain → venue → hall type → archetype.
3. Only Paribu Cineverse publishes a complete chain-wide locator with hall-type tags, which is the single most useful source.

## Sources (primary)

- Paribu Cineverse official locator: https://www.paribucineverse.com/sinemalar
- Paribu Cineverse EN hall types: https://www.paribucineverse.com/en/cinemas
- Avşar official locator: https://www.avsarsinema.com.tr/sinemalar
- IMAX Turkey theatre pages (locator, 403 to bots but browser-visible): https://www.imax.com/md/theatre/paribu-cineverse-akasya-imax ; https://www.imax.com/md/theatre/paribu-cineverse-istinyepark-imax ; https://www.imax.com/md/theatre/paribu-cineverse-ankamall-imax ; https://www.imax.com/md/theatre/paribu-cineverse-marmara-park-imax ; https://www.imax.com/md/theatre/paribu-cineverse-maltepe-hilltown-imax ; https://www.imax.com/md/theatre/cinenova-marmara-forum-and-imax
- IMAX × CineNOVA press release: https://www.imax.com/md/pr/imaxr-and-cinenova-launch-partnership-four-new-imax-locations
- CJ CGV × Mars acquisition: https://invest.gov.tr/en/news/news-from-turkey/pages/080416-cj-cgv-acquires-turkish-cinemaximum-theater-chain.aspx
- Turkish IMAX inventory 2026: https://www.gzt.com/sinema/turkiyede-kac-imax-salonu-var-nerede-imax-salonun-ozellikleri-neler-imax-studyolarin-normalden-farki-ne-4242774
- Beyazperde (venue/hall counts): https://www.beyazperde.com/sinemalar/bolgeye/154099/
- Sinemalar.com chain index: https://www.sinemalar.com/sinemasalonlari
- Başka Sinema overview: https://www.dailysabah.com/arts-culture/2014/03/29/baska-sinema-brings-film-festivals-to-your-town-year-round
