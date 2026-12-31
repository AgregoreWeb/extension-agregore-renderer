/* global DOMParser, document */
const renderPage = require('./template.js')
const { Readability } = require('@mozilla/readability')

// Readability turns divs into paragraphs and drops empty lines. Capture the
// line breaks first, without splitting inline syntax highlighting into lines.
for (const pre of document.querySelectorAll('pre')) {
  if (pre.querySelector('p, div, br')) pre.textContent = codeText(pre)
}

function codeText (element) {
  let text = ''
  let afterBlock = false
  for (const child of element.childNodes) {
    if (child.tagName === 'BR') {
      text += '\n'
      afterBlock = false
      continue
    }
    if (child.nodeType !== 1 && child.nodeType !== 3) continue
    const block = child.tagName === 'P' || child.tagName === 'DIV'
    const value = child.nodeType === 3 ? child.data : codeText(child)
    if ((block || afterBlock) && text && !text.endsWith('\n') && (block || !value.startsWith('\n'))) {
      text += '\n'
    }
    text += value
    afterBlock = block
  }
  return text
}

const article = new Readability(document).parse()

const { title, content, byline } = article

let cleanedContent = content

try {
  const parsed = (new DOMParser()).parseFromString(content, 'text/html')

  const mainContents = parsed.querySelector('.page').childNodes[0]
  const container = parsed.createElement('main')

  for (const child of [...mainContents.childNodes]) {
    if (child.tagName === 'DIV') {
      const wrapper = document.createElement('p')
      wrapper.innerHTML = child.innerHTML
      container.appendChild(wrapper)
      continue
    }
    container.appendChild(child)
  }

  // Find the container with all the paragraphs
  cleanedContent = container.innerHTML
} catch (e) {
  console.error('Unable to clean article', e)
}

const finalContent = `
<h1>${title || document.title}</h1>

${byline ? `<p>${byline}</p>` : ''}

<hr>

${cleanedContent}
`

renderPage(finalContent, title)
