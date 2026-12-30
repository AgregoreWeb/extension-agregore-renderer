# extension-agregore-renderer

A generalized Markdown/Gemini/JSON content renderer for Agregore. Replaces the old Markdown/Gemini renderers

## How it works:

There's three "renderers" in separate bundles for markdown/json/gemini.

There is a background page that listens for when a page finishes loading.

Upon this happening, the background page will inject a script which checks the `document.contentType`.

If the content type is one of the ones we wish to render (e.g. `application/json`), the appropriate bundle will get injected.

The source code for renderers is in `gemini.js`, `json.js`, and `markdown.js`.

These get compiled using Browserify into single files called `bundle-gemini.js`, `bundle-json.js`, and `bundle-markdown.js` respectively.

If there are more file formats that we should render to HTML, feel free to open a GitHub issue to discuss.

## How to release new versions

1. Bump the `version` in `manifest.json`, `package.json`, and `package-lock.json` (both occurrences: top-level and `packages[""]`).
2. Commit the version bump with the bare version number as the message (e.g. `2.4.1`).
3. Tag it: `git tag v2.4.1` (tags are prefixed with `v`).
4. Push the branch and tag: `git push && git push --tags`.
