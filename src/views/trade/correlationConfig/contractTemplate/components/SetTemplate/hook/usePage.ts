/*
 * @Description: 模板配置
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-01-30 10:59:40
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-17 10:47:46
 */
import useDialog from '@/hook/useDialog'
import jsPDF from 'jspdf'

import html2Canvas from 'html2canvas'
import { errorMessage, successMessage } from '@/utils/message'
import {
  templateConfigDetail,
  templateConfigSet,
  templateConfigUpdate,
} from '@/api/trade'
import { useTemplateContractStore } from '@/views/trade/correlationConfig/contractTemplate/store/useTemplateContractStore'
import { storeToRefs } from 'pinia'
import useUpload from '@/hook/useUpload'
import { http } from '@/utils/http'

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
export function usePage(props: any, emits: any, textareaRef: any) {
  const { token, fileAction, diyPath } = useUpload()
  const loading = ref()
  const { dialog, openDialog, closeDialog } = useDialog()
  const { setFields } = useTemplateContractStore()
  const { fields, currentConfigEl } = storeToRefs(useTemplateContractStore())

  const form = reactive({
    templateName: '',
    dealType: '',
    contractType: '',
    templateContent: '',
    id: undefined,
    version: undefined,
  })

  // 配置字段的锚点元素
  // const currentConfigElId = ref()

  async function onInit() {
    // 获取详情数据
    const res = await templateConfigDetail(props.data)
    Object.assign(form, res.data)
    setFields(res.data.fields)
    // 处理模板
    disposeTpl()
  }

  /**
   * @desc 处理元素的配置操作
   * 1.获取并解析元素中绑定的数据
   * 2.为元素绑定事件
   */
  async function disposeTpl() {
    await nextTick(() => {
      const $els = document.querySelectorAll('.HEZHONG')
      // 遍历模板生成的dom节点
      $els.forEach(($el: any) => {
        // 查询关联枚举中是否存在锚点字段
        // false-->如果不存在就生成一个关联数据保存在关联枚举中 并处理dom节点样式（必填）
        let bindValue = unref(fields).find(
          (e) => e.dataId === Number($el.dataset.id),
        )
        if (!bindValue) {
          $el.className += ' notChoose'
          // 生成的数据需要指定锚点的dataId
          bindValue = {
            label: $el.dataset.label,
            dataId: Number($el.dataset.id),
          }
          fields.value.push(bindValue)
        }

        $el.addEventListener(
          'click',
          () => {
            //  @ts-ignore 获取数据
            const row: any = unref(fields).find(
              (e) => e.dataId === Number($el.dataset.id),
            )
            // 点击标签选择模板
            openDialog('configColumn', row)
            currentConfigEl.value = $el
          },
          false,
        )
      })
    })
  }

  // 设置锚点字段
  async function setColumnComplete(row) {
    closeDialog('configColumn')
    // 处理数据
    const bindValue = unref(fields).find(
      (e) => e.dataId === Number(unref(currentConfigEl).dataset.id),
    )
    Object.assign(bindValue, row)
    // 处理元素
    currentConfigEl.value.dataset.label = row.label
    currentConfigEl.value.innerHTML = row.label
    currentConfigEl.value.className = currentConfigEl.value.className.replace(
      'notChoose',
      '',
    )

    const a = true
    if (a) {
      const left = currentConfigEl.value.offsetLeft
      const top = currentConfigEl.value.offsetTop
      //@ts-ignore
      // bindValue.top = (top % 1131) - 120
      //@ts-ignore
      // bindValue.left = left - 40
    }

    // 覆盖模板数据 (这是因为没有双向绑定机制 需要把绑定的数据添加到模板中必须重新覆盖)
    form.templateContent = unref(textareaRef).innerHTML

    // 重新绑定事件 (因为覆盖之后 事件绑定丢失了)
    await disposeTpl()
  }

  function onClose() {
    emits('close')
  }

  async function onComplete() {
    const flag = Array.from(document.querySelectorAll('.HEZHONG')).some((e) =>
      e.className.includes('notChoose'),
    )
    if (flag) {
      return errorMessage('有未设置的模板内容')
    }
    loading.value = true
    const res: any = await savePdf()
    await templateConfigSet({
      id: form.id,
      version: form.version,
      fields: unref(fields),
      templateContent: form.templateContent,
      pdfUrl: res.data[0],
    })
    loading.value = false
    successMessage('设置模板成功')
    emits('complete')
  }
  async function savePdf() {
    const desiredDpi = 96
    const scaleFactor = desiredDpi / 96

    return html2Canvas(textareaRef.value, {
      useCORS: true,
      scale: scaleFactor,
    }).then((canvas) => {
      console.log('Canvas width:', canvas.width)
      console.log('Canvas height:', canvas.height)

      const imgData = canvas.toDataURL('image/png') // 将Canvas转换为图片数据

      const pdf = new jsPDF('p', 'pt', [
        (800 * 72) / desiredDpi,
        (1131 * 72) / desiredDpi,
      ]) // 使用pt作为单位
      const pageWidth = pdf.internal.pageSize.getWidth()
      const pageHeight = pdf.internal.pageSize.getHeight()
      const imgWidth = canvas.width
      const imgHeight = canvas.height

      const ratio = imgWidth / imgHeight
      const newImgHeight = pageWidth / ratio
      let heightLeft = imgHeight

      let position = 0

      while (heightLeft >= 0) {
        pdf.addImage(imgData, 'PNG', 0, position, pageWidth, newImgHeight)
        heightLeft -= pageHeight
        position -= pageHeight
        if (heightLeft >= 0) {
          pdf.addPage()
        }
      }

      //@ts-ignore
      const totalPages = pdf.internal.getNumberOfPages()
      console.log(
        pageHeight,
        pageWidth,
        imgHeight,
        totalPages,
        imgWidth,
        pageWidth,
      )

      fields.value.forEach((e) => {
        Object.assign(e, {
          pageWidth,
          pageHeight,
          imgHeight,
          totalPages,
          imgWidth,
        })
        // 距离左边的百分比
        // e.left = e.top % 1131
      })
      console.log('🚀 ~ file: usePage.ts:151 ~ usePage ~ fields:', fields)

      const pdfData = pdf.output('datauristring')
      const pdfBlob = base64ToBlob(pdfData, 'application/pdf')
      const formData = new FormData()
      formData.append('files', pdfBlob, 'my-pdf-file.pdf')
      formData.append('fileType', 'second_deal')
      return http.request('post', fileAction, {
        data: formData,
        timeout: 600000,
        headers: { 'Content-Type': 'multipart/form-data' },
      })
    })
  }

  return {
    form,
    dialog,

    onInit,
    closeDialog,
    setColumnComplete,
    onClose,
    onComplete,
    loading,
  }
}
