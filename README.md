# Konge Studios website

Plain HTML, CSS and JavaScript on GitHub Pages. Every page is a real HTML file, so Google can index each mirror and links shared on WhatsApp or Instagram show a preview image.

- `js/data.js` contact details (`CONFIG`), image paths (`IMG`) and the product catalogue (`P`)
- `js/views.js` page templates
- `js/app.js` menu, gallery, image viewer, collection filter, enquiry form and motion
- `css/style.css` design tokens and styles
- `build.js` writes the pages (`index.html`, `collection/`, `mirrors/<id>/` and the rest), `sitemap.xml` and `robots.txt`
- `tools/make_images.py` makes the favicons from `tools/logo.png` and the link-preview images in `assets/og/`
- `assets/images/` photographs and renders

The generated HTML files are committed, so GitHub Pages needs no build step. Rebuild on your computer after any change to `data.js` or `views.js`.

## After changing a product, price or text
    node build.js

## Add or replace a photo
1. Put the file in `assets/images/`.
2. Add it to `IMG` in `js/data.js` as `"/assets/images/name.jpg"`.
3. Add `["key","Alt text","photo" or "render"]` to that product's `imgs` list.
4. Run `python3 tools/make_images.py` (needs Pillow: `pip install pillow`) to refresh the preview images, then `node build.js`.

A piece's preview image uses its first photograph, or its first image if it has no photograph yet.

## Old links
Links to the old addresses (`/#collection`, `/#piece-twiga`, `/#enquire-twiga`) are redirected to the new ones.

## Host on GitHub Pages
Push the whole folder, including the generated folders, then Settings > Pages > Deploy from branch > `main` / root.
