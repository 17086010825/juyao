<script setup lang="ts">
import {
  dealNewsCommissionsSave,
  dealNewsDetail,
} from '@/api/finance/invoicingCommission'
import useBank from '@/hook/useBank'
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
const { getBankCardInfo, bankCardInfo } = useBank()
const { initEnum, enumMap } = useEnum()
const formData = reactive({
  dealCode: '',
  businessCode: '',
  invoicedAmount: '',
  unsettleCommissionAmount: '',
  settledCommissionAmount: '',
  commissionAmount: '',
  collectPayMethod: '',
  cardNum: '',
  remarks: '',
  invoicesId: '',
  id: '',
})
function onClose() {
  emits('close')
}
const formRef = ref()
async function onComplete() {
  formRef.value.validate((flag) => {
    if (flag) {
      formData.invoicesId = formData.id
      formData.id = ''
      dealNewsCommissionsSave(formData).then(() => {
        emits('complete')
        emits('close')
        successMessage('操作成功')
      })
    }
  })
}
~(async () => {
  getBankCardInfo()
  initEnum()
  const res: any = await dealNewsDetail(props.row)
  Object.assign(formData, res.data)
})()
</script>

<template>
  <div>
    <el-dialog
      :model-value="true"
      :before-close="onClose"
      width="700px"
      title="结佣"
    >
      <el-form
        label-width="140px"
        class="px-30px"
        :model="formData"
        ref="formRef"
      >
        <el-row>
          <el-col :span="24">
            <el-form-item label="交易编号">
              {{ formData.dealCode }}
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="业务项目单据号">
              {{ formData.businessCode }}
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="已开发票">
              {{ formData.invoicedAmount }}
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="待结佣金额">
              {{ formData.unsettleCommissionAmount }}
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="已结佣金额">
              {{ formData.settledCommissionAmount }}
            </el-form-item>
          </el-col>
        </el-row>
        <div class="line" />
        <el-row>
          <el-col :span="24">
            <el-form-item
              label="结佣金额"
              prop="commissionAmount"
              :rules="[
                {
                  message: '请填写结佣金额',
                  trigger: 'change',
                  required: true,
                },
              ]"
            >
              <el-input
                placeholder=""
                v-model="formData.commissionAmount"
                v-number="2"
                ><template #append>元</template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item
              label="结算方式"
              prop="collectPayMethod"
              :rules="[
                {
                  message: '请选择结算方式',
                  trigger: 'change',
                  required: true,
                },
              ]"
            >
              <el-select
                placeholder="请选择结算方式"
                v-model="formData.collectPayMethod"
              >
                <el-option
                  v-for="item in enumMap['CollectPayMethodEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item
              label="银行卡信息"
              prop="cardNum"
              :rules="[
                {
                  message: '请选择银行卡信息',
                  trigger: 'change',
                  required: true,
                },
              ]"
            >
              <el-select
                placeholder="请选择银行卡信息"
                v-model="formData.cardNum"
              >
                <el-option
                  v-for="item in bankCardInfo"
                  :key="item.bankMsg"
                  :label="item.bankMsg"
                  :value="item.cardCode"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="备注">
          <el-input
            type="textarea"
            v-model="formData.remarks"
            place·holder="请填写备注"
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
