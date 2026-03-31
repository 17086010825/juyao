import type { Ref } from 'vue'
import type * as GrantType from '@/views/personnel/setting/grantCondition/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/personnel'
import useEnum from '@/hook/useEnum'
import useRequired from '@/hook/useRequired'
import { leftAssign } from '@hz_org/utils'

const { initEnum, enumMap } = useEnum()
const { requiredForm } = useRequired()

const useGrantConfig = (dealType: GrantType.DealType) => {
  const nodeList = ref([])
  const defaultForm = () => {
    return {
      id: null,
      type: dealType,
      zjOnce: null,
      zjMortgage: null,
      zjFund: null,
      zjMix: null,
      zjDebt: null,
      zjReceipt: null,
      zjSales: null,
      zjLicensing: null,
      zjSchedule: null,
      jrOnce: null,
      jrMortgage: null,
      jrFund: null,
      jrMix: null,
      jrDebt: null,
      jrReceipt: null,
      jrSchedule: null,
      version: null,
    } as GrantType.WageConfigForm
  }

  const formState = reactive<GrantType.WageConfigForm>(defaultForm())

  /**
   * 初始化下拉配置项
   */
  async function initEnums() {
    await initEnum()
  }

  const handleCancel = () => {
    getConfigInfo()
  }

  // 更新配置系信息
  const submitForm = async (formRef) => {
    await formRef.validate(async (valid) => {
      if (valid) {
        await api.updateGrantConfig(dealType, formState)
        ElMessage.success('操作成功!')
        getConfigInfo()
      }
    })
  }

  /**
   * 查询流程节点
   */
  const getNodeList = async () => {
    const res: any = await api.grantNodeList(dealType)
    nodeList.value = res.data || []
  }

  /**
   * 获取交易配置信息
   */
  const getConfigInfo = async () => {
    const res: any = await api.getGrantConfig(dealType)
    const data = res.data || {}
    const template = defaultForm()
    const ruleData = data.ruleVO || {}
    const convertData = leftAssign(template, ruleData)
    Object.assign(formState, convertData)
    console.log(`%c formState:`, `background: #222; color: #bada55`, formState)
  }

  /**
   * 初始化
   */
  const init = async () => {
    initEnums()
    getNodeList()
    getConfigInfo()
  }

  return {
    init,
    requiredForm,
    formState,
    enumMap,
    nodeList,
    initEnums,
    submitForm,
    getConfigInfo,
    handleCancel,
  }
}

export default useGrantConfig
