/*
 * @Description: 新增/修改模板 逻辑
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-01-30 15:22:31
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-07 11:28:10
 */
import {
  templateConfigDetail,
  templateConfigSave,
  templateConfigUpdate,
} from '@/api/trade'
import { errorMessage } from '@/utils/message'
import { useTemplateContractStore } from '@/views/trade/correlationConfig/contractTemplate/store/useTemplateContractStore'
import { storeToRefs } from 'pinia'
export function useSave(props: any, emits, formRef) {
  const { setFields } = useTemplateContractStore()
  const { fields } = storeToRefs(useTemplateContractStore())
  const form = reactive({
    templateName: '',
    dealType: '',
    contractType: '',
    templateContent: '',
    id: undefined,
    version: undefined,
    fields: [],
  })

  const isReady = ref(false)

  async function onInit() {
    if (props.type === 'edit') {
      form.id = props.data.id
      const res: any = await templateConfigDetail(props.data)
      // 转换数据
      const {
        templateName,
        dealType,
        contractType,
        templateContent: tplText,
        fields,
        version,
      } = res.data
      let templateContent = tplText
      const parser = new DOMParser()
      const htmlDoc = parser.parseFromString(templateContent, 'text/html')
      const spans: any = htmlDoc.querySelectorAll('span.HEZHONG')

      for (const span of spans) {
        span.dataset.label = span.innerHTML
        span.style = `color: #409eff;border-bottom: 1px solid #409eff;`
      }
      const serializer = new XMLSerializer()
      templateContent = serializer.serializeToString(htmlDoc.body)

      form.templateContent = templateContent
        .replace(/<body.*?>/, '')
        .replace('</body.*?>', '')
      form.templateName = templateName
      form.dealType = dealType
      form.contractType = contractType
      form.version = version
      setFields(fields)
    }
    isReady.value = true
  }

  // 关闭
  function onClose() {
    emits('close')
  }

  // 保存
  function onComplete() {
    if (form.templateContent.trim() === '') {
      return errorMessage('请输入模板内容')
    }
    unref(formRef).validate((flag) => {
      if (flag) {
        // 保存模板
        disposeTpl()
        form.fields = unref(fields)
        if (props.type === 'edit') {
          templateConfigUpdate(form).then(() => {
            emits('complete')
          })
        } else {
          templateConfigSave(form).then(() => {
            emits('complete')
          })
        }
      }
    })
  }

  function disposeTpl() {
    // 将a标签替换为span标签并绑定data-label
    let str = form.templateContent
      .replace(/<a/g, '<span')
      .replace(/<\/a>/g, '</span>')
    const parser = new DOMParser()
    const htmlDoc = parser.parseFromString(str, 'text/html')
    const spans: any = htmlDoc.querySelectorAll('span.HEZHONG')

    for (const span of spans) {
      span.dataset.label = span.innerHTML
      if (!span.dataset.id) {
        span.dataset.id = (
          Math.max(
            ...Array.from(spans)
              .map((e: any) => Number(e.dataset.id || ''))
              .concat(0),
          ) + 1
        ).toString()
      }
    }
    const serializer = new XMLSerializer()
    str = serializer.serializeToString(htmlDoc.body)
    form.templateContent = str
      .replace(/<body.*?>/, '')
      .replace('</body.*?>', '')

    // 提取数据
    const $doc = document.querySelector('iframe').contentWindow.document
    const $anchors = $doc.querySelectorAll('.HEZHONG') || []
    console.log(
      Array.from($anchors).map((e) => e),
      fields,
    )
    $anchors.forEach((e: any) => {
      const bindValue = unref(fields).find(
        (v) => v.dataId === Number(e.dataset.id),
      )
      // 如果label变了 需要删除对应的联系数据 并且更新dom节点
      if (bindValue && e.innerHTML !== bindValue.label) {
        // 更新节点
        e.dataset.label = e.innerHTML
        // 删除对应数据
        const i = unref(fields).findIndex(
          (v) => v.dataId === Number(e.dataset.id),
        )
        unref(fields).splice(i, 1)
      }
    })
  }

  return {
    form,
    onInit,
    onClose,
    onComplete,
    isReady,
  }
}
