<!--
 * @Description: 付款弹窗-成本付款单
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-06 14:15:02
-->
<script setup lang="ts">
import BillsCard from '@/components/Card/BillsCard.vue'
import { vouchersSnapshotCostPayDetail } from '@/api/finance/reconciliationAndPayment'
import { usePayment } from './hook/usePament'
const enumMap = inject('enumMap')
const props = defineProps({
  row: {
    type: Object,
    required: true,
  },
})

const emits = defineEmits(['close', 'complete'])
const {
  costPaymentFormData: formData,
  submitForm,
  submitHandle,
  bankCardInfo,
} = usePayment(props.row)
const formRef = ref()
const tableData = computed(() => {
  return formData.costPaySnapshotVO.details.flatMap(
    ({ voucherCode, detailDetails }) =>
      detailDetails.map((detail) => ({ ...detail, voucherCode })),
  )
})

function spanMethodhandle({ row, rowIndex, columnIndex }) {
  const list = tableData.value
  if (columnIndex === 0) {
    let i = rowIndex
    // 首行
    if (rowIndex === 0 || list[i - 1].voucherCode !== row.voucherCode) {
      while (i < list.length && list[i].voucherCode === row.voucherCode) {
        i++
      }
      return [i - rowIndex, 1]
    }
    // 要合并的行
    return [0, 1]
  }
  return [1, 1]
}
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
  const res: any = await vouchersSnapshotCostPayDetail(props.row)
  Object.assign(formData, res.data)
})()
</script>
<template>
  <div>
    <el-dialog
      width="1200"
      :title="'成本付款单'"
      :model-value="true"
      :before-close="onClose"
    >
      <el-form label-width="100px" class="m-24px">
        <section class="mt-30px">
          <BillsCard
            :sub-title="`合计:${formData.costPaySnapshotVO.totalAmount}元`"
            :title="`单据编号：${formData.costPaySnapshotVO?.voucherCode}`"
          >
            <template #default="{ headerStyle }">
              <div class="p-24px">
                <el-table
                  :header-cell-style="headerStyle"
                  border
                  :data="tableData"
                  :span-method="spanMethodhandle"
                >
                  <el-table-column
                    label="成本项目单号"
                    prop="voucherCode"
                    min-width="120"
                  />
                  <el-table-column label="项目类型" prop="projectTypeName" />
                  <el-table-column prop="expendTypeName" label="支出类型" />
                  <el-table-column prop="projectDetailName" label="支出明细" />
                  <el-table-column prop="costAmount" label="成本金额(元)" />
                  <el-table-column prop="paidAmount" label="已付金额(元)" />
                  <el-table-column prop="repayPayAmount" label="待付金额(元)" />
                  <el-table-column prop="amount" label="付款金额(元)" />
                </el-table>
                <el-row class="pt-24px m-0">
                  <el-col class="flex" :span="8">
                    <el-form-item label="收款人姓名：">
                      <div class="value">
                        {{ formData.costPaySnapshotVO?.name }}
                      </div>
                    </el-form-item>
                  </el-col>
                  <el-col class="flex" :span="8">
                    <el-form-item label="收款银行：">
                      <div class="value">
                        {{ formData.costPaySnapshotVO?.bankInfo }}
                      </div>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8" class="flex">
                    <el-form-item label="银行卡号：">
                      <div class="value">
                        {{ formData.costPaySnapshotVO?.bankCardNum }}
                      </div>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-form-item label="备注：">
                  <div class="value mb-15px">
                    {{ formData.costPaySnapshotVO?.remark }}
                  </div>
                </el-form-item>
                <el-form-item label="证明材料">
                  <div class="flex flex-wrap gap-16px">
                    <el-image
                      v-for="item in formData.costPaySnapshotVO?.fileUrls ?? []"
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
      <el-form
        ref="formRef"
        :model="submitForm"
        class="m-24px"
        label-width="100px"
      >
        <section class="mt-45px">
          <el-form-item
            label="付款情况:"
            prop="payStatus"
            :rules="[
              { message: '请选择付款情况', trigger: 'change', required: true },
            ]"
          >
            <el-radio-group v-model="submitForm.payStatus">
              <el-radio
                :label="item.code"
                :key="item.code"
                v-for="item in enumMap['VoucherPayStateEnum']"
                >{{ item.label }}</el-radio
              >
            </el-radio-group>
          </el-form-item>
          <template v-if="submitForm.payStatus === 11">
            <el-row>
              <el-col :span="8">
                <el-form-item
                  label="银行信息:"
                  prop="bankId"
                  :rules="[
                    {
                      message: '请选择银行信息',
                      trigger: 'change',
                      required: true,
                    },
                  ]"
                >
                  <el-select
                    placeholder="请选择银行信息，支持模糊搜索"
                    v-model="submitForm.bankId"
                  >
                    <el-option
                      v-for="item in bankCardInfo"
                      :key="item.id"
                      :label="item.bankMsg"
                      :value="item.id"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                  label="流水号:"
                  prop="voucherWater"
                  :rules="[
                    {
                      message: '请填写流水号',
                      trigger: 'change',
                      required: true,
                    },
                  ]"
                >
                  <el-input
                    placeholder="请填写流水号"
                    v-model="submitForm.voucherWater"
                  />
                </el-form-item>
              </el-col>
            </el-row>
          </template>
          <template v-if="submitForm.payStatus === 12">
            <el-form-item
              prop="failReason"
              label="失败原因:"
              :rules="[
                {
                  message: '请输入失败原因',
                  trigger: 'change',
                  required: true,
                },
              ]"
            >
              <el-input
                maxlength="200"
                v-model="submitForm.failReason"
                type="textarea"
                placeholder="请输入失败原因"
              />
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
