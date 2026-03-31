/*
 * @Description: 数据权限：交易样式
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-31 18:19:07
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-02-01 15:45:07
 */
import type { TabsPaneContext } from 'element-plus'
import type * as PermType from '@/views/backmanagement/perm/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/backmanagement'

const useEighthStyle = (props, deptTreeRef, emits) => {
  const styleState = reactive({
    // 部门树
    deptTree: [],
    // 当前选中的tab
    activeTab: '',
    // 所有
    all: false,
    // 本人数据
    oneself: false,
    // 本部门数据
    selfStore: false,
    // 本部门勾选明细数据
    selfStoreSelected: null,
    // 其它部门数据
    customDept: false,
    // 其它部门数据默认勾选数据
    defaultCustomDept: [],
    // 当前节点勾选的数据集合
    typeDatas: [],
  })

  const defaultTypeDatas = [
    {
      // 子类型：交易创建人
      permDataType: 5,
      // 全部、本人、本部门、其他部门 勾选数据
      dataPermTypes: [],
      //勾选其它部门数据
      permDeptIds: [],
    },
    {
      // 子类型：业务项目单创建人
      permDataType: 6,
      // 全部、本人、本部门、其他部门 勾选数据
      dataPermTypes: [],
      //勾选其它部门数据
      permDeptIds: [],
    },
    {
      // 子类型：业务项目单分成人
      permDataType: 7,
      // 全部、本人、本部门、其他部门 勾选数据
      dataPermTypes: [],
      //勾选其它部门数据
      permDeptIds: [],
    },
  ]

  /**
   * 回显已勾选的数据
   */
  const fillTreeData = () => {
    const filterList = styleState.typeDatas.filter((v) => v.permDataType === +styleState.activeTab) || []
    const activeTabData = filterList[0] || {}
    const dataPermTypes = activeTabData.dataPermTypes || []
    const permDeptIds = activeTabData.permDeptIds || []

    if (dataPermTypes.length) {
      // 回显：全部
      styleState.all = dataPermTypes.includes('all')

      // 回显：本人数据
      styleState.oneself = dataPermTypes.includes('oneself')

      // 回显：本店数据(本店or本店及以下)
      if (dataPermTypes.includes('our_store') || dataPermTypes.includes('our_store_follow')) {
        styleState.selfStore = true
        styleState.selfStoreSelected = dataPermTypes.includes('our_store') ? 'our_store' : 'our_store_follow'
      } else {
        styleState.selfStore = false
        styleState.selfStoreSelected = null
      }

      // 回显：其它部门数据
      if (dataPermTypes.includes('custom_dept')) {
        styleState.customDept = true
        styleState.defaultCustomDept = permDeptIds
        if (deptTreeRef.value) {
          deptTreeRef.value.setCheckedKeys(permDeptIds)
        }
      } else {
        styleState.customDept = false
        styleState.defaultCustomDept = []
        deptTreeRef.value?.setCheckedKeys([])
      }
    } else {
      // 置空：所有
      styleState.all = false

      // 置空：本人数据
      styleState.oneself = false

      // 置空：本店数据(本店or本店及以下)
      styleState.selfStore = false
      styleState.selfStoreSelected = null

      // 置空：其它部门数据
      styleState.customDept = false
      styleState.defaultCustomDept = []
      deptTreeRef.value?.setCheckedKeys([])
    }
  }

  /**
   * 初始化默认勾选权限
   * @param {*} props
   */
  const initCheckedTree = () => {
    const typeDatas = props.activeNode?.typeDatas || []

    // 默认初始化第一个tab页（交易创建人）勾选数据
    styleState.activeTab = '5'
    styleState.typeDatas = typeDatas.length === 0 ? defaultTypeDatas : typeDatas

    // 填充：已勾选树数据
    fillTreeData()
    emits('change', formatFormTree())
  }

  /**
   * 切换tab数据
   * @param {TabsPaneContext} tab
   */
  const handleTabClick = (tab: TabsPaneContext) => {
    styleState.activeTab = `${tab.paneName}`

    // 填充：已勾选树数据
    fillTreeData()
  }

  /**
   * 格式化保存参数
   * @return {*}
   */
  const formatFormTree = () => {
    let dataPermTypes = []
    let permDeptIds = []
    const findIndex = styleState.typeDatas.findIndex((v) => v.permDataType === +styleState.activeTab)

    // 勾选本人数据
    if (styleState.oneself) {
      dataPermTypes.push('oneself')
    }

    // 勾选本部门数据
    if (styleState.selfStore) {
      dataPermTypes.push(styleState.selfStoreSelected)
    }

    // 勾选其它部门数据
    if (styleState.customDept) {
      dataPermTypes.push('custom_dept')
      if (deptTreeRef.value) {
        permDeptIds = deptTreeRef.value?.getCheckedNodes().map((v) => v.id)
      } else {
        const filterData = styleState.typeDatas[findIndex] || {}
        permDeptIds = filterData.permDeptIds || []
      }
    }

    // 勾选全部
    if (styleState.all) {
      dataPermTypes = ['all']
      permDeptIds = []
    }

    if (findIndex !== -1) {
      styleState.typeDatas[findIndex] = {
        // 子类型
        permDataType: +styleState.activeTab,
        // // 全部、本人、本部门、其他部门 勾选数据
        dataPermTypes,
        // 其他部门勾选数据
        permDeptIds,
      }
    }
    return {
      // 菜单id
      permId: props.activeNode.id,
      // 菜单权限code
      permCode: props.activeNode.permCode,
      // VO
      datePerms: styleState.typeDatas,
    }
  }

  /**
   * 若勾选全部，则取消勾选其它选项
   * @param {boolean} isChecked
   */
  const handleChangeAll = (isChecked: boolean) => {
    if (isChecked) {
      styleState.oneself = false
      styleState.selfStore = false
      styleState.selfStoreSelected = null
      styleState.customDept = false
      styleState.defaultCustomDept = []
    }
    emits('change', formatFormTree())
  }

  /**
   * 勾选本人数据
   * @param {boolean} isChecked
   */
  const handleChangeOneself = (isChecked: boolean) => {
    // 若全部已勾选，则取消勾选全部
    if (isChecked && styleState.all) styleState.all = false

    emits('change', formatFormTree())
  }

  /**
   * 勾选本部门数据
   * @param {boolean} isChecked
   */
  const handleSelfStoreChecked = (isChecked: boolean) => {
    // 若全部已勾选，则取消勾选全部
    if (isChecked && styleState.all) styleState.all = false

    // 默认勾选仅部门
    styleState.selfStoreSelected = isChecked ? 'our_store' : ''

    emits('change', formatFormTree())
  }

  // 本部门数据-明细变化
  const handleSelfStoreSelectedChange = () => {
    emits('change', formatFormTree())
  }

  // 勾选其它部门数据
  const handleClickDeptCheckbox = () => {
    // 勾选状态时，设置部门树默认勾选数据
    if (!styleState.customDept) {
      // 若全部已勾选，则取消勾选全部
      if (styleState.all) styleState.all = false
    } else {
      // 取消勾选时,清空勾选数据
      styleState.defaultCustomDept = []
      deptTreeRef.value.setCheckedKeys([])
    }

    // 变更checkbox状态
    styleState.customDept = !styleState.customDept

    emits('change', formatFormTree())
  }

  // 部门树选中状态发生变化
  const handleDeptTreeChecked = () => {
    emits('change', formatFormTree())
  }

  // 获取部门树
  const requestDeptTree = async () => {
    const res: any = await api.permDeptList()
    styleState.deptTree = res.data || []
  }

  return {
    styleState,
    handleTabClick,
    initCheckedTree,
    requestDeptTree,
    handleChangeAll,
    handleChangeOneself,
    handleSelfStoreChecked,
    handleClickDeptCheckbox,
    handleDeptTreeChecked,
    handleSelfStoreSelectedChange,
  }
}

export default useEighthStyle
