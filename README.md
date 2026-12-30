# Famitha Banu N — Developer Portfolio

Project 01 of the InternCircle Full Stack Web Development Internship: a responsive, single-page portfolio in a black and metallic gold theme.

## Features
- Semantic HTML5 with a skip link and ARIA labels
- CSS Grid and Flexbox layouts for desktop, tablet and mobile
- JavaScript mobile menu (closes on link tap, outside tap and Escape)
- Smooth scrolling, active-section highlighting and a scroll progress bar
- Scroll reveal animations that respect "reduced motion"
- Project filters and copy-to-clipboard profile links
- No backend, build step or packages (fonts load from Google Fonts)

## Files
| File | Purpose |
|---|---|
| `index.html` | Page structure and content |
| `styles.css` | Theme and responsive layout |
| `script.js` | Interactions |
| `README.md` | This guide |

## Run locally
Open `index.html` in a browser, or run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000. Copy buttons appear only on `localhost` or HTTPS in some browsers.

## Deploy with GitHub Pages
1. Create a public repository, for example `portfolio`.
2. Upload the four files to the root of the `main` branch.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
5. After a minute or two the site is live at `https://famithabanun.github.io/portfolio/`.

## Deploy with Vercel
1. Push the files to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Set the framework preset to **Other**, leave the build command empty and click **Deploy**.

## Before you submit
- **Project links:** the "GitHub Profile" buttons open the profile. Replace each `href` with the project's repository URL and rename the button to "View Code".
- **Live demo:** open the Food Saver link and confirm it loads. Free Render apps can take a while to wake up.
- **Certifications:** replace the "To be added" card using the commented template in `index.html`.
- **Content:** check that every skill and project description is accurate and that you can explain it.
