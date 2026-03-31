<script setup lang="ts">
import {
  dealNewsCommissionsDetial,
  dealNewsCommissionsUpdate,
} from '@/api/finance/invoicingCommission'
import { successMessage } from '@/utils/message'

const props = defineProps({
  row: {
    type: Object,
    default() {
      return {}
    },
  },
  type: {
    type: String,
    default: '',
  },
})
const emits = defineEmits(['close', 'complete'])
const formData = reactive({
  dealCode: '',
  businessCode: '',
  totalAmount: '',
  unsettleCommissionAmount: '',
  storeCommissionAmount: '',
  companyCommissionAmount: '',
})
function onClose() {
  emits('close')
}
const formRef = ref()
function onComplete() {
  formRef.value.validate((flag) => {
    if (flag) {
      dealNewsCommissionsUpdate(formData).then(() => {
        emits('complete')
        emits('close')
        successMessage('操作成功')
      })
    }
  })
}

dealNewsCommissionsDetial(props.row).then((res: any) => {
  Object.assign(formData, res.data)
})
</script>

<template>
  <div>
    <el-dialog
      :model-value="true"
      :before-close="onClose"
      width="700px"
      title="分佣"
    >
      <el-form
        label-width="140px"
        class="px-30px"
        ref="formRef"
        :model="formData"
      >
        <el-row>
          <el-col :span="12">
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
            <el-form-item label="总佣金">
              {{ formData.totalAmount }}
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="待分佣金额">
              {{ formData.unsettleCommissionAmount }}
            </el-form-item>
          </el-col>
        </el-row>
        <div class="line" />

        <el-row>
          <el-col :span="12">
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
                :disabled="props.type === 'see'"
                placeholder="请填写门店佣金"
                v-model="formData.storeCommissionAmount"
              >
                <template #append>元</template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item
              label="公司佣金"
              prop="companyCommissionAmount"
              :rules="[
                {
                  message: '请填写公司佣金',
                  trigger: 'change',
                  required: true,
                },
              ]"
            >
              <el-input
                :disabled="props.type === 'see'"
                placeholder="请填写公司佣金"
                v-model="formData.companyCommissionAmount"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <footer v-if="props.type !== 'see'" class="flex justify-center py-40px">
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
