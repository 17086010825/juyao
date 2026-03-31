/*
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-01-31 08:50:19
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-26 09:09:13
 */
import { errorMessage, successMessage } from '@/utils/message'
import useDialog from '@/hook/useDialog'
import { userInfoEnum } from './useEnum'
import {
  offlineSignSubmit,
  secondDealContractsContentSave,
  secondDealContractsDetail,
  secondDealContractsSbcdeimnostu,
} from '@/api/trade/Contracts'
import { templateConfigEnums } from '@/api/trade'
import { usePdf } from './usePdf'
import { deepClone } from '@/utils/common'

// 输入框默认样式
const inputDefaultStyle = {
  display: 'inline-block',
  color: '#409eff',
  ['border-bottom']: '1px solid #409eff',
  ['background-color']: 'transparent',
  outline: 'none',
  ['text-indent']: '.3rem',
}
// 输入框必填样式
const inputRequiredStyle = {
  ['background-color']: 'rgb(66, 185, 131)',
  color: '#fff',
}

export function useContract(pageQuery: {
  pageType: SecondHandTradeEditPageType
  contractId: string
}) {
  const { dialog, openDialog, closeDialog } = useDialog()
  const pageType = ref(pageQuery.pageType)
  // 合同
  const state = reactive({
    contractTemplateText: '', // 合同内容
    bindValueList: [] as BindValue[], //合同内容关联枚举
    id: pageQuery.contractId,
    version: 0,
    colEnum: [],
    detailAll: {},
  })
  // 线下签约form
  const offLineForm = reactive({
    uploadUrl: [],
    id: '',
  })

  const eleState = reactive({
    $allAnchors: [] as unknown as NodeListOf<HTMLElement>, // 获取所有模板中的锚点元素
  })

  const selectorState = reactive({
    INPUT_CLASS_NAME: 'HEZHONGINPUT', //所有的输入框类名
    contractNewId: 'contractNew', //合同内容盒子id
  })

  // 模板字段选择框
  const selectState = reactive({
    valueEnum: [],
    modelValue: '',
    title: '',
    $anchor: null,
    bindValue: null,
  })
  const fields = ref([])
  const { generatePdf, fields: fieldsList } = usePdf(fields)
  async function init(res?) {
    // 解析合同模板（原始模板）
    // if (pageType.value !== 'edit') {
    if (!res) {
      res = await secondDealContractsDetail({ id: state.id })
    }
    state.detailAll = res.data

    if (state.detailAll.draftMethod === 2) {
      offLineForm.uploadUrl = state.detailAll.uploadUrl
      return
    }

    fields.value = res.data.fields || []
    state.contractTemplateText = res.data.contractTemplateText ?? '' //合同内容
    state.bindValueList =
      JSON.parse(res.data.contractTemplateJson || '{}') ?? [] //合同内容关联枚举
    state.version = res.data.version
    // }

    await nextTick(() => {
      parseTemplate()
    })
  }

  // 设置样式
  function setStyle($el: HTMLElement, style) {
    for (const key in style) {
      $el.style[key] = style[key]
    }
  }

  // 解析合同模板（原始模板）
  async function parseTemplate() {
    // 获取所有的锚点
    eleState.$allAnchors = document.querySelectorAll('.HEZHONG')
    eleState.$allAnchors.forEach(($anchor) => {
      // todo
      // 处理锚点元素的逻辑
      disposeAnchor($anchor)
    })
  }

  // 处理每个锚点元素
  function disposeAnchor($anchor: HTMLElement) {
    const bindValue: BindValue = state.bindValueList.find(
      (e) => e.label === $anchor.dataset.label,
    ) as any
    // 清空锚点内容 (内容已经绑定到data-value自定义属性了 所以这个可以干掉 想要展示的时候再从自定义属性中取出来)
    $anchor.innerHTML = ''
    // @ts-ignore 清空锚点style（不需要）
    $anchor.style = ''
    // 生成对应输入框
    const $input = generateTextInput($anchor, bindValue)
    console.log(bindValue)
    $anchor.append($input)
    // 这里主要是处理审核页面的样式 对比原内容是否和当前的内容相等 不想等则设置对应的样式
    if (
      bindValue.changeValue !== bindValue.value &&
      bindValue.changeValue !== ''
    ) {
      $anchor
        .querySelectorAll('span, div, a, .input')
        .forEach((e: any) => (e.style.backgroundColor = '#e85f64'))
      $anchor.onclick = () => {
        openDialog('ChangeCheckDialog', bindValue)
      }
    }
  }
  // 生成文本输入框
  function generateTextInput($anchor: HTMLElement, bindValue: BindValue) {
    // 给输入框绑定唯一标识防止重复生成
    let $input = $anchor.querySelector(
      `.${selectorState.INPUT_CLASS_NAME}`,
    ) as HTMLElement
    if (!$input) {
      $input = document.createElement('span')
      $input.setAttribute('contenteditable', 'true')
      $input.className = selectorState.INPUT_CLASS_NAME
      $input.setAttribute('placeholder', bindValue.label) // 提示
      $input.innerHTML = bindValue.value
    }
    // 给输入框元素绑定数据(回显)---------------start
    if (bindValue.inputType === 'input' || !bindValue.inputType) {
      if ([0, 1, 2].includes(bindValue.signType)) {
        $input.setAttribute('contenteditable', 'false')
        $input.style['width'] = '1200px'
        // $input.style['border'] = '1px solid red'
        // 获取甲方/乙方信息中人数
        const nameData = fields.value.find((e) => {
          if (bindValue.signType === 0) {
            return userInfoEnum.some((v) => e.code === v.code && v.role === 1)
          } else if (bindValue.signType === 1) {
            return userInfoEnum.some((v) => e.code === v.code && v.role === 2)
          } else if (bindValue.signType === 2) {
            return userInfoEnum.some((v) => e.code === v.code && v.role === 3)
          }
        })
        if (nameData?.value) {
          JSON.parse(nameData.value || '[{}]').map((v) => {
            const $name = document.createElement('span')
            $name.innerHTML = bindValue.label + `: `
            const $el = document.createElement('span')
            const $br = document.createElement('br')
            $el.style.borderBottom = '1px solid #000'
            $el.style.padding = '0 20px'
            $el.style.lineHeight = '40px'
            $el.style.paddingBottom = '10px'
            $el.style.margin = '0 3px'
            $el.innerHTML = v.name
            $input.appendChild($br)
            $input.appendChild($name)
            $input.appendChild($el)
            // $el.style.color = '#fff'
          })
        }
      } else if (
        // 甲方信息/乙方信息/代理人信息
        userInfoEnum.map((e) => e.code).includes(bindValue.code as any)
      ) {
        while (
          $anchor.parentElement.nextElementSibling &&
          $anchor.parentElement.nextElementSibling.tagName === 'DIV'
        ) {
          $anchor.parentElement.parentElement.removeChild(
            $anchor.parentElement.nextElementSibling,
          )
        }
        setStyle($input, inputDefaultStyle) // 默认样式
        if (bindValue.flagRequired === 1) {
          $input.className += ' required'
          setStyle($input, inputRequiredStyle) // 必填样式
        } else {
          $input.className = $input.className.replace(/required/g, '')
        }
        //给输入框元素绑定数据(回显)---------------end
        $input.addEventListener(
          'click',
          () => {
            openMutipleInput($anchor, bindValue)
          },
          false,
        )
        $input.setAttribute('value', bindValue.value ?? '') // 输入内容
        $input.innerHTML = ''
        infoChange(JSON.parse(bindValue.value || '[]'), $anchor, $input)
      } else {
        setStyle($input, inputDefaultStyle) // 默认样式
        if (bindValue.flagRequired === 1) {
          $input.className += ' required'
          setStyle($input, inputRequiredStyle) // 必填样式
        } else {
          $input.className = $input.className.replace(/required/g, '')
        }
        $input.setAttribute('value', bindValue.value ?? '') // 输入内容
        //给输入框元素绑定数据(回显)---------------end

        // 给输入框绑定事件
        $input.addEventListener(
          'keyup',
          (e: any) => {
            // 给锚点元素绑定值数据
            setDataValue($anchor, { value: e.target.innerHTML } as BindValue)
            // 判断是否为空
            if (!e.target.innerHTML && bindValue.flagRequired === 1) {
              // @ts-ignore
              $anchor.querySelector(
                `.${selectorState.INPUT_CLASS_NAME}`,
              ).style.borderBottom = '1px solid red'
            } else {
              // @ts-ignore
              $anchor.querySelector(
                `.${selectorState.INPUT_CLASS_NAME}`,
              ).style.borderBottom = '1px solid #409eff'
            }
          },
          false,
        )
      }
    }
    if (bindValue.inputType === 'select') {
      setStyle($input, inputDefaultStyle) // 默认样式
      if (bindValue.flagRequired === 1) {
        $input.className += ' required'
        setStyle($input, inputRequiredStyle) // 必填样式
      } else {
        $input.className = $input.className.replace(/required/g, '')
      }
      $input.setAttribute('value', bindValue.value ?? '') // 输入内容
      //给输入框元素绑定数据(回显)---------------end
      $input.addEventListener(
        'click',
        () => {
          openSelectInput($anchor, bindValue)
        },
        false,
      )
    }

    return $input
  }
  // 打开输入框弹窗（多选）
  function openMutipleInput($anchor: HTMLElement, bindValue: BindValue) {
    // 存储当前anchor数据到state中
    selectState.modelValue = JSON.parse(
      bindValue.value || '[{"name":"","idCard":"","phone":""}]',
    )
    selectState.title = bindValue.label
    selectState.bindValue = bindValue
    selectState.$anchor = $anchor
    openDialog('multipleInput', selectState)
  }

  // 打开选择框
  function openSelectInput($anchor: HTMLElement, bindValue: BindValue) {
    // 存储当前anchor数据到state中
    selectState.modelValue = bindValue.value
    selectState.title = bindValue.label
    selectState.valueEnum = state.colEnum[bindValue.enumType]
    // console.log(state.colEnum, bindValue, `background: #222; color: #bada55`)
    selectState.$anchor = $anchor
    openDialog('selectColumnInput', selectState)
  }

  function selectComplete(value) {
    selectState.$anchor.querySelector('.HEZHONGINPUT').innerHTML = value
    state.bindValueList.find(
      (e) => e.label === selectState.$anchor.dataset.label,
    ).value = value
    closeDialog('selectColumnInput')
  }
  function closeSelect() {
    closeDialog('selectColumnInput')
  }

  function closeMultipleInput() {
    closeDialog('multipleInput')
  }
  function multipleInputComplete(data = []) {
    infoChange(data, selectState.$anchor)
    closeDialog('multipleInput')
  }
  // 重新赋值数据
  function setDataValue($anchor: HTMLElement, bindValue: BindValue) {
    // 先获取原本的data-value
    const preValue: BindValue = JSON.parse($anchor.dataset.value || '{}')
    state.bindValueList.forEach((e) => {
      if (e.label === $anchor.dataset.label) {
        Object.assign(e, bindValue)
      }
    })
  }

  // 处理甲方/乙方信息显示
  function infoChange(data, $anchor, $input?) {
    if (!$input) {
      $input = $anchor.querySelector('.HEZHONGINPUT')
    }
    const value = JSON.stringify(data)
    $input.innerHTML = ''
    if (!$input.previousElementSibling) {
      $anchor.prepend(document.createElement('br'))
    }
    data.forEach((e) => {
      const $div = document.createElement('div')
      const str = `
      ${e.name ? `姓名：${e.name}` : ''}
      ${e.idcard ? `身份证号${e.idcard}` : ''}
      ${e.idcardAddress ? `身份证地址：${e.idcardAddress}` : ''}
      ${e.address ? `现住址：${e.address}` : ''}
      ${e.workplace ? `工作单位：${e.workplace}` : ''}
      ${e.workplaceAddress ? `工作单位地址：${e.workplaceAddress}` : ''}
      ${e.phone ? `电话${e.phone}` : ''}

      `

      $div.innerHTML = str
      // $span.innerHTML = e.value
      $input.innerHTML += $div.innerHTML + '<br />'
      // $input.appendChild($div)
    })

    state.bindValueList.find((e) => e.label === $anchor.dataset.label).value =
      value
  }

  // 保存合同
  async function saveContract(textareaRef, cb) {
    await submitContract(textareaRef, secondDealContractsContentSave)
    cb()
  }

  // 校验输入框内容
  function validator() {
    let flag = true
    Array.from(eleState.$allAnchors).forEach(($anchor) => {
      console.log($anchor)
      // 没有mvvm 所以不能监听$anchor的data-value 只能监听input的内容
      const bindValue: BindValue = state.bindValueList.find(
        (e) => e.label === $anchor.dataset.label,
      ) as any
      const $input = $anchor.querySelector(`.${selectorState.INPUT_CLASS_NAME}`)
      if (!$input) {
        return
      }
      if (!$input.innerHTML && bindValue.flagRequired === 1) {
        // @ts-ignore
        $anchor.querySelector(
          `.${selectorState.INPUT_CLASS_NAME}`,
        ).style.borderBottom = '1px solid red'
        flag = false
      } else {
        // @ts-ignore
        $anchor.querySelector(
          `.${selectorState.INPUT_CLASS_NAME}`,
        ).style.borderBottom = '1px solid #409eff'
      }
    })
    return flag
  }

  async function submitContract(textareaRef, api?) {
    if (state.detailAll.draftMethod === 2) {
      await offlineSignSubmit({
        id: state.detailAll.id,
        uploadUrl: offLineForm.uploadUrl,
        version: state.detailAll.version,
      })
    } else {
      // 首先需要校验输入框
      const flag: boolean = validator()

      if (!flag) {
        errorMessage('请勾选必填项!')
        return
      }
      // 校验通过 生成最终内容
      const finalContent = document.querySelector(
        `#${selectorState.contractNewId}`,
      ).innerHTML
      state.contractTemplateText = finalContent
      const f = deepClone(state.bindValueList)
      const res: any = await generatePdf(textareaRef)

      await (api ? api : secondDealContractsSbcdeimnostu)({
        contractTemplateJson: JSON.stringify(state.bindValueList),
        contractTemplateText: state.contractTemplateText,
        id: state.id,
        version: state.version,
        fields: state.bindValueList.map((e, i) => {
          const res = {
            ...e,
            size: fieldsList.value[i].size,
            left: fieldsList.value[i].left,
            top: fieldsList.value[i].top,
          }
          if (typeof fieldsList.value[i].pageNumber === 'number') {
            res.pageNumber = fieldsList.value[i].pageNumber
          } else if (typeof fieldsList.value[i].pageNumber === 'string') {
            res.pageNumberValue = fieldsList.value[i].pageNumber
          }
          return res
        }),
        pdfUrl: res.data[0],
      })
    }

    successMessage('提交成功')
    pageType.value = 'preview'
    init()
  }

  // 无章打印
  async function printWithoutStampHandle(textareaRef) {
    const res: any = await generatePdf(textareaRef)
    window.open(res.data[0])
  }

  // 获取字段下拉枚举
  async function getColEnum() {
    const res: any = await templateConfigEnums()
    state.colEnum = res.data
  }

  return {
    ...toRefs(state),
    ...toRefs(eleState),
    pageType,

    init,
    saveContract,
    selectState,
    selectComplete,
    closeSelect,
    dialog,
    // changeTemplate,
    openDialog,
    closeDialog,
    submitContract,
    getColEnum,
    offLineForm,
    printWithoutStampHandle,
    closeMultipleInput,
    multipleInputComplete,
  }
}
