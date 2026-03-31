/*
 * @Description: 二手房源-仅商圈style hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-30 14:13:30
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-02-02 14:07:06
 */
import type * as PermType from '@/views/backmanagement/perm/types'
import * as api from '@/api/backmanagement'

const useSecondStyle = (props, areaTreeRef, emits) => {
  const styleState = reactive({
    // 商圈树
    areaTree: [],
    // 所有
    all: false,
    // 本部门主营商圈数据
    selfStore: false,
    // 其它商圈数据
    customStoreArea: false,
    // 其它商圈数据默认勾选数据
    deptDefaultCheckedKeys: [],
    // 当前节点勾选的数据集合
    typeDatas: [],
  })

  const defaultTypeDatas = [
    {
      // 子类型：正常
      permDataType: 0,
      // 全部、本部门主营商圈 勾选数据
      dataPermTypes: [],
      // 其它商圈勾选数据
      permAreaCodes: [],
    },
  ]

  /**
   * 回显已勾选的数据
   */
  const fillTreeData = () => {
    const filterList = styleState.typeDatas.filter((v) => v.permDataType === 0) || []
    const activeTabData = filterList[0] || {}
    const dataPermTypes = activeTabData.dataPermTypes || []
    const permAreaCodes = activeTabData.permAreaCodes || []

    if (dataPermTypes.length) {
      // 回显：全部
      styleState.all = dataPermTypes.includes('all')

      // 本部门商圈数据反显
      styleState.selfStore = dataPermTypes.includes('our_store_area')

      // 其它商圈数据反显
      if (dataPermTypes.includes('custom_store_area')) {
        styleState.customStoreArea = true
        styleState.deptDefaultCheckedKeys = permAreaCodes
        if (areaTreeRef.value) areaTreeRef.value.setCheckedKeys(permAreaCodes)
      } else {
        styleState.customStoreArea = false
        areaTreeRef.value?.setCheckedKeys([])
      }
    } else {
      // 置空：所有
      styleState.all = false

      // 置空：本部门商圈
      styleState.selfStore = false

      // 置空：其它商圈
      styleState.customStoreArea = false

      // 置空：其它商圈勾选数据
      styleState.deptDefaultCheckedKeys = []
      areaTreeRef.value?.setCheckedKeys([])
    }
  }

  /**
   * 初始化默认勾选权限
   * @param {*} props
   */
  const initCheckedTree = () => {
    const typeDatas = props.activeNode?.typeDatas || []
    styleState.typeDatas = typeDatas.length === 0 ? defaultTypeDatas : typeDatas

    // 填充：已勾选树数据
    fillTreeData()

    emits('change', formatFormTree())
  }

  // 格式化保存参数
  const formatFormTree = () => {
    let dataPermTypes = []
    let permAreaCodes = []
    const findIndex = styleState.typeDatas.findIndex((v) => v.permDataType === 0)

    // 勾选本部门主营商圈
    if (styleState.selfStore) {
      dataPermTypes.push('our_store_area')
    }

    // 勾选其它商圈
    if (styleState.customStoreArea) {
      dataPermTypes.push('custom_store_area')
      if (areaTreeRef.value) {
        permAreaCodes = areaTreeRef.value?.getCheckedNodes().map((v) => v.code)
      } else {
        const filterData = styleState.typeDatas[findIndex] || {}
        permAreaCodes = filterData.permAreaCodes || []
      }
    }

    // 勾选全部
    if (styleState.all) {
      dataPermTypes = ['all']
      permAreaCodes = []
    }

    if (findIndex !== -1) {
      styleState.typeDatas[findIndex] = {
        // 子类型: 正常
        permDataType: 0,
        // 全部、本部门主营商圈 勾选数据
        dataPermTypes,
        // 其它商圈勾选数据
        permAreaCodes,
      }
    }

    return {
      // 菜单id
      permId: props.activeNode.id,
      // 菜单权限code
      permCode: props.activeNode.permCode,
      datePerms: styleState.typeDatas,
    }
  }

  /**
   * 若勾选全部，则取消勾选其它选项
   * @param {boolean} isChecked
   */
  const handleChangeAll = (isChecked: boolean) => {
    if (isChecked) {
      styleState.selfStore = false
      styleState.customStoreArea = false
    }
    emits('change', formatFormTree())
  }

  /**
   * 勾选其它商圈
   */
  const handleOtherClick = () => {
    // 勾选状态时，设置部门树默认勾选数据
    if (!styleState.customStoreArea) {
      // 若全部已勾选，则取消勾选全部
      if (styleState.all) styleState.all = false
    } else {
      // 取消勾选清空已勾选数据
      styleState.deptDefaultCheckedKeys = []
      areaTreeRef.value.setCheckedKeys([])
    }

    // 变更checkbox状态
    styleState.customStoreArea = !styleState.customStoreArea
    emits('change', formatFormTree())
  }

  /**
   * 勾选本部门主营商圈
   * @param {boolean} isChecked
   */
  const handleSelfStoreChecked = (isChecked: boolean) => {
    // 若全部已勾选，则取消勾选全部
    if (isChecked && styleState.all) styleState.all = false
    emits('change', formatFormTree())
  }

  // 部门树选中状态发生变化
  const handleDeptCheckChange = () => {
    emits('change', formatFormTree())
  }

  // 获取公共商圈树
  const requestAreaTree = async () => {
    const res: any = await api.permAreaList()
    styleState.areaTree = res.data || []
  }

  return {
    styleState,
    initCheckedTree,
    requestAreaTree,
    handleChangeAll,
    handleSelfStoreChecked,
    handleOtherClick,
    handleDeptCheckChange,
  }
}

export default useSecondStyle
