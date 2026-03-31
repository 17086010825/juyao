import {
  vouchersSnapshotDepositReturnDetail,
  vouchersDepositReturnsCheckAdoptPass,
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
    depositReturnSnapshotVO: {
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
    const res: any = await vouchersSnapshotDepositReturnDetail(props.row)
    Object.assign(state, res.data)
  }

  async function passHandle() {
    await vouchersDepositReturnsCheckAdoptPass(props.row)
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
