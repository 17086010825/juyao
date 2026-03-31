/*
 * @Description:  数据权限：新房平台
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-31 19:25:48
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-02-01 18:43:46
 */
import type { TabsPaneContext } from 'element-plus'
import type * as PermType from '@/views/backmanagement/perm/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/backmanagement'

const useNinthStyle = (props, buildingTreeRef, emits) => {
  const styleState = reactive({
    // 商户列表
    companyList: [],
    // 楼盘树
    buildingTree: [],
    // 所有
    all: false,
    // 商户
    customCompany: false,
    // 商户勾选数据
    permCompanyCodes: [],
    // 其它楼盘
    customNewHouse: false,
    // 其它楼盘数据默认勾选数据
    defaultBuildingChecked: [],
    // 当前节点勾选的数据集合
    typeDatas: [],
  })

  const defaultTypeDatas = [
    {
      // 子类型：正常
      permDataType: 0,
      // 全部、商户、其它楼盘 勾选数据
      dataPermTypes: [],
      // 勾选商户数据
      permCompanyCodes: [],
      // 勾选其它楼盘数据
      permNewHouseCodes: [],
    },
  ]

  /**
   * 回显已勾选的数据
   */
  const fillTreeData = () => {
    const filterList = styleState.typeDatas.filter((v) => v.permDataType === 0) || []
    const activeTabData = filterList[0] || {}
    const dataPermTypes = activeTabData.dataPermTypes || []
    const permCompanyCodes = activeTabData.permCompanyCodes || []
    const permNewHouseCodes = activeTabData.permNewHouseCodes || []

    if (dataPermTypes.length) {
      // 回显：全部
      styleState.all = dataPermTypes.includes('all')

      // 回显：商户勾选框
      if (dataPermTypes.includes('custom_company')) {
        styleState.customCompany = true
        styleState.permCompanyCodes = permCompanyCodes
      } else {
        styleState.customCompany = false
        styleState.permCompanyCodes = []
      }

      // 回显：其它楼盘数据
      if (dataPermTypes.includes('custom_new_house')) {
        styleState.customNewHouse = true
        styleState.defaultBuildingChecked = permNewHouseCodes
        buildingTreeRef.value?.setCheckedKeys(permNewHouseCodes)
      } else {
        styleState.customNewHouse = false
        buildingTreeRef.value?.setCheckedKeys([])
      }
    } else {
      // 置空：所有
      styleState.all = false

      // 置空：商户数据
      styleState.permCompanyCodes = []

      // 置空：其它楼盘数据
      styleState.customNewHouse = false
      styleState.defaultBuildingChecked = []
      buildingTreeRef.value?.setCheckedKeys([])
    }

    emits('change', formatFormTree())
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

  /**
   * 格式化保存参数
   * @return {*}
   */
  const formatFormTree = () => {
    let dataPermTypes = []
    let permCompanyCodes = []
    let permNewHouseCodes = []
    const findIndex = styleState.typeDatas.findIndex((v) => v.permDataType === 0)

    // 勾选商户数据
    if (styleState.customCompany) {
      dataPermTypes.push('custom_company')
      permCompanyCodes = styleState.permCompanyCodes || []
    }

    // 勾选其它楼盘数据
    if (styleState.customNewHouse) {
      dataPermTypes.push('custom_new_house')
      if (buildingTreeRef.value) {
        permNewHouseCodes = buildingTreeRef.value?.getCheckedNodes().map((v) => v.code)
      } else {
        const filterData = styleState.typeDatas[findIndex] || {}
        permNewHouseCodes = filterData.permNewHouseCodes || []
      }
    }

    // 勾选全部
    if (styleState.all) {
      dataPermTypes = ['all']
      permCompanyCodes = []
      permNewHouseCodes = []
    }

    if (findIndex !== -1) {
      styleState.typeDatas[findIndex] = {
        // 子类型: 正常
        permDataType: 0,
        // // 全部、商户、其它楼盘 勾选数据
        dataPermTypes,
        // 其他部门勾选数据
        permCompanyCodes,
        // 其它楼盘数据
        permNewHouseCodes,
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
      styleState.customCompany = false
      styleState.permCompanyCodes = []
      styleState.customNewHouse = false
      styleState.defaultBuildingChecked = []
    }
    emits('change', formatFormTree())
  }

  // 勾选商户开关checkbox
  const handleClickCompanyCheckbox = () => {
    // 勾选状态时，设置楼盘树默认勾选数据
    if (!styleState.customCompany) {
      // 若全部已勾选，则取消勾选全部
      if (styleState.all) styleState.all = false
    } else {
      // 取消勾选时,清空勾选数据
      styleState.permCompanyCodes = []
    }

    // 变更checkbox状态
    styleState.customCompany = !styleState.customCompany

    emits('change', formatFormTree())
  }

  // 勾选商户列表checkbox
  const handleCompanyChange = () => {
    emits('change', formatFormTree())
  }

  // 勾选其它楼盘数据
  const handleClickBuildingCheckbox = () => {
    // 勾选状态时，设置楼盘树默认勾选数据
    if (!styleState.customNewHouse) {
      // 若全部已勾选，则取消勾选全部
      if (styleState.all) styleState.all = false
    } else {
      // 取消勾选时,清空勾选数据
      styleState.defaultBuildingChecked = []
      buildingTreeRef.value.setCheckedKeys([])
    }

    // 变更checkbox状态
    styleState.customNewHouse = !styleState.customNewHouse

    emits('change', formatFormTree())
  }

  // 楼盘树选中状态发生变化
  const handleBuildingTreeChecked = () => {
    emits('change', formatFormTree())
  }

  // 获取商户列表
  const requestCompanyList = async () => {
    const res: any = await api.permCompanyList()
    styleState.companyList = res.data || []
  }

  // 获取楼盘树
  const requestBuildingTree = async () => {
    const res: any = await api.permBuildingList()
    styleState.buildingTree = res.data || []
  }

  return {
    styleState,
    initCheckedTree,
    requestCompanyList,
    requestBuildingTree,
    handleChangeAll,
    handleClickBuildingCheckbox,
    handleBuildingTreeChecked,
    handleCompanyChange,
    handleClickCompanyCheckbox,
  }
}

export default useNinthStyle
