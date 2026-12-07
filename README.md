# Aamrai Indian Kitchen & Bar — website

Preview: `python -m http.server 5178 --directory site` → http://localhost:5178
Files: `site/index.html`, `site/styles.css`, `site/data.js` (menu, hours, the 6 signature dishes), `site/app.js` (nav, menu index + dish dialog, live hours, reveals, scroll-scaled photo frames), `site/img/`. Design follows Qissa (qissa.co.uk, Awwwards nominee Sep 2026, an Indian restaurant): navy + flat gold, Cormorant Garamond + Manrope, starfield, rolling signature-plate carousel, course tiles, dish cards with 3D tilt. Layout and type only; no Qissa assets, and their gold gradients are replaced by flat gold. ALL PHOTOS ARE PLACEHOLDERS until the owner sends the edited shoot: `img/g/` (Aamrai phone photos, graded) and `img/3d/` (Pexels stock cut-outs, IDs: butter-masala 37295815, biryani 36885754, samosa 9027521, tikka-masala 10615283). Earlier versions: `_versions/v2-story/`, `_versions/v3-webgl/`, `_versions/v4-gymkhana/`. Quote: `Quotation-Aamrai.html`.

## Verified facts (checked 15 Nov 2026)

| Fact | Value | Source |
|---|---|---|
| Name | Aamrai Indian Kitchen & Bar | Google Maps, Instagram, sign |
| Address | 1938 US-45 BYP (Hwy 45 Bypass), Jackson, TN 38305 | Google Maps, own site |
| Phones | (731) 343-2600 (main), (731) 343-2694 | Google Maps; both on Instagram posters |
| Email | info@aamraijackson.com | own site |
| Hours | Sun 11am–3pm & 5–9pm · Mon–Thu 11:30am–9pm · Fri–Sat 11:30am–9:30pm | Google Maps (matches Uber Eats) |
| Rating | 4.7★, 180 Google reviews | Google Maps |
| Chef-owner | Akshay Waghchoure (India hotel mgmt → Green Bay → NYC Michelin-starred kitchen) | WBBJ 7, 24 Jun 2026 |
| Opened | 10 May 2026 (Mother's Day) | WBBJ 7, opening banners |
| Tagline | "Authentic Indian Flavors · From our Aamrai to your plate" | Instagram bio |
| Sunday Buffet | $16.99 adults / $9.99 kids, menu changes weekly | Instagram posts |
| Catering | Weddings, corporate events, private celebrations | own site FAQ |
| Accessibility | Wheelchair-accessible entrance, seating, toilet, parking | Google Maps |
| Menu & prices | 80+ items, 14 sections, dietary tags, in `site/data.js` | Restaurant's own printed dine-in menu (2 pages, Dec 2026). Supersedes the Uber Eats prices |
| Online ordering / table reservations | https://www.aamraijackson.com/dashboard (Digirestro platform) | own site |

## Photos (`site/img/`)
Real photos of Aamrai, taken from its Google Maps listing: the sign, the dining room, and dishes.
`logo-light.png` is the restaurant's own logo, recoloured so it shows on a dark background.

**Before going live, ask the owner:**
1. For the original photo files, plus permission for any photos that guests posted. Google Maps photos belong to whoever uploaded them. `malai-kabab.jpg` was posted by a guest; the butter chicken photo carries Aamrai's own watermark.
2. For the logo as a vector or high-resolution file (the one I have is 144 px).
3. For a photo of the chef, if he'd like one in Chapter two.


`logo-dark.png` is the same logo with a dark wordmark, for the light header and footer.

`img/svc/`: photos for the four service cards. `dine.jpg` is the real dining room. `bar.jpg`, `catering.jpg` and `buffet.jpg` are free Pexels stock photos; replace them with real ones under the same names.

`site/menu.html` is the full menu page (every dish from `data.js`, with course filters and search); the home page shows six of them (`TEASER` in `app.js`). Dish photos live in `img/menu/<dish-slug>.jpg`: free Pexels stock except `vada-pav.jpg` and `veg-dragon-roll.jpg`. To use a real photo, save it under the same file name.

## Guest videos (`site/video/guest-1.mp4` … `guest-3.mp4`)
The three arched frames under "Guests, at our table" (in The Room) play these files. For now they are copies of the hero food clips.
To add the real customer clips, save each one over `guest-1.mp4`, `guest-2.mp4` and `guest-3.mp4`. Portrait (9:16) works best, and keep each clip under about 3 MB.
Then change each guest's name and the "Coming soon" line in `site/index.html` (search for `Guest story`).

Their current app also contains interior and bar photos (e.g. `home1.jpeg`, `ho65.jpg`). Those are **not** Aamrai's room, so I didn't use them.

## Questions to confirm with the owner
- **Friday and Saturday closing time.** Google says 9:30pm. Instagram's "New Dining Schedule" post says Mon–Sat 11:30am–9pm.
- **Menu spellings.** I tidied obvious typos: Chicken Chillii → Chicken Chilli, Chickens 65 → Chicken 65, Veg Dragon Rolll → Veg Dragon Roll, Crispy Okara → Crispy Okra, Malaii Kofta → Malai Kofta, Veg Manchorian → Veg Manchurian, KalaJamun → Kala Jamun, Awadhii Goat → Awadhi Goat, Malvaani → Malvani, Shev Tamato → Shev Tamatar, Daal → Dal.
- **Descriptions.** Lamb Chop has no description on the menu. Shev Tamatar Saar has no description either.
- **Prices.** These are the online-ordering prices; dine-in prices may differ.
- **Review quotes.** The site shows short quotes from Google reviews (Judith K., Ven C., plus one from the review summary). Swap them for whichever reviews he prefers.

`source/` holds the downloaded raw material (app images, Google Maps photos). It's for reference only and is not part of the site.

## Menu notes (printed menu, Dec 2026)
- Spellings normalised: Lassoni Gobi → Lasooni Gobi, Panner → Paneer.
- Gulab Jamun's tag is unclear on the printed menu; shown as D (dairy). Confirm.
- Peshawari Naan has no dietary tag on the printed menu.

`site/story.html` is the Our Story page: the letter (written in the chef's voice from facts we have; Akshay should read and approve the wording), the three cooking methods, a nine-stop regional journey through dishes on the menu, a Google map with hours, and a closing invitation.
