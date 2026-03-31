import { vouchersPaysPay } from '@/api/finance/reconciliationAndPayment'
import useBank from '@/hook/useBank'
import { successMessage } from '@/utils/message'

/**
 * @description 付款 （成本付款单，定金返还单，退款单，投资返还款单共用）
 */
export function usePayment(row: any) {
  const { bankCardInfo, getBankCardInfo } = useBank()
  // 成本付款单form
  const costPaymentFormData = reactive({
    costPaySnapshotVO: {
      voucherCode: '',
      totalAmount: '',
      details: [],
      name: '',
      bankInfo: '',
      bankCardNum: '',
      remark: '',
      fileUrls: [] as string[],
    },
  })
  // 定金返还单form
  const depositRefundFormData = reactive({
    depositReturnSnapshotVO: {
      totalAmount: '',
      voucherCode: '',
      depositReturnTypeName: '',
      returnSquareName: '',
      details: [],
      name: '',
      bankInfo: '',
      bankCardNum: '',
      remark: '',
      fileUrls: [] as string[],
    },
  })
  // 退款单form
  const refundFormData = reactive({
    refundSnapshotVO: {
      voucherCode: '',
      received: '',
      noReceived: '',
      details: [],
      name: '',
      bankInfo: '',
      bankCardNum: '',
      remark: '',
      fileUrls: [] as string[],
    },
  })
  const submitForm = reactive({
    payStatus: '' as any,
    bankId: '',
    voucherWater: '',
    bankInfo: '',
    failReason: '',
    dealId: row.dealId,
    id: row.id,
    version: row.version,
  })

  // 付款确认
  async function submitHandle() {
    await vouchersPaysPay(submitForm)
    successMessage('操作成功')
  }

  getBankCardInfo()
  return {
    costPaymentFormData,
    depositRefundFormData,
    refundFormData,

    submitForm,
    submitHandle,
    bankCardInfo,
  }
}
