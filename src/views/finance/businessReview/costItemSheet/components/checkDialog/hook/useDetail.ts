import {
  vouchersCheckCostsById,
  vouchersCheckCostsDetail,
  vouchersCheckCostsPass,
} from '@/api/finance/businessCheck'
import { successMessage } from '@/utils/message'

interface StatusItem {
  recordId: string
  operateType: number
  operateTypeName: string
  operateUserName: string
  operateDeptName: string
  operateDate: string
  failReason: string
  bankInfo: string
  version: string
  voucherWaters: any[]
}
export function useDetail(props: any, emits: any) {
  const state = reactive({
    status: [] as StatusItem[],
    costSnapshotVO: {
      id: '',
      businessId: '',
      dealId: '',
      voucherCode: '',
      totalAmount: '',
      remark: '',
      details: [],
      voucherStatus: '' as unknown as number,
      voucherStatusName: '',
    },
    dealCode: '',
    countVoucherBusiness: '',
    businessVoucherCode: '',
    details: [] as any[],
    costDetails: [] as any[],
  })

  async function getDetail() {
    const res: any = await vouchersCheckCostsDetail(props.row)
    const res2: any = await vouchersCheckCostsById(props.row)
    Object.assign(state, res.data)
    Object.assign(state, res2.data)
  }

  async function passHandle() {
    await vouchersCheckCostsPass(props.row)
    successMessage('审核成功')
    emits('close')
    emits('search')
  }
  async function rejectHandle() {
    emits('close')
    emits('search')
  }

  return {
    state,

    getDetail,

    passHandle,
    rejectHandle,
  }
}
