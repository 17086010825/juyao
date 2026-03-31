/*
 * @Description: 数字类型
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-20 15:45:44
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-29 10:57:53
 */
import type { Directive, DirectiveBinding } from 'vue'

export const number: Directive = {
  beforeMount(el, binding) {
    const decimals = binding.value || 0
    const input =
      el.tagName.toLowerCase() === 'input' ? el : el.querySelector('input')

    if (!input) {
      console.warn('v-number 指令需要一个 input 元素')
      return
    }

    let composing = false

    input.addEventListener('compositionstart', () => {
      composing = true
    })

    input.addEventListener('compositionupdate', (e) => {
      composing = e.data !== ''
    })

    input.addEventListener('compositionend', (e) => {
      composing = false
      handleInput(e)
    })

    input.addEventListener('input', (e) => {
      if (!e.isTrusted || composing) return
      handleInput(e)
    })

    function handleInput(e) {
      let value = e.target.value

      if (decimals > 0) {
        const regex = new RegExp(`^(\\d*\\.?\\d{0,${decimals}}).*$`)
        value = value.replace(/[^0-9.]/g, '').replace(regex, '$1')
      } else {
        value = value.replace(/[^0-9]/g, '')
      }

      if (value !== e.target.value) {
        e.target.value = value
        e.target.dispatchEvent(
          new Event('input', {
            bubbles: true,
            cancelable: true,
            composed: false,
          }),
        )
      }
    }
  },
}
