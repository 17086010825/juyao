<script setup lang="ts">
import {
  dealNewsDetail,
  dealNewsInvoiceDetail,
  dealNewsInvoicesSave,
  dealNewsInvoiceSubjectsList,
  dealNewsInvoicesUpdate,
} from '@/api/finance/invoicingCommission'
import useEnum from '@/hook/useEnum'
import { successMessage } from '@/utils/message'
const props = defineProps({
  row: {
    type: Object,
    default() {
      return {}
    },
  },
  type: {
    type: String as PropType<'edit' | 'new'>,
    default: 'new',
  },
})
const emits = defineEmits(['close', 'complete'])
const { initEnum, enumMap } = useEnum()
const formData = reactive({
  commissionRate: '',
  othersideInvoiceCode: '',
  ourInvoiceCode: '',
  dealCode: '',
  businessCode: '',
  advancePayment: '',
  makerDate: '',
  invoiceType: '',
  storeTaxcostAmount: '',
  companyTaxcostAmount: '',
  sendingTime: '',
  notifierName: '',
  invoiceAmount: '',
  storeCommissionAmount: '',
  companyCommissionAmount: '',
  storeRateAmount: '',
  companyRateAmount: '',
  surplusInvoicedAmount: '',
  surplusSettledCommissionAmount: '',
  remarks: '',
  rate: '',
  ourInvoiceName: '',
  othersideInvoiceName: '',
  id: '',
  invoicesId: '',
})
const state = reactive({
  ourList: [],
  otherList: [],
})
function onClose() {
  emits('close')
}
const formRef = ref()
async function onComplete() {
  formRef.value.validate((flag) => {
    if (flag) {
      formData.ourInvoiceName = state.ourList.find(
        (e) => e.code === formData.ourInvoiceCode,
      )?.label
      formData.othersideInvoiceName = state.otherList.find(
        (e) => e.code === formData.ourInvoiceCode,
      )?.label
      console.log(
        '🚀 ~ file: InvoicingDialog.vue:69 ~ formRef.value.validate ~ new:',
        props.type,
      )
      if (props.type === 'new') {
        formData.invoicesId = formData.id
        formData.id = ''
      }
      const api =
        props.type === 'new' ? dealNewsInvoicesSave : dealNewsInvoicesUpdate
      api(formData).then(() => {
        emits('close')
        emits('complete')
        successMessage('操作成功')
      })
    }
  })
}
watchEffect(() => {
  formData.companyCommissionAmount =
    formData.invoiceAmount - formData.storeCommissionAmount
  formData.storeRateAmount =
    (formData.storeCommissionAmount / 100) * formData.commissionRate
  formData.companyRateAmount =
    (formData.companyCommissionAmount / 100) * formData.commissionRate
})
~(async () => {
  initEnum()
  // 我方开票主体
  dealNewsInvoiceSubjectsList({ type: 0 }).then((res: any) => {
    state.ourList = res.data?.map((e) => ({
      code: e.codeSubject,
      label: e.subjectName,
    }))
  })
  // 对方开票主体
  dealNewsInvoiceSubjectsList({ type: 1 }).then((res: any) => {
    state.otherList = res.data?.map((e) => ({
      code: e.codeSubject,
      label: e.subjectName,
    }))
  })
  if (props.type === 'edit') {
    const res: any = await dealNewsInvoiceDetail(props.row)
    Object.assign(formData, res.data)
  } else {
    const res: any = await dealNewsDetail(props.row)
    Object.assign(formData, res.data)
  }
})()
</script>

<template>
  <div>
    <el-dialog
      :model-value="true"
      :before-close="onClose"
      width="1200px"
      title="开发票"
    >
      <el-form
        label-width="140px"
        class="px-30px"
        ref="formRef"
        :model="formData"
      >
        <el-row>
          <el-col :span="8">
            <el-form-item label="交易编号">
              {{ formData.dealCode }}
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="业务项目单据号">
              {{ formData.businessCode }}
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="垫佣费">
              {{ formData.advancePayment }}
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="开票时间">
              {{ formData.makerDate }}
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="门店税金成本剩余">
              {{ formData.storeTaxcostAmount }}
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="公司税金成本剩余">
              {{ formData.companyTaxcostAmount }}
            </el-form-item>
          </el-col>
        </el-row>
        <div class="line" />
        <el-row>
          <el-col :span="8">
            <el-form-item
              label="我方开票主体"
              prop="ourInvoiceCode"
              :rules="[
                {
                  message: '请选择我方开票主体',
                  trigger: 'change',
                  required: true,
                },
              ]"
            >
              <InputBox
                idKey="ourInvoiceCode"
                type="select"
                :options="state.ourList"
                :formData="formData"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              label="对方开票主体"
              prop="othersideInvoiceCode"
              :rules="[
                {
                  message: '请选择对方开票主体',
                  trigger: 'change',
                  required: true,
                },
              ]"
            >
              <InputBox
                idKey="othersideInvoiceCode"
                type="select"
                :options="state.otherList"
                :formData="formData"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              prop="invoiceType"
              label="发票类型"
              :rules="[
                {
                  message: '请选择发票类型',
                  trigger: 'change',
                  required: true,
                },
              ]"
            >
              <InputBox
                type="select"
                placeholder="请选择发票类型"
                :formData="formData"
                idKey="invoiceType"
                :options="enumMap['invoice_type']"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              label="税率"
              prop="rate"
              :rules="[
                {
                  message: '请选择税率',
                  trigger: 'change',
                  required: true,
                },
              ]"
            >
              <InputBox
                idKey="rate"
                type="select"
                :options="enumMap['invoices_rate']"
                :formData="formData"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="寄件时间">
              <el-date-picker
                placeholder="请选择寄件时间"
                type="datetime"
                v-model="formData.sendingTime"
                formatter="YYYY-MM-DD HH:mm:ss"
                value-format="YYYY-MM-DD HH:mm:ss"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="告知人">
              <el-input
                placeholder="请填写告知人"
                v-model="formData.notifierName"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <div class="line" />
        <el-row>
          <el-col :span="8">
            <el-form-item
              label="开票金额"
              prop="invoiceAmount"
              :rules="[
                {
                  message: '请填写开票金额',
                  trigger: 'change',
                  required: true,
                },
              ]"
            >
              <el-input
                v-number="2"
                :placeholder="`(温馨提示:开票金额≤${formData.surplusInvoicedAmount})`"
                v-model="formData.invoiceAmount"
                ><template #append>元</template></el-input
              >
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              label="门店佣金"
              prop="storeCommissionAmount"
              :rules="[
                {
                  message: '请填写门店佣金',
                  trigger: 'change',
                  required: true,
                },
              ]"
            >
              <el-input
                :placeholder="`(温馨提示:门店佣金≤${formData.surplusSettledCommissionAmount})`"
                v-model="formData.storeCommissionAmount"
                ><template #append>元</template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="公司佣金">
              {{ formData.companyCommissionAmount }}元
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="门店税金">
              {{ formData.storeRateAmount }}元
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="公司税金">
              {{ formData.companyRateAmount }}元
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="备注">
          <el-input
            v-model="formData.remarks"
            type="textarea"
            placeholder="请填写备注"
            maxlength="50"
          />
        </el-form-item>
      </el-form>
      <footer class="flex justify-center py-40px">
        <el-button type="" @click="onClose">取 消</el-button>
        <el-button type="primary" @click="onComplete">确 认</el-button>
      </footer>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss">
.line {
  border-bottom: 1px dashed #ccc;
  margin-bottom: 30px;
  margin-top: 10px;
}
</style>
