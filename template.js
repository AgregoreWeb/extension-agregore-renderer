module.exports = function renderPage (content, title) {
  document.open()
  document.write(`
<!DOCTYPE html>
<title>${title}</title>
<meta charset="utf-8"/>
<meta http-equiv="Content-Type" content="text/html charset=utf-8"/>
<link rel="stylesheet" href="agregore://theme/style.css"/>
${content}
<script>
injectAnchors()
${injectAnchors.toString()}
</script>
`)
  document.close()
  // Marks the tab as being in reader mode (must be set after `document.write`,
  // which wipes any globals set beforehand). Used by the browser to save and
  // restore reader mode across restarts.
  window.AGREGORE_IN_READER_MODE = true
  // Needed to trigger document load detection
  window.dispatchEvent(new Event('load'))
}

function injectAnchors () {
  const toAnchor = document.querySelectorAll('h1[id],h2[id],h3[id],h4[id]')

  for (const element of toAnchor) {
    const anchor = document.createElement('a')
    anchor.setAttribute('href', '#' + element.id)
    anchor.setAttribute('class', 'agregore-header-anchor')
    anchor.innerHTML = element.innerHTML
    element.innerHTML = anchor.outerHTML
  }

  // Restored tabs can keep the old scroll offset after document.open().
  const fragment = window.location.hash.slice(1)
  if (!fragment) return

  let target = document.getElementById(fragment)
  if (!target && fragment.includes('%')) {
    try {
      target = document.getElementById(decodeURIComponent(fragment))
    } catch {
      // Ignore malformed escapes in the URL.
      return
    }
  }
  target?.scrollIntoView()
}
