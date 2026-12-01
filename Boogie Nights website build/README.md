# Boogie Nights website build

Website for **Boogie Nights**, wedding and event DJ David Dodd, at **boogienightsdj.co.uk**. It replaces today4you.co.uk.

Plain HTML, CSS and a little JavaScript, with no build step. Open `index.html` in a browser to view it.

## Pages

| File | Page | In menu |
| --- | --- | --- |
| `index.html` | Home | Yes |
| `about.html` | About Boogie Nights | Yes |
| `services.html` | Services and packages | Yes |
| `where-i-work.html` | Where I Work (resident DJ, venues, suppliers) | Yes |
| `event-advice.html` | Event Advice | Yes |
| `contact.html` | Contact / check your date / e-brochure | Yes, last, as a button |
| `dj-with-us.html` | Recruit DJs to the team | Footer and About |
| `hartsfield-manor-dj.html` | Hartsfield Manor resident DJ (SEO landing page) | Footer and Where I Work |
| `denbies-dj.html` | Denbies Wine Estate DJ (SEO landing page) | Footer and Where I Work |
| `privacy-policy.html` | Privacy policy (template) | Footer |

Shared files: `css/style.css` (all styling and brand colours) and `js/main.js` (mobile menu, review rotator, form checks).

## Brand

- Fonts: Cormorant Garamond (headings) and Montserrat (body), from Google Fonts
- Shared: white `#FFFFFF`, deep ink `#1C1B22`, champagne gold `#C2A26A` (gold text `#9C7E45`)
- Weddings: ivory `#FAF7F2`, blush `#EBD9D3`
- Parties and events: navy `#141B3C`, purple `#7B4FD6` (light purple text `#B9A0F5`)
- Icons: Tabler Icons webfont (CDN)

The colours are CSS variables at the top of `css/style.css`.

## Before launch: to do

1. **Photos.** Images currently load from today4you.co.uk's photo host (`img1.wsimg.com`) for preview only. Download the final, enhanced photos into `/images` and update the `src` paths. Any photo that fails to load shows a labelled placeholder.
2. **Logo.** The header uses a text wordmark. Swap it for the final logo once designed.
3. **Forms.** The contact, e-brochure and DJ application forms only show a thank-you message. Connect them to a form service such as Formspree or Netlify Forms: set each form's `action` to the service URL and `method="POST"`.
4. **Placeholders.** Search the files for `[` to find text that still needs filling in: prices, client reviews, FAQ answers, DJ pay details, wedding-fair dates and the privacy policy.
5. **Phone number.** Confirm which number to use (the old site listed 07950 336089, 07930 399062 and a typo). It appears in the top bar, footer, contact page and mobile buttons of every page.
6. **Google review link.** Add it to the "Leave a review" badge in the footer.
7. **Analytics and cookie banner.** Add Google Analytics 4 and a UK GDPR cookie banner.
8. **Redirects.** Point every today4you.co.uk page to its new page with 301 redirects, for example `/hartsfield-resident-dj` to `/hartsfield-manor-dj.html`.

## Editing tips

The header and footer are repeated in every HTML file. If you change the menu, phone number or footer, update all pages. A find-and-replace across the folder works well.
