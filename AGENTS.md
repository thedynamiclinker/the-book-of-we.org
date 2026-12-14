# The Book of We website

Use the Book of We organization mark prominently beside the masthead
wordmark at every screen size. Keep the exact Root asset at
`site/assets/organization-mark.png`. The favicon and publisher mark use
their established public paths.

## Homepage

Open with the Bible headline and the full standfirst. Give its two
sentences a little space and set “without changing it.” in regular
weight. Place the Genesis cover to the right of the opening text and
fit it to the height and width available on each screen. Keep the
opening free of manuscript page previews and action links.

Use the front panel of the final Genesis 8.25 × 11 KDP hardback wrap
for the opening thumbnail, Get Genesis, and the social preview. The
title “Genesis” appears at the bottom. Export the front panel at 144 dpi
with `pdftoppm -x 1500 -y 85 -W 1216 -H 1618 -singlefile -jpeg` from
`01-genesis-cover-hardcover-8.25x11-final.pdf` in the publishing archive.

Lead the single-column Tooby section with “A Modern Day Tyndale.” and
the smaller “Don't kill us.” underneath. Set the full excerpt in larger
reading type. Give Tyndale's inset slightly larger italic type and give
the Tooby attribution enough size to read easily.

Render full-page WebPs from the We The Nameless Obsidian vault. Use the
light `mistress.pdf` in 日 and 明 and the dark `master.pdf` in 月 and 曰.
Use matching filenames for the light and dark images. The light front
matter lives in `site/_wtn/pages/mistress/`, the original white commentary
images in `site/_wtn/pages/`, and all dark pages in `site/_wtn/pages/master/`.
Keep `main`'s `data-master-height` at the rendered Master height in pixels.
The front matter uses pages 1, 2, 3, 6, 7, 8, and 9 in both PDFs, then
Genesis 1 on page 14 in Mistress and page 13 in Master. Center the title
and Genesis 1 on their own rows. Between them show both Alphabet History
pages, both Authors pages, then The Primeval Sources and The Primary
Sources. Show the pairs side by side on wide screens and singly on phones.
Open each image in the viewer on click. Keep the front-matter images free
of arrow overlays. The dark commentary shows Master pages 42, 105,
136–137, and 207 in manuscript order. Crop the dark Genesis 15 example to
verse 15:12 and its commentary, then show the opening of 15:13 through
“And He says to Abe,” and the five footnotes as separate images. Set the
first crop's path and height on the link. Mark the continuation and
footnotes `data-master-only` so they appear only in 月 and 曰.
Keep the scholarship section and source notes in an HTML comment. Let
“Anybody else get stuck?” follow the gallery and lead into “No matter what
you believe, We will make you love this book.”
Break the second heading after the comma and let each clause wrap on
phones. Keep “A big dark terror” smaller than the commentary section's
heading, with a slightly smaller quotation underneath. Lead that section
with the clickable Genesis 15 page. Set “Is it YHWH?” in red in the excerpt
and follow it with “Don't be silly” on its own line. Put the Genesis and
Samuel covers to the right of their text at up to 25rem wide. Let them
shrink and stack on narrow screens.

After Get Genesis, use “The Series” for the list of ten top-level books.
Follow the order of the `\Book` declarations in
`the-book-of-we/we-the-nameless`'s `master.tex`. Set Genesis in red and
Exodus through Dudetheyreontome in blue.
Keep a single centered list with left-aligned numbers and titles in
separate tracks. Number the entries from their list order. Follow the
list with “Coming Soon: I & II Samuel.” and Jason's announcement on the
left. Build its cover with `make samuel-kdp-hardcover-build
PRINT_PROCESSING=original` in `we-the-nameless`. Render the hardcover's
front panel from the generated wrap PDF.

In the homepage footer, put Write to us before The Dynamic Linker.
Reveal the email address directly below Write to us on click.

## Hosting

Export the committed `site/` tree with Root’s `get websites`. Use
`cloudflare-build.py` to package the release and test the Worker with
`node --test test/worker.test.mjs`. Deploy the `.org` binding to the
Book of We Worker. The `wethenameless.com` fork has its own source
checkout and release.
