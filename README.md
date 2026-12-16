# amiteshraikwar.com — Personal Portfolio

A responsive, futuristic multi-page personal website built with plain HTML, CSS and JavaScript. Ready for GitHub Pages and a custom domain.

## Pages
- `index.html` — Home
- `about.html` — About
- `education.html` — Education
- `experience.html` — Experience
- `activities.html` — Extra-curricular activities
- `work-areas.html` — Work areas
- `social.html` — Social media and professional platform directory\n- `contact.html` — Contact

## Publish on GitHub Pages
1. Create a GitHub repository named `amiteshraikwar.com` (or any repository name).
2. Upload all files and folders from this ZIP to the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Add the custom domain `amiteshraikwar.com` in the Pages settings.
6. Keep the included `CNAME` file in the repository. At your domain registrar, configure the DNS records recommended by GitHub Pages:
   - Apex/root domain: A records to GitHub Pages' published IPv4 addresses.
   - `www`: CNAME to your GitHub Pages hostname (for example, `<your-username>.github.io`).
7. Enable **Enforce HTTPS** after DNS verification.

GitHub's DNS targets can change; use the current values shown in GitHub Pages documentation/settings.

## Personalise before publishing
- Replace the sample social/profile URLs in `assets/site-data.js`.
- Add verified project links, publications, certificates, photos and activity highlights.
- Confirm the employment dates and titles before publishing.
- The supplied portrait is included as `assets/profile.webp` and displayed on the Home and About pages.

## Local preview
Open `index.html` in a browser, or run a simple local server from this directory:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Visual theme
The interface uses an AI / machine-learning / robotics-inspired dark visual system: circuit-grid background, cyan/blue/violet energy palette, futuristic Orbitron display typography, glowing orbital hero graphic, and subtle motion with reduced-motion accessibility support.
