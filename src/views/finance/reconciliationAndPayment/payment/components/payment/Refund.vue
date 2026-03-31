<!--
 * @Description: 付款弹窗-退款单
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-06 14:15:02
-->
<script setup lang="ts">
import BillsCard from '@/components/Card/BillsCard.vue'
import { VouchersAhnopssstSnapshotRefundDetail } from '@/api/finance/reconciliationAndPayment'
import { usePayment } from './hook/usePament'
const enumMap = inject('enumMap')
const props = defineProps({
  row: {
    type: Object,
    required: true,
  },
})

const emits = defineEmits(['close', 'complete'])
const { refundFormData: formData, submitForm, submitHandle, bankCardInfo } = usePayment(props.row)
const formRef = ref()

function onClose() {
  emits('close')
}

function onComplete() {
  formRef.value.validate((flag) => {
    console.log(flag)
    if (!flag) return false
    submitHandle().then(() => {
      emits('close')
      emits('complete')
    })
  })
}

~(async () => {
  const res: any = await VouchersAhnopssstSnapshotRefundDetail(props.row)
  Object.assign(formData, res.data)
})()
</script>
<template>
  <div>
    <el-dialog width="1200" :title="'退款单'" :model-value="true" :before-close="onClose">
      <el-form label-width="100px" class="m-24px">
        <section class="mt-30px">
          <BillsCard
            :sub-title="`未收退款:${formData.refundSnapshotVO.noReceived}元 实际应退${formData.refundSnapshotVO.received}元 `"
            :title="`单据编号：${formData.refundSnapshotVO.voucherCode}`"
          >
            <template #default="{ headerStyle }">
              <div class="p-24px">
                <el-table :header-cell-style="headerStyle" border :data="formData.refundSnapshotVO.details ?? []">
                  <el-table-column label="项目类型" prop="projectTypeName" min-width="120" />
                  <el-table-column label="项目明细" prop="projectDetailName" min-width="120" />
                  <el-table-column label="应收金额(元)" prop="receivable" min-width="120" />
                  <el-table-column label="收款(元)" prop="received" min-width="120" />
                  <el-table-column label="未收退款(元)" prop="noReceivedRefund" min-width="120" />
                  <el-table-column label="已收退款(元)" prop="receivedRefund" min-width="120" />
                  <el-table-column label="欠款(元)" prop="arrears" />
                  <el-table-column label="未收退款金额(元)" prop="noReceivedAmount" />
                  <el-table-column label="已收退款金额(元)" prop="receivedAmount" />
                </el-table>
                <el-row class="pt-24px m-0">
                  <el-col class="flex" :span="8">
                    <el-form-item label="收款人姓名：">
                      <div class="value">{{ formData.refundSnapshotVO?.name }}</div>
                    </el-form-item>
                  </el-col>
                  <el-col class="flex" :span="8">
                    <el-form-item label="收款银行：">
                      <div class="value">{{ formData.refundSnapshotVO?.bankInfo }}</div>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8" class="flex">
                    <el-form-item label="银行卡号：">
                      <div class="value">{{ formData.refundSnapshotVO?.bankCardNum }}</div>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-form-item label="备注：">
                  <div class="value mb-15px">
                    {{ formData.refundSnapshotVO?.remark }}
                  </div>
                </el-form-item>
                <el-form-item label="证明材料">
                  <div class="flex flex-wrap gap-16px">
                    <el-image
                      v-for="item in formData.refundSnapshotVO?.fileUrls ?? []"
                      :key="item"
                      :src="item"
                      :preview-src-list="[item]"
                      class="w-120px h-90px"
                    />
                  </div>
                </el-form-item>
              </div>
            </template>
          </BillsCard>
        </section>
      </el-form>
      <el-form ref="formRef" :model="submitForm" class="m-24px" label-width="100px">
        <section class="mt-45px">
          <el-form-item
            label="付款情况:"
            prop="payStatus"
            :rules="[{ message: '请选择付款情况', trigger: 'change', required: true }]"
          >
            <el-radio-group v-model="submitForm.payStatus">
              <el-radio :label="item.code" :key="item.code" v-for="item in enumMap['VoucherPayStateEnum']">{{
                item.label
              }}</el-radio>
            </el-radio-group>
          </el-form-item>
          <template v-if="submitForm.payStatus === 11">
            <el-row>
              <el-col :span="8">
                <el-form-item
                  label="银行信息:"
                  prop="bankId"
                  :rules="[{ message: '请选择银行信息', trigger: 'change', required: true }]"
                >
                  <el-select placeholder="请选择银行信息，支持模糊搜索" v-model="submitForm.bankId">
                    <el-option v-for="item in bankCardInfo" :key="item.id" :label="item.bankMsg" :value="item.id" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                  label="流水号:"
                  prop="voucherWater"
                  :rules="[{ message: '请填写流水号', trigger: 'change', required: true }]"
                >
                  <el-input placeholder="请填写流水号" v-model="submitForm.voucherWater" />
                </el-form-item>
              </el-col>
            </el-row>
          </template>
          <template v-if="submitForm.payStatus === 12">
            <el-form-item
              prop="failReason"
              label="失败原因:"
              :rules="[{ message: '请输入失败原因', trigger: 'change', required: true }]"
            >
              <el-input maxlength="200" v-model="submitForm.failReason" type="textarea" placeholder="请输入失败原因" />
            </el-form-item>
          </template>
        </section>
        <footer class="footer flex justify-end">
          <el-button type="primary" @click="onComplete">提 交</el-button>
          <el-button type="" @click="onClose">取 消</el-button>
        </footer>
      </el-form>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss"></style>
