/*
 * @Description: 数据权限：二手房源-状态分页 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-31 11:16:57
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-02-01 16:02:26
 */
import type { TabsPaneContext } from 'element-plus'
import type * as PermType from '@/views/backmanagement/perm/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/backmanagement'

const useFifthStyle = (props, areaTreeRef, deptTreeRef, emits) => {
  const styleState = reactive({
    // 商圈树
    areaTree: [],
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
    // 本部门主营商圈数据
    ourStoreArea: false,
    // 其它商圈数据
    customStoreArea: false,
    // 其它商圈数据默认勾选数据
    defaultAreaChecked: [],
    // 当前节点勾选的数据集合
    typeDatas: [],
  })

  const defaultTypeDatas = [
    {
      // 子类型：公盘
      permDataType: 1,
      // 全部、本人、本部门、本部门主营商圈 勾选数据
      dataPermTypes: [],
      //勾选其它部门数据
      permDeptIds: [],
      // 其它商圈勾选数据
      permAreaCodes: [],
    },
    {
      // 子类型：私盘
      permDataType: 2,
      // 全部、本人、本部门、本部门主营商圈 勾选数据
      dataPermTypes: [],
      //勾选其它部门数据
      permDeptIds: [],
      // 其它商圈勾选数据
      permAreaCodes: [],
    },
    {
      // 子类型：我售
      permDataType: 3,
      // 全部、本人、本部门、本部门主营商圈 勾选数据
      dataPermTypes: [],
      //勾选其它部门数据
      permDeptIds: [],
      // 其它商圈勾选数据
      permAreaCodes: [],
    },
    {
      // 子类型：他售/暂缓/撤单
      permDataType: 4,
      // 全部、本人、本部门、本部门主营商圈 勾选数据
      dataPermTypes: [],
      //勾选其它部门数据
      permDeptIds: [],
      // 其它商圈勾选数据
      permAreaCodes: [],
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
    const permAreaCodes = activeTabData.permAreaCodes || []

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

      // 回显：本部门商圈数据
      styleState.ourStoreArea = dataPermTypes.includes('our_store_area')

      // 回显：其它商圈数据
      if (dataPermTypes.includes('custom_store_area')) {
        styleState.customStoreArea = true
        styleState.defaultAreaChecked = permAreaCodes
        if (areaTreeRef.value) areaTreeRef.value.setCheckedKeys(permAreaCodes)
      } else {
        styleState.customStoreArea = false
        styleState.defaultAreaChecked = []
        areaTreeRef.value?.setCheckedKeys([])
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

      // 置空：本部门商圈
      styleState.ourStoreArea = false

      // 置空：其它商圈
      styleState.customStoreArea = false
      styleState.defaultAreaChecked = []
      areaTreeRef.value?.setCheckedKeys([])
    }
  }

  /**
   * 初始化默认勾选权限
   * @param {*} props
   */
  const initCheckedTree = () => {
    const typeDatas = props.activeNode?.typeDatas || []

    // 默认初始化第一个tab页（公盘）勾选数据
    styleState.activeTab = '1'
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
      styleState.ourStoreArea = false
      styleState.customStoreArea = false
      styleState.defaultAreaChecked = []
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
  const handleDeptOtherClick = () => {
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

  /**
   * 勾选本部门主营商圈
   * @param {boolean} isChecked
   */
  const checkedOurStoreArea = (isChecked: boolean) => {
    // 若全部已勾选，则取消勾选全部
    if (isChecked && styleState.all) styleState.all = false

    emits('change', formatFormTree())
  }

  /**
   * 勾选其它商圈
   */
  const handleAreaOtherClick = () => {
    // 勾选状态时，设置商圈树默认勾选数据
    if (!styleState.customStoreArea) {
      // 若全部已勾选，则取消勾选全部
      if (styleState.all) styleState.all = false
    } else {
      // 取消勾选清空已勾选数据
      styleState.defaultAreaChecked = []
      areaTreeRef.value.setCheckedKeys([])
    }

    // 变更checkbox状态
    styleState.customStoreArea = !styleState.customStoreArea

    emits('change', formatFormTree())
  }

  /**
   * 商圈树选中状态发生变化
   */
  const handleAreaTreeChecked = () => {
    emits('change', formatFormTree())
  }

  /**
   * 格式化保存参数
   * @return {*}
   */
  const formatFormTree = () => {
    let dataPermTypes = []
    let permDeptIds = []
    let permAreaCodes = []
    const findIndex = styleState.typeDatas.findIndex((v) => v.permDataType === +styleState.activeTab)

    // 勾选本人数据
    if (styleState.oneself) {
      dataPermTypes.push('oneself')
    }

    // 勾选本部门数据
    if (styleState.selfStore) {
      dataPermTypes.push(styleState.selfStoreSelected)
    }

    console.log('deptTreeRef.value:::::', deptTreeRef.value)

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

    // 勾选本部门主营商圈
    if (styleState.ourStoreArea) {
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
      permDeptIds = []
      permAreaCodes = []
    }

    if (findIndex !== -1) {
      styleState.typeDatas[findIndex] = {
        // 子类型
        permDataType: +styleState.activeTab,
        // 全部、本人、本部门、本部门主营商圈 勾选数据
        dataPermTypes,
        // 其它部门数据
        permDeptIds,
        // 其它商圈勾选数据
        permAreaCodes,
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

  // 获取公共部门树
  const requestDeptTree = async () => {
    const res: any = await api.permDeptList()
    styleState.deptTree = res.data || []
  }

  /**
   * 获取商圈树
   */
  const requestAreaTree = async () => {
    const res: any = await api.permAreaList()
    styleState.areaTree = res.data || []
  }

  return {
    styleState,
    initCheckedTree,
    requestAreaTree,
    requestDeptTree,
    handleChangeAll,
    handleChangeOneself,
    handleAreaOtherClick,
    handleTabClick,
    handleDeptOtherClick,
    checkedOurStoreArea,
    handleSelfStoreChecked,
    handleAreaTreeChecked,
    handleDeptTreeChecked,
    handleSelfStoreSelectedChange,
  }
}

export default useFifthStyle
