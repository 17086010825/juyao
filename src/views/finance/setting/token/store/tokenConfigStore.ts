/*
 * @Description: 金蝶凭证
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-23 08:08:50
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 20:32:43
 */
import type { Ref } from 'vue'
import { defineStore } from 'pinia'
import type { FormInstance } from 'element-plus'
import type { TabsPaneContext } from 'element-plus'
import type * as ConfigType from '@/views/finance/setting/token/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/finance/list'
import useEnum from '@/hook/useEnum'

const { initEnum, enumMap } = useEnum()
export const useTokenConfigStore = defineStore('tokenConfigStore', () => {
  const configState = reactive({
    /** 当前一级业务类型tab */
    activeTab: null,
    /** 当前一级业务类型tab */
    activeTabRow: null,
    /**正在编辑中 */
    isEditing: false,
    /** 一级业务类型list */
    businessTypeList: [],
    /** 科目list */
    accountList: [],
  })

  /** 表单配置 */
  const formState = reactive<ConfigType.TokenConfigForm>({
    id: null,
    list: [],
  })

  /**
   * 初始化下拉配置项
   */
  const initEnums = async () => {
    await initEnum()
  }

  /**
   * 格式化表单数据
   *
   * @param {*} val
   * @param {*} field
   * @param {*} index
   */
  const handleChange = async (val, field, index) => {
    const accountEnum = configState.accountList
    // 变更 科目名称
    if (field === 'accountStatus') {
      const findObj: any = accountEnum.find((v) => v.code === val) || {}
      // 设置科目状态
      formState.list[index].accountStatus = findObj.accountStatus
      const findFirstLevel =
        configState.businessTypeList.find(
          (v) => v.businessTypeCode === configState.activeTab,
        ) || {}

      const res: any = await api.getDimension({
        // 一级业务类型(传的是中文名)
        parentBusinessType: findFirstLevel.parentBusinessType,
        // 二级业务类型(传中文)
        businessType: formState.list[index].businessType,
        // 科目编码(传code)
        account: val,
      })
      const data = res.data || {}
      console.log(`%c data:`, `background: #222; color: #bada55`, data)

      // 设置 科目维度
      formState.list[index].isLockDimension = data.isLockDimension
      formState.list[index].setDimension = data.dimension
    }

    // 变更 启用状态
    if (field === 'isEnable') {
      formState.list[index].isEnable = val
    }
  }

  /**
   *
   * 切换tab
   * @param {TabsPaneContext} tab
   */
  const handleTabChange = (tab) => {
    configState.activeTab = tab
    const businessTypeList = configState.businessTypeList || []
    configState.activeTabRow =
      businessTypeList.find((v) => v.businessTypeCode === tab) || {}
    configState.isEditing = false
    getConfigListByBusinessType()
  }

  /**
   * 取消编辑状态
   */
  const handleCancelUpdate = () => {
    configState.isEditing = !configState.isEditing
  }

  /**
   * 开启编辑状态
   */
  const handleOpenEdit = () => {
    configState.isEditing = true
  }

  /**
   * 更新配置信息
   * @param {(FormInstance | undefined)} formEl
   * @param {*} emits
   */
  const submitForm = async (formEl: FormInstance | undefined) => {
    if (!formEl) return
    await formEl.validate(async (valid) => {
      if (valid) {
        formState.id = configState.activeTabRow.id
        console.log(`%c params:`, `background: #222; color: #bada55`, formState)
        await api.updateTokenConfig(formState)
        ElMessage.success('操作成功!')
        configState.isEditing = false
        getConfigListByBusinessType()
      }
    })
  }

  /**
   * 获取科目编码
   */
  const getAccountList = async () => {
    const res: any = await api.getAccountList()
    configState.accountList = (res.data || []).map((v) => ({
      ...v,
      label: v.fname,
      code: v.fnumber,
    }))
  }

  /**
   * 获取金蝶一级菜单（业务类型）
   */
  const getTokenBusinessType = async () => {
    const res: any = await api.getTokenConfigList()
    const data = res.data || []
    configState.businessTypeList = data
    configState.activeTab = (data[0] || {}).businessTypeCode
    configState.activeTabRow = data[0] || {}
  }

  /**
   * 根据一级code获取配置列表
   */
  const getConfigListByBusinessType = async () => {
    const res: any = await api.getConfigListByBusinessType(
      configState.activeTab,
    )
    formState.list = res.data || []
  }

  /**
   * 初始化
   */
  const init = async () => {
    initEnums()
    await getAccountList()
    await getTokenBusinessType()
    await getConfigListByBusinessType()
  }

  return {
    init,
    initEnums,
    configState,
    formState,
    enumMap,
    submitForm,
    handleChange,
    handleTabChange,
    handleOpenEdit,
    handleCancelUpdate,
  }
})
