# The Book of We website

Use the Book of We organization mark prominently beside the masthead
wordmark at every screen size. Keep the exact Root asset at
`site/assets/organization-mark.png`. The favicon and publisher mark use
their established public paths.

Export the committed `site/` tree with Root’s `get websites`. Use
`cloudflare-build.py` to package the release and test the Worker with
`node --test test/worker.test.mjs`. Deploy the `.org` binding to the
Book of We Worker. The `wethenameless.com` fork has its own source
checkout and release.
