/*
 * @Description: 人事档案编辑
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-21 13:41:36
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-09 13:15:48
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/personnel'
import * as commonApi from '@/api/common'
import type * as ArchivesType from '../types'
import type { TabsPaneContext } from 'element-plus'
import useEnum from '@/hook/useEnum'

const { initEnum, initBankEnum, enumMap } = useEnum()

export const useEditArchivesStore = defineStore('editArchivesStore', () => {
  const editArchivesState = reactive({
    activeTab: 'UserInfo',
    bankBranchEnums: [] as EnumType[],
    proveList: [],
  })

  // 证明材料
  const proveDialogState = reactive({
    id: null,
    visible: false,
  })

  function handleTabClick(tab: TabsPaneContext) {
    editArchivesState.activeTab = `${tab.paneName}`
  }

  function openUploadProveDialog(id: string) {
    proveDialogState.id = id
    proveDialogState.visible = true
  }

  function closeUploadProveDialog(emits) {
    emits('close')
  }

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
    await initBankEnum()
  }

  /**
   * 获取:人事档案用户信息
   * @param {string} id
   * @return {*}
   */
  const requestArchivesUserInfo = async (id: string) => {
    const res: any = await api.getArchivesUserInfo(id)
    return res.data || {}
  }

  /**
   *
   * 更新:人事档案用户信息
   * @param {string} id
   * @param {ArchivesType.UserInfoForm} form
   */
  const requestUpdateUserInfo = async (id: string, form: ArchivesType.UserInfoForm) => {
    await api.updateArchivesUserInfo(id, form)
  }

  /**
   * 获取:人事档案个人信息
   * @param {string} id
   * @return {*}
   */
  const requestArchivesPersonal = async (id: string) => {
    const res: any = await api.getArchivesPersonal(id)
    return res.data || {}
  }

  /**
   * 更新:人事档案个人信息
   * @param {string} id
   * @param {ArchivesType.PersonalForm} form
   */
  const requestUpdatePersonal = async (id: string, form: ArchivesType.PersonalForm) => {
    await api.updatePersonal(id, form)
  }

  /**
   * 获取:人事档案工作信息
   * @param {string} id
   */
  const requestArchivesJobInfo = async (id: string) => {
    const res: any = await api.getArchivesJobInfo(id)
    return res.data || {}
  }

  /**
   * 更新:人事档案工作信息
   * @param {string} id
   * @param {ArchivesType.JobInfoForm} form
   */
  const requestUpdateJobInfo = async (id: string, form: ArchivesType.JobInfoForm) => {
    await api.updateUpdateJobInfo(id, form)
  }

  /**
   * 获取:人事档案合同信息
   * @param {string} id
   */
  const requestArchivesContract = async (id: string) => {
    const res: any = await api.getArchivesContract(id)
    return res.data || {}
  }

  /**
   * 更新:人事档案合同信息
   * @param {string} id
   * @param {ArchivesType.ContractForm} form
   */
  const requestUpdateContract = async (id: string, form: ArchivesType.ContractForm) => {
    await api.updateArchivesContract(id, form)
  }

  /**
   * 获取:人事档案社保信息
   * @param {string} id
   * @return {*}
   */
  const requestArchivesSocial = async (id: string) => {
    const res: any = await api.getArchivesSocial(id)
    return res.data || {}
  }

  /**
   * 更新:人事档案社保信息
   * @param {string} id
   * @param {ArchivesType.SocialForm} form
   */
  const requestUpdateSocial = async (id: string, form: ArchivesType.SocialForm) => {
    await api.updateArchivesSocial(id, form)
  }

  /**
   * 获取:人事档案工作经历信息
   * @param {string} id
   */
  const requestArchivesExperience = async (id: string) => {
    const res: any = await api.getArchivesExperience(id)
    return res.data || {}
  }

  /**
   * 更新:人事档案工作经历信息
   * @param {string} id
   * @param {ArchivesType.ExperienceForm} form
   */
  const requestUpdateExperience = async (id: string, form: ArchivesType.ExperienceForm) => {
    await api.updateArchivesExperience(id, form)
  }

  /**
   * 获取:人事档案证明材料
   * @param {string} id
   * @return {*}
   */
  const getProveList = async (id: string) => {
    const res: any = await api.getArchivesProve(id)
    editArchivesState.proveList = (res.data || {}).proves || []
  }

  /**
   * 新增:人事档案证明材料
   * @param {string} id
   * @param {ArchivesType.UploadProveDialogForm} form
   */
  const requestSaveArchivesProve = async (id: string, form: ArchivesType.UploadProveDialogForm, emits) => {
    await api.saveArchivesProve(id, form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  /**
   * 删除:人事档案证明材料
   * @param {string} proveId
   * @param {number} version
   */
  const requestDeleteProve = async (proveId: string, version: number) => {
    await api.deleteArchivesProve(proveId, version)
  }

  /**
   *  获取:人事档案银行卡信息
   * @param {string} id
   * @return {*}
   */
  const requestArchivesBankCard = async (id: string) => {
    const res: any = await api.getArchivesBankCard(id)
    return res.data || {}
  }

  /**
   * 更新:人事档案银行卡信息
   * @param {string} id
   * @param {ArchivesType.BankCardForm} form
   */
  const requestUpdateBankCard = async (id: string, form: ArchivesType.BankCardForm) => {
    await api.updateArchivesBankCard(id, form)
  }

  /**
   * 获取:人事档案银行卡信息-银行分支
   * @param {string} bankId
   */
  const requestBankBranchList = async (bankId: string) => {
    const res: any = await commonApi.commonBankBranchEnums(bankId)
    editArchivesState.bankBranchEnums = (res.data || []).map((v) => ({ label: v.bankName, code: v.bankId }))
  }

  /**
   * 获取:人事档案紧急联系人
   * @param {string} id
   * @return {*}
   */
  const requestArchivesEmergency = async (id: string) => {
    const res: any = await api.getArchivesEmergency(id)
    return res.data || {}
  }

  /**
   * 更新:人事档案紧急联系人
   * @param {string} id
   * @param {ArchivesType.EmergencyForm} form
   */
  const requestUpdateEmergency = async (id: string, form: ArchivesType.EmergencyForm) => {
    await api.updateArchivesEmergency(id, form)
  }

  /**
   * 获取:人事档案家庭信息
   * @param {string} id
   * @return {*}
   */
  const requestArchivesFamily = async (id: string) => {
    const res: any = await api.getArchivesFamily(id)
    return res.data || {}
  }

  /**
   * 更新:人事档案家庭信息
   * @param {string} id
   * @param {ArchivesType.FamilyForm} form
   */
  const requestUpdateFamily = async (id: string, form: ArchivesType.FamilyForm) => {
    await api.updateArchivesFamily(id, form)
  }

  return {
    editArchivesState,
    initEnums,
    getProveList,
    enumMap,
    proveDialogState,
    handleTabClick,
    openUploadProveDialog,
    closeUploadProveDialog,
    requestArchivesUserInfo,
    requestUpdateUserInfo,
    requestArchivesPersonal,
    requestUpdatePersonal,
    requestArchivesJobInfo,
    requestUpdateJobInfo,
    requestArchivesContract,
    requestUpdateContract,
    requestArchivesSocial,
    requestUpdateSocial,
    requestArchivesExperience,
    requestUpdateExperience,
    requestSaveArchivesProve,
    requestDeleteProve,
    requestArchivesBankCard,
    requestUpdateBankCard,
    requestArchivesEmergency,
    requestUpdateEmergency,
    requestArchivesFamily,
    requestUpdateFamily,
    requestBankBranchList,
  }
})
