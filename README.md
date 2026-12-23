# Dz-Rae Gabrielle Coaching website

Hi Dz-Rae! This is your website. It's free to host, and you never need to touch code.
Almost everything you'd ever want to change lives in **one file: `settings.js`**.

---

## ✏️ How to change something (words, links, the sale code)

1. Open this page on GitHub and click the file **`settings.js`**.
2. Click the **pencil icon ✏️** (top right of the file).
3. Change the words **between the quote marks**. Example:
   `saleCode:  "SANTA",` → `saleCode:  "NEWYEAR",`
4. Click the green **Commit changes** button, then **Commit changes** again.
5. Wait about 1 minute and refresh your website. Done!

**Golden rule:** only change what's inside the `"quote marks"`. Leave every quote, comma and bracket where it is.
If something looks broken after a change, see *"Oops, I broke it"* below.

### Things you can change in `settings.js`

| What | What to edit |
|---|---|
| Turn the sale banner on or off | `showSale: true` (on) or `showSale: false` (off) |
| Sale code, wording, end date | `saleCode`, `saleText`, `saleEnds` (date like `"2027-01-31"`). The banner hides itself after the end date. |
| Coaching application link | `applyLink` |
| "Book a call" calendar | `bookingLink` (your Calendly event link). Leave it as `""` to hide the whole section. |
| Free community link | `communityLink` |
| Instagram / email | `instagramLink`, `email` |
| Program names, descriptions, bullet points | inside `programs` |
| Client results / testimonials | inside `testimonials` (the section stays hidden until you add one) |
| Questions & answers | inside `faq` |
| "Only 3 coaching spots left" | `spotsLeft` (number), or `showSpots: false` to hide it. Keep it honest! |
| Program prices shown on the page | `price` inside each program |

### 💲 Changing prices
Checkout happens in **Checkout Page** (checkoutpage.com), and the money goes to your own Stripe. If you change a price in Checkout Page, also change `price` for that program in `settings.js` so the page matches.
During a sale, your code is applied automatically at checkout. Create the code in Checkout Page first (Coupons → Create coupon), then put the same code in `saleCode` and the percent in `salePercent`.

### 🛒 Your shopping cart
"Add to cart" lets people pick several programs and pay once. The cart uses its own combined checkout in Checkout Page, called "Program cart".
**That checkout has its own copy of each price and each program file.** When you change a price or upload a new program file, change it in three places: the program's own checkout, the "Program cart" checkout, and (for prices) `settings.js`.
To hide the cart, set `showCart: false`. The "Get the program" buttons add to the cart while it is on, and go to each program's own checkout when it is hidden.

### 📅 Your "Book a call" calendar
The calendar on the page is your **Calendly**. Change your hours, call length and questions in Calendly and the website updates by itself.

### 📝 Your coaching application form
The form on the page is your **forms.app** form. To change its questions, edit it in forms.app and the website updates by itself.

---

## 🖼️ How to swap a photo

1. Get your new photo ready and **rename it to exactly the same name** as the one you're replacing:
   - `coach-hero.jpg` (big photo at the top)
   - `coach-coaching.jpg` (the "Your coach" photo)
   - `meet-dzrae.mp4` (your free-community welcome video) and `meet-dzrae-poster.jpg` (the still shown before it plays)
2. On GitHub, open the **`images`** folder.
3. Click **Add file → Upload files**, drag your photo in, and click **Commit changes**.
4. It replaces the old one. Refresh your site in about 1 minute.

Tip: tall (portrait) photos work best. Photos without the logo watermark look much cleaner. Keep photos under ~2 MB so the site stays fast.

---

## 🆘 Oops, I broke it

Every change is saved, so nothing is ever lost.
1. Click **`settings.js`**, then the **History** button (clock icon).
2. Find the last version that worked, click the **…** menu → **View file**, copy everything, and paste it back in with the pencil icon.

Or just text your web person. It's a 2-minute fix.

---

## For the web person (technical notes)

- Design: bone/ink/pink palette, Inter Tight + Inter + Instrument Serif. Colors are at the top of `style.css`.
- Plain static site: `index.html`, `style.css`, `site.js`, `settings.js`, `images/`. No build step.
- Browser caching: `settings.js` loads fresh each minute. When you change `site.js` or `style.css`, also change the `?v=` date on both in `index.html`, or returning visitors can get a mix of old and new files.
- Hosted with GitHub Pages (Settings → Pages → Deploy from branch → `main` / root).
- Buy buttons: each `buyLink` in `settings.js` is a Checkout Page link. `site.js` adds `?coupon=CODE` during a sale and the `cp-button` class, and Checkout Page's `overlay.js` opens it as a pop-up. Without that script the link opens in a new tab.
- Cart: chosen `cartCode`s are kept in the visitor's browser (localStorage). "Check out" opens `cartLink` with `?<cartCode>=<cartCode>` for each program (variant reference = option SKU in Checkout Page), plus the sale coupon.
- Application form: forms.app standard embed (form ID in `settings.js`), with a fallback link.
- Book a call: Calendly inline widget, loaded only when a visitor scrolls near it. Hidden unless `bookingLink` is a `https://calendly.com/...` link.
- Live chat: Tawk.to widget (same one as the old site). "Message us" opens it.
- Custom domain: add a `CNAME` file containing `dzraegabrielle.com`, set the domain under Settings → Pages, and point DNS at GitHub Pages
  (A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; `www` CNAME → `<user>.github.io`). Then tick "Enforce HTTPS".
