/*
 * @Description: 数字类型
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-20 15:45:44
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-29 10:57:53
 */
// import type { Directive, DirectiveBinding } from 'vue'

// export const number: Directive = {
//   beforeUpdate(el, binding: DirectiveBinding) {
//     const inputDom = el.querySelector('input') ? el.querySelector('input') : el
//     inputDom.oninput = (e) => {
//       inputDom.value = inputDom.value.toString()
//       const arg = binding.value || ''
//       let reg = null
//       let formatVal = inputDom.value || ''
//       switch (arg) {
//         case 1:
//           reg = /^(\.*)(\d+)(\.?)(\d{0,1}).*$/g
//           formatVal = reg.test(formatVal)
//             ? formatVal.replace(reg, '$2$3$4').replace(/^0+/, '0')
//             : ''
//           break
//         case 2:
//           reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g
//           formatVal = reg.test(formatVal)
//             ? formatVal.replace(reg, '$2$3$4').replace(/^0+/, '0')
//             : ''
//           break
//         case 3:
//           reg = /^(\.*)(\d+)(\.?)(\d{0,3}).*$/g
//           formatVal = reg.test(formatVal)
//             ? formatVal.replace(reg, '$2$3$4').replace(/^0+/, '0')
//             : ''
//           break
//         case 4:
//           reg = /^(\.*)(\d+)(\.?)(\d{0,4}).*$/g
//           formatVal = reg.test(formatVal)
//             ? formatVal.replace(reg, '$2$3$4').replace(/^0+/, '0')
//             : ''
//           break
//         case 5:
//           reg = /^(\.*)(\d+)(\.?)(\d{0,5}).*$/g
//           formatVal = reg.test(formatVal)
//             ? formatVal.replace(reg, '$2$3$4').replace(/^0+/, '0')
//             : ''
//           break
//         case 6:
//           reg = /^(\.*)(\d+)(\.?)(\d{0,6}).*$/g
//           formatVal = reg.test(formatVal)
//             ? formatVal.replace(reg, '$2$3$4').replace(/^0+/, '0')
//             : ''
//           break
//         // 整数
//         default:
//           reg = /^[\u4E00-\u9FA5]+$/
//           if (reg.test(formatVal)) {
//             formatVal = ''
//           } else {
//             formatVal = formatVal.replace(/\D/g, '')
//           }
//           break
//       }
//       console.log('>>>>>>>>>>', formatVal)
//       inputDom.value = formatVal
//       // inputDom.dispatchEvent(new Event('input'))
//     }

//     inputDom.onblur = function () {
//       inputDom.value = inputDom.value.toString()
//       let formatVal = inputDom.value || ''

//       // 以200.结构结尾，删除'.'
//       if (formatVal.lastIndexOf('.') === formatVal.length - 1) {
//         const reg = /^(\.*)(\d+)(\.?)(\d{0,4}).*$/g
//         formatVal = formatVal.replace(reg, '$2').replace(/^0+/, '0')
//       }
//       inputDom.value = formatVal
//       // inputDom.dispatchEvent(new Event('input'))
//     }
//   },
// }
