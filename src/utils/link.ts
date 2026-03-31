export const openLink = <T>(link: T): void => {
  const $a: HTMLElement = document.createElement('a')
  // @ts-expect-error
  $a.setAttribute('href', link)
  $a.setAttribute('target', '_blank')
  $a.setAttribute('rel', 'noreferrer noopener')
  $a.setAttribute('id', 'external')
  document.querySelector('#external') && document.body.removeChild(document.querySelector('#external'))
  document.body.appendChild($a)
  $a.click()
  $a.remove()
}
