# ☕ Chai Time — Premium Tea & Coffee Café Website

A complete, modern, and fully responsive multi-page marketing website
for **Chai Time** (also known as **Mapla Tea Cafe**), a premium Indian
tea and coffee café. The website dynamically loads 136+ menu items from
a JSON file and redirects all orders to the live POS system.

---

## 🌐 Live Website

https://yourusername.github.io/chai-time-website/

## 🛒 Live POS / Ordering System

https://sriramkannan2005.github.io/The-Chai-Time-POS/

---

## 📁 File Structure

chai-time-website/
├── index.html       → Main website (all sections)
├── style.css        → All styles and design system
├── script.js        → All JavaScript logic
└── menu.json        → All 136 menu items (data source)

---

## 📄 Sections Included

1. Navbar          → Sticky navigation with Order Now CTA
2. Hero            → Full screen landing with tagline
3. Categories      → 13 clickable category cards
4. Menu            → Full item grid with tabs and search
5. About Us        → Story, mission and values
6. Why Choose Us   → 6 key feature highlights
7. Testimonials    → 3 customer reviews with star ratings
8. Contact         → Form with validation
9. Footer          → Links, tagline and Order Now button

---

## 🍽️ Menu Categories (13 Total)

☕  Tea, Coffee & Milk     — 30 items
🍹  Mojito                 —  2 items
🍨  Desserts & Ice Cream   — 19 items
🍔  Burgers                —  9 items
🍕  Pizza                  —  6 items
🍜  Maggi                  — 10 items
🥪  Sandwich               — 12 items
🍚  Rice                   —  6 items
🥘  Chats & Street Food    — 11 items
🍳  Bread & Omelette       —  8 items
🫓  Buns                   —  5 items
🍟  French Fries           —  4 items
🧆  Fried Items & Snacks   — 12 items

Total                      — 136 items

---

## ⚙️ How the Menu Works

- All menu data lives in menu.json
- script.js fetches menu.json on page load
- Only items with "enabled": true are displayed
- Items are grouped by "category" field
- Items are sorted by "priority" (1 appears first)
- Each item shows: English name, Tamil name, 
  price (₹), and an Order Now button
- If an item image fails to load, an emoji 
  is shown as fallback
- costPrice is never displayed on the website
- All Order Now buttons open the live POS link
  in a new tab

---

## 🎨 Design System

Colors:
  Primary       #7B3F00    Deep chai brown
  Accent        #E07B39    Warm orange
  Gold          #F5A623    Golden amber
  Background    #FDF6EC    Cream
  Dark          #1A0A00    Dark text
  Muted         #8B6A50    Muted brown
  Card BG       #FFF9F2    Warm card background
  Border        #E8D5C0    Warm border

Fonts:
  Headings      Playfair Display (700, 900)
  Body          DM Sans (400, 500, 600)
  Tamil Text    Noto Sans Tamil (400)

All fonts loaded from Google Fonts.
All colors defined as CSS variables in :root.

---

## 🔧 Features

✅ Fully responsive — mobile, tablet, desktop
✅ Dynamic menu loaded from menu.json
✅ Category tab bar with active filter
✅ Live search — filter by English or Tamil name
✅ Scroll fade-in animations on all sections
✅ Staggered card animations
✅ Sticky navbar with scroll effect
✅ Hamburger menu for mobile
✅ Image fallback to emoji on load error
✅ Contact form with validation
✅ Floating WhatsApp button
✅ Loading spinner while menu fetches
✅ Bilingual menu (English + Tamil)
✅ Zero frameworks — pure HTML, CSS, JS

---

## 🚀 How to Run Locally

1. Clone or download this repository

2. Make sure all 4 files are in the same folder:
   index.html, style.css, script.js, menu.json

3. Open with Live Server (VS Code extension)
   Right click index.html → Open with Live Server

   OR use Python local server:
   python -m http.server 5500
   Then open: http://localhost:5500

   ⚠️ Do NOT open index.html directly by 
   double-clicking. The menu.json fetch will 
   fail without a local server due to CORS policy.

---

## 🌍 How to Deploy (Free Hosting)

Option 1 — GitHub Pages:
  1. Create a new public GitHub repository
  2. Upload all 4 files
  3. Go to Settings → Pages
  4. Set source to: main branch / root
  5. Your site will be live at:
     https://yourusername.github.io/repo-name/

Option 2 — Netlify Drop:
  1. Go to netlify.com/drop
  2. Drag and drop your project folder
  3. Get an instant live link

Option 3 — Vercel:
  1. Go to vercel.com
  2. Import your GitHub repository
  3. Click Deploy

---

## 📦 menu.json Structure

Each item in the array follows this format:

{
  "id": "item1",
  "nameEn": "Bubblegum Tea",
  "nameTa": "பபுள்கம் டீ",
  "category": "Milk",
  "costPrice": 11,
  "sellingPrice": 20,
  "imageUrl": "assets/images/items/milk/bubblegum_tea.png",
  "enabled": true,
  "priority": 2
}

Field descriptions:
  id            Unique item identifier
  nameEn        Item name in English (displayed)
  nameTa        Item name in Tamil (displayed)
  category      Category group name
  costPrice     Internal cost — NEVER displayed
  sellingPrice  Customer price — displayed as ₹
  imageUrl      Path to item image
  enabled       true = show | false = hide
  priority      Sort order within category (1 first)

To add a new item:
  Add a new object to the array in menu.json
  following the same structure above.
  The website will automatically display it.

To hide an item without deleting it:
  Set "enabled": false

---

## 🔗 Important Links

Live Website:
  https://yourusername.github.io/chai-time-website/

POS / Ordering System:
  https://sriramkannan2005.github.io/The-Chai-Time-POS/

GitHub Repository:
  https://github.com/yourusername/chai-time-website

---

## 🛠️ Built With

- HTML5
- CSS3 (Custom Properties, Flexbox, Grid)
- Vanilla JavaScript (ES6+, Fetch API)
- Google Fonts (Playfair Display, DM Sans, 
  Noto Sans Tamil)
- JSON (menu data source)
- GitHub Pages (hosting)

No frameworks. No libraries. No dependencies.

---

## 📱 Responsive Breakpoints

Mobile       up to 480px
Tablet       481px to 768px
Laptop       769px to 1024px
Desktop      1025px and above

---

## 👤 Author

Name:        Sriram Kannan
GitHub:      https://github.com/sriramkannan2005
Project:     Chai Time Website
POS System:  https://sriramkannan2005.github.io/
             The-Chai-Time-POS/

---

## 📝 License

This project is open source and free to use
for educational and personal purposes.

---

## 🙏 Acknowledgements

- InAmigos Foundation — Task 3 AI Website Generation
- Chai Time / Mapla Tea Cafe — for the inspiration
- Google Fonts — for the beautiful typography

---

© 2025 Chai Time. All rights reserved.
Every Sip Tells a Story ☕