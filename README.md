# AeroTech - Anti-Gravity eCommerce UI

A modern, premium, and fully responsive eCommerce frontend featuring an "anti-gravity" design concept. Built with semantic HTML5, Vanilla CSS3 (custom variables, glassmorphism), and Vanilla JavaScript + GSAP for smooth scroll and hover animations.

## Features Included
- **Anti-Gravity Design:** Floating elements, smooth transform animations, parallax effects.
- **Glassmorphism UI:** Translucent cards, blurred backdrops, glowing accents.
- **Responsive:** Works seamlessly across Desktop, Tablet, and Mobile.
- **GSAP Animations:** ScrollTriggers and hero load-ins.
- **Shopping Cart (Frontend):** Add to cart, quantity adjustments, and dynamic summary using `localStorage`.

## Pages Built
1. `index.html` (Home with Hero, Categories, Featured)
2. `products.html` (Shop listing with working filter/search mock)
3. `product-detail.html` (Dynamic product details using URL param `?id=1`)
4. `cart.html` (Interactive cart reading from `localStorage`)
5. `checkout.html` (Mock checkout form & order success modal)
6. `login.html` (Auth UI with login/signup toggle)
7. `about.html` (Brand story)
8. `contact.html` (Contact form UI)

## How to Run Locally

Since this project uses ES6 modules/fetch or just multiple static HTML files that need to read from each other and `localStorage`, it's highly recommended to run it via a local HTTP server rather than opening the files directly in a browser (which may trigger CORS issues for local files).

### Option 1: Using VS Code Live Server
1. Open the project folder in Visual Studio Code.
2. Install the "Live Server" extension by Ritwick Dey.
3. Right-click on `index.html` and select **"Open with Live Server"**.

### Option 2: Using Node.js (npx)
If you have Node.js installed, open your terminal in the project folder and run:
```bash
npx serve .
```
Then navigate to the URL provided (usually `http://localhost:3000`).

### Option 3: Using Python
If you have Python installed, open your terminal in the project folder and run:
```bash
python -m http.server 8000
```
Then navigate to `http://localhost:8000`.

## Deployment Instructions

### GitHub Pages
1. Push this folder to a new GitHub repository.
2. Go to the repository **Settings** > **Pages**.
3. Under "Source", select the `main` branch.
4. Save, and your site will be published at `https://<your-username>.github.io/<repo-name>`.

### Netlify
1. Create an account at [Netlify](https://www.netlify.com/).
2. Drag and drop this entire folder into the "Sites" deployment area in your Netlify dashboard.
3. It will instantly deploy and provide a live URL.

## Customization
- **Colors & Fonts:** Edit the `:root` variables in `style.css`.
- **Products:** Edit the JSON array in `products.js`. Images are sourced from Unsplash.
