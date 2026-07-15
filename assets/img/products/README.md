# Product photos

The Products page (`products.html` via `assets/js/products-page.js`) looks for each
product's photo here, named by the number in `products.js` `image` field:

```
assets/img/products/001.png
assets/img/products/002.png
…
assets/img/products/128.png
```

If a file is missing, that card falls back to its category-coloured gradient tile
with the category emoji — so the page always looks complete.

## Getting the real photos in

The authoritative photos (001–128.png) live in the Claude Design project
"Nashnaal Electronics website design" under **`deploy/images/`**. To populate this
folder, copy them here:

```
cp /path/to/deploy/images/*.png assets/img/products/
```

They can't be bulk-copied through the Claude Design MCP (it reads one file at a
time into the model's context, which won't fit 128 images). The quickest routes:

- **Download the design project's `deploy/` folder** and copy `deploy/images/*.png` here, or
- **Publish `deploy/` to a URL** (e.g. Cloudflare Pages) and fetch them, e.g.
  `for n in $(seq -w 1 128); do curl -sO "https://<your-deploy>/images/$n.png"; done`

No code change is needed afterwards — the cards pick up the photos automatically.
