/*
 * @Description:
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2023-04-17 09:47:25
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-26 15:26:34
 */
import { useUpload } from '@/hook'
import { http } from '@/utils/http'
import html2Canvas from 'html2canvas'
import jsPDF from 'jspdf'
import { userInfoEnum } from './useEnum'

// 定义像素到点的转换函数
function pxToPt(pxValue) {
  return (pxValue * 72) / 96
}
const widthPx = 800
const heightPx = 1131
// 将宽度和高度从像素值转换为点值
const widthPt = pxToPt(widthPx)
const heightPt = pxToPt(heightPx)

// base64转blob
function base64ToBlob(dataUri, type) {
  const byteString = atob(dataUri.split(',')[1])
  const ab = new ArrayBuffer(byteString.length)
  const ia = new Uint8Array(ab)
  for (let i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i)
  }
  return new Blob([ab], { type: type })
}
function getAllChildElements(element) {
  let children = []
  for (const child of element.children) {
    children.push(child)
    children = children.concat(getAllChildElements(child))
  }
  return children
}
export function usePdf(fields) {
  const { fileAction } = useUpload()

  function createPdf() {
    // 创建一个新的PDF文档
    return new jsPDF({
      orientation: 'portrait',
      unit: 'pt',
      format: [widthPt, heightPt],
    })
  }

  async function generatePdf(textareaRef) {
    const desiredDpi = 96
    const scaleFactor = desiredDpi / 96
    // 创建 textareaRef 的副本
    const clonedTextareaRef = textareaRef.cloneNode(true)
    clonedTextareaRef.className = 'contractNew'
    document.querySelector('.template-box').appendChild(clonedTextareaRef)
    // 获取所有子元素并将字体颜色设置为黑色
    const childElements = getAllChildElements(clonedTextareaRef)
    childElements.forEach((e) => {
      const field = fields.value.forEach(
        (v) => v.label === e.getAttribute('data-label'),
      )
      if (field && field.sealFlag) {
        e.style.opacity = '0'
      } else {
        // e.style['min-width'] = '30px'
        e.style.color = 'rgba(0,0,0,0.85)'
        if (e.style['border-bottom-color']) {
          // e.style.paddingBottom = '3px'
          // e.style.boxSizing = 'border-box'
        }
        e.style['border-color'] = 'rgba(0,0,0,0.85)'
        e.style['background-color'] = '#fff'
      }
    })

    // console.log(fields)
    return html2Canvas(clonedTextareaRef, {
      useCORS: true,
      scale: scaleFactor,
    }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png')
      const pdf = createPdf()
      // 理论上的大小 800px x 1131px
      const imgWidth = canvas.width
      const imgHeight = (1131 / 800) * canvas.width
      const imgAllHeight = canvas.height
      // 实际的页面宽高
      const pageWidth = pdf.internal.pageSize.getWidth() // 600
      const pageHeight = pdf.internal.pageSize.getHeight() // 848
      const pageAllHeight = (pageHeight / imgHeight) * imgAllHeight
      const totalPages = Math.ceil(pageAllHeight / pageHeight)

      for (let i = 1; i <= totalPages; i++) {
        const position = (i - 1) * -pageHeight
        if (i > 1) {
          pdf.addPage()
        }
        pdf.addImage(imgData, 'PNG', 0, position, pageWidth, pageAllHeight)
      }
      fields.value.forEach((e) => {
        const res = getAllChildElements(textareaRef).find(
          (v) => v.getAttribute('data-label') === e.label,
        )
        Object.assign(e, {
          pageWidth,
          pageHeight,
          imgHeight,
          totalPages,
          imgWidth,
        })
        if (res) {
          const left = res.offsetLeft
          const top = res.offsetTop
          e.pageNumber = Math.ceil(top / imgHeight)
          //@ts-ignore
          if (e.pageNumber === 1) {
            e.top = top % imgHeight
          } else {
            e.top = top % imgHeight
          }
          //@ts-ignore
          e.left = left
          e.size = JSON.stringify([
            {
              left: e.left,
              top: e.top,
            },
          ])
        }

        fields.value.forEach((e, i, arr) => {
          /**
           * fix 此处代码后端要求这么做：：：：：：：：：：：start
           */
          const codeJIA = userInfoEnum
            .filter((e) => e.role === 1)
            .map((e) => e.code)
          const codeYI = userInfoEnum
            .filter((e) => e.role === 2)
            .map((e) => e.code)
          const codeProxy = userInfoEnum
            .filter((e) => e.role === 3)
            .map((e) => e.code)
          // 获取人数
          const num = JSON.parse(e.value || '[{}]').length

          if (codeJIA.includes(e.code)) {
            // code 131是甲方签章
            const res = arr.find((e) => e.code === 131)
            const initTop = res.top
            e.size = JSON.stringify(
              Array.from(new Array(num)).map((e, i) => ({
                left: res.left + 80,
                top: initTop + 60 + i * 40,
              })),
            )
            if (
              typeof e.pageNumber === 'number' &&
              res.pageNumber !== null &&
              res.pageNumber !== undefined
            ) {
              e.pageNumber = res.pageNumber
                .toString()
                .repeat(num)
                .split('')
                .join(',')
            }
          }
          if (codeYI.includes(e.code)) {
            // code 136是乙方签章
            const res = arr.find((e) => e.code === 136)
            const initTop = res.top
            e.size = JSON.stringify(
              Array.from(new Array(num)).map((e, i) => ({
                left: res.left + 80,
                top: initTop + 60 + i * 40,
              })),
            )
            if (
              typeof e.pageNumber === 'number' &&
              res.pageNumber !== null &&
              res.pageNumber !== undefined
            ) {
              e.pageNumber = res.pageNumber
                .toString()
                .repeat(num)
                .split('')
                .join(',')
            }
          }
          if (
            codeProxy.includes(e.code) &&
            e.value !== '[]' &&
            e.value !== '' &&
            e.value !== null
          ) {
            // code 140是代理人签章
            const res = arr.find((e) => e.code === 140)
            const initTop = res.top
            e.size = JSON.stringify(
              Array.from(new Array(num)).map((e, i) => ({
                left: res.left + 80,
                top: initTop + 60 + i * 40,
              })),
            )
            if (
              typeof e.pageNumber === 'number' &&
              res.pageNumber !== null &&
              res.pageNumber !== undefined
            ) {
              e.pageNumber = res.pageNumber
                .toString()
                .repeat(num)
                .split('')
                .join(',')
            }
          }

          /**
           * fix 此处代码后端要求这么做：：：：：：：：：：：end
           */
        })
        console.log('🚀 ~ file: usePdf.ts:175 ~ newArray ~ left:', fields)
      })
      const pdfData = pdf.output('datauristring')
      const pdfBlob = base64ToBlob(pdfData, 'application/pdf')
      const formData = new FormData()
      formData.append('files', pdfBlob, 'my-pdf-file.pdf')
      formData.append('fileType', 'second_deal')
      document.querySelector('.template-box').removeChild(clonedTextareaRef)

      return http.request('post', fileAction, {
        data: formData,
        timeout: 600000,
        headers: { 'Content-Type': 'multipart/form-data' },
      })
    })
  }
  return {
    generatePdf,
    fields,
  }
}
