export const MAIL = '101450@glr.nl'

export function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text)
  }
  return new Promise((resolve, reject) => {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    try {
      document.execCommand('copy') ? resolve() : reject()
    } catch (e) {
      reject(e)
    }
    ta.remove()
  })
}

// Controleert of er een mail-app geopend is (de pagina verliest dan de focus)
export function watchMailApp(callback) {
  let left = false
  const mark = () => { left = true }
  const vis = () => { if (document.hidden) left = true }
  window.addEventListener('blur', mark)
  document.addEventListener('visibilitychange', vis)
  setTimeout(() => {
    window.removeEventListener('blur', mark)
    document.removeEventListener('visibilitychange', vis)
    callback(left)
  }, 1000)
}