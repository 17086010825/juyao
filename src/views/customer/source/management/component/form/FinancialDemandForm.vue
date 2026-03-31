<!--
 * @Description:金融需求
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-06 10:23:54
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-12 08:51:32
-->
<script setup lang="ts">
import useRequired from '@/hook/useRequired'
import useRules from '@/hook/useRules'

const formRule = useRules()
const { requiredForm, initRequired } = useRequired()
const props = defineProps({
  // 枚举
  enums: {
    type: Object,
    default: () => {
      return {}
    },
  },
  form: {
    type: Object,
    required: true,
  },
})
const formRef = ref(null)
const formState = ref(null)
const init = async () => {
  formState.value = props.form
  await initRequired('guest_info_detail_finance')
}
init()

const enumMap = computed(() => {
  return props.enums || {}
})

defineExpose({
  ref: formRef,
})
</script>

<template>
  <el-form ref="formRef" status-icon label-width="100px" class="jy-form" :model="formState">
    <el-row>
      <el-col :span="12">
        <el-form-item label="意愿" prop="demandLevel"
          :rules="formRule.selectRule({ required: requiredForm?.demandLevel, message: '请选择意愿' })">
          <el-rate v-model="formState.demandLevel" :max="3" size="large" text-color="#ff9900"
            disabled-void-color="#ccc" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="是否急切" prop="isUrgent" :rules="formRule.radioRule({ required: requiredForm?.isUrgent })">
          <el-radio-group v-model="formState.isUrgent">
            <el-radio :label="1">是</el-radio>
            <el-radio :label="0">否</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="贷款金额" prop="financeLoanPrice"
          :rules="formRule.numberRule({ required: requiredForm?.financeLoanPrice, message: '请输入贷款金额' })">
          <el-input v-model="formState.financeLoanPrice" v-number placeholder="请输入贷款金额">
            <template #append>万元</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="贷款期限" prop="financeLoanTerm"
          :rules="formRule.selectRule({ required: requiredForm?.financeLoanTerm, message: '请选择贷款期限' })">
          <el-select v-model="formState.financeLoanTerm" placeholder="请选择贷款期限" filterable multiple collapse-tags
            collapse-tags-tooltip class="jy-el-select">
            <el-option v-for="item in enumMap['guest_loan_term']" :key="item.code" :label="item.label"
              :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="贷款类型" prop="financeLoanType"
          :rules="formRule.selectRule({ required: requiredForm?.financeLoanType, message: '请选择贷款类型' })">
          <el-select v-model="formState.financeLoanType" placeholder="请选择贷款类型" filterable multiple collapse-tags
            collapse-tags-tooltip class="jy-el-select">
            <el-option v-for="item in enumMap['guest_loan_type']" :key="item.code" :label="item.label"
              :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="24">
        <el-form-item label="客户资产" prop="financeCustomerAssets" :rules="
          formRule.textLenRule({
            required: requiredForm?.financeCustomerAssets,
            message: '请输入客户资产',
            min: 1,
            max: 1000,
          })
        ">
          <el-input v-model="formState.financeCustomerAssets" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }"
            show-word-limit maxlength="1000" placeholder="请输入客户资产" style="width: 100%" />
        </el-form-item>
      </el-col>
      <el-col :span="24">
        <el-form-item label="客户负债" prop="financeCustomerLiabilities" :rules="[
          {
            required: false,
            min: 1,
            max: 1000,
            trigger: 'change',
            message: '1~1000个字符',
          },
        ]">
          <el-input v-model="formState.financeCustomerLiabilities" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }"
            show-word-limit maxlength="1000" placeholder="请输入客户负债" style="width: 100%" />
        </el-form-item>
      </el-col>
      <el-col :span="24">
        <el-form-item label="客户征信" prop="financeCustomerReputation" :rules="[
          {
            required: false,
            min: 1,
            max: 1000,
            trigger: 'change',
            message: '1~1000个字符',
          },
        ]">
          <el-input v-model="formState.financeCustomerReputation" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }"
            show-word-limit maxlength="1000" placeholder="请输入客户征信" style="width: 100%" />
        </el-form-item>
      </el-col>
      <el-col :span="24">
        <el-form-item label="备注" prop="remark" :rules="[
          {
            required: false,
            min: 1,
            max: 1000,
            trigger: 'change',
            message: '1~1000个字符',
          },
        ]">
          <el-input v-model="formState.remark" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" show-word-limit
            maxlength="1000" placeholder="请输入备注" style="width: 100%" />
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>

<style lang="scss" scoped></style>
