# Kyari — Portfolio website of Nandini Barnwal

A static site built with plain HTML, CSS and JavaScript. No build step, frameworks or paid services are needed.

```
index.html          page content
css/style.css       design and layout
js/main.js          contact details, weave library, lightbox, animations
assets/img/         all images (taken from the original PDF portfolio)
assets/*.pdf        downloadable portfolio
```

## Add your contact details
Open `js/main.js` and fill in the `CONTACT` block at the top (email, phone, LinkedIn, Instagram, Behance).
Buttons appear automatically for every field you fill in. Empty fields stay hidden.

## Publish free — Option A: GitHub Pages (permanent, recommended)
1. Create a free account at github.com.
2. Click **New repository** and name it `nandini-barnwal` (or `<username>.github.io` for the shortest URL). Set it to **Public** and create it.
3. Click **uploading an existing file**, then drag in **everything inside this folder**. `index.html` must be at the top level, not inside another folder. Click **Commit changes**.
4. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, select **main** and **/ (root)**, then click **Save**.
5. After about a minute, the site will be live at `https://<username>.github.io/nandini-barnwal/`.

To update the site, upload the changed files to the repository again. GitHub Pages republishes automatically.

## Option B: Netlify (drag and drop)
1. Create a free account at netlify.com.
2. Go to **Sites → Add new site → Deploy manually** and drag this whole folder onto the page.
3. The site goes live straight away at a `*.netlify.app` address. You can rename it under **Site configuration → Change site name**.
To update the site, open **Deploys** and drag the updated folder in again.

## Preview locally
Double-click `index.html`. You can also run `python -m http.server` in this folder and open http://localhost:8000.
