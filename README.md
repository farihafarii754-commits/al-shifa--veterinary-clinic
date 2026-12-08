# Al-Shifa Veterinary Clinic & Store — Website

Plain HTML / CSS / JavaScript. No build step, no frameworks.

## Run in VS Code
1. Open this folder in VS Code.
2. Install the **Live Server** extension → right-click `index.html` → *Open with Live Server*.
   (Double-clicking `index.html` also works.)

## Files
| File | Purpose |
|---|---|
| `index.html` | Home: hero, about, services, pharmacy, products categories, contact |
| `products.html` | Full Products page: categories, search, details popup |
| `products-data.js` | Catalogue — one entry per uploaded product photo (names as printed on packs) |
| `products.js` | Products page logic (filters, search, modal) |
| `script.js` | Shared: menu, animations, Call / WhatsApp links |
| `style.css` | All styling (responsive) |
| `assets/images/products/` | The 47 client product photos (`product-01.jpg` … `product-47.jpg`) |
| `assets/images/store/` | Two shelf photos (copies of product photos) used in About / Pharmacy |
| `assets/images/doctor/` | The doctor's real photo, saved as `doctor.jpg` |

## Things to know
- **Doctor photo:** the client's real photo of Dr. Afaque Ahmad Jamali is already in place at `assets/images/doctor/doctor.jpg`. To swap it later, replace that file with another `doctor.jpg` (same filename).
- **Location:** the clinic address is set to the exact client-provided text "Rajo Nizamani, Dars Muhla, TMK" everywhere it appears (hero/about card, Contact section, map card, footer, page title). The Contact section's map embeds "Rajo Nizamani, Dars Muhla, Tando Muhammad Khan, Sindh, Pakistan" (the same address spelled out for Google Maps) with a "Get Directions" button and an "Open in Google Maps" link — no address or coordinates were invented beyond what the client gave.
- **Contact numbers** live in `script.js` (top of file): `PHONE_TEL` and `WA_NUMBER`.
- **Adding a product later:** add the photo to `assets/images/products/` and add an entry to `products-data.js`.
