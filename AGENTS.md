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
the smaller “(Don't kill us.)” underneath. Set the full excerpt in larger
reading type. Set Tyndale's inset a little larger and in italics. Credit
Tooby at the end.

Render the displayed manuscript pages as full-page WebPs from the dark
`master.pdf` in the We The Nameless Obsidian vault. Center the title and
first page of Genesis 1 on their own rows. Between them show both Alphabet
History pages, both Authors pages, then The Primeval Sources and The Primary
Sources. Show those pairs side by side on wide screens and singly on phones.
Link every page to the viewer. The rendered gallery pages came from PDF
pages 1, 2, 3, 6, 7, 8, 9, and 13. The commentary shows pages 42, 105, 136,
and 207 in manuscript order.
Keep the scholarship section and source notes in an HTML comment. Let
“Anybody else get stuck?” follow the gallery and lead into “No matter what
you believe, We will make you love this book.”
Break the second heading after the comma and let each clause wrap on
phones. Lead that section with the clickable Genesis 15 page. Set “Is it
YHWH?” in red in the excerpt and follow it with “Don't be silly” on its
own line. Give the Genesis cover enough room to read in “Get Genesis”
and let it shrink to fit the column on narrow screens.

After Get Genesis, list the ten top-level books in the order of the
`\Book` declarations in `the-book-of-we/we-the-nameless`'s `master.tex`.
Keep a single centered list with left-aligned numbers and titles in
separate tracks. Number the entries from their list order. Follow the
list with the centered “Coming Soon: I & II Samuel.” heading and Jason's
announcement beneath it.

## Hosting

Export the committed `site/` tree with Root’s `get websites`. Use
`cloudflare-build.py` to package the release and test the Worker with
`node --test test/worker.test.mjs`. Deploy the `.org` binding to the
Book of We Worker. The `wethenameless.com` fork has its own source
checkout and release.
