# The Book of We website

The `site/` tree is the public source for [the-book-of-we.org](https://the-book-of-we.org/).
The [wethenameless.com fork](https://github.com/thedynamiclinker/wethenameless.com)
has its own checkout and Cloudflare Worker.

From this checkout, with Root’s `get` command on your path, test the Worker
and package the committed site for Cloudflare.

```sh
node --test test/worker.test.mjs
work=$(mktemp -d)
get websites --site thedynamiclinker/the-book-of-we.org --output "$work/export"
python3 cloudflare-build.py "$work/export" "$work/release"
```

The export records the source commit in `root-source.json`. The builder
splits the oversized legacy video into content-addressed files and records
their hashes and the original video hash in `release/manifest.json`. The
Worker serves the original video URL and supports byte ranges.

Use the generated `wrangler.org-bind.jsonc` to publish `the-book-of-we-site`
on `the-book-of-we.org`. To pin the Cloudflare account, pass
`--org-account ACCOUNT_ID` to the builder.

```sh
npx wrangler deploy --config "$work/release/wrangler.org-bind.jsonc"
```
