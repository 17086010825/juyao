<!--
 * @Description: 计算器
 * @Date: 2023-01-09 16:19:04
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-16 08:37:01
 * @FilePath: \juyao-business\src\views\house\second\detail\dialog\OperateBarDialog\CalculatorDialog.vue
-->
<script lang="ts" setup>
import LoanTotal from '@/views/house/second/detail/components/Calculator/LoanTotal.vue'
import Loan from '@/views/house/second/detail/components/Calculator/Loan.vue'
import Tax from '@/views/house/second/detail/components/Calculator/Tax.vue'
const props = defineProps({
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const emit = defineEmits(['cancel'])
const state = reactive({
  visible: true,
  loansDialog: false,
  taxDialog: false,
  activeName: 'first',
})
const onCancel = () => {
  state.visible = false
  emit('cancel')
}
</script>
<template>
  <el-dialog
    v-model="state.visible"
    title="计算器"
    width="1200px"
    :before-close="onCancel"
  >
    <div style="text-align: right">
      <el-tabs v-model="state.activeName" type="card">
        <el-tab-pane label="按房屋总价" name="first">
          <LoanTotal />
        </el-tab-pane>
        <el-tab-pane label="按贷款总额" name="second">
          <Loan :area="data.buildArea" :total="data.priceSell" />
        </el-tab-pane>
        <el-tab-pane label="税费计算器" name="three">
          <Tax />
        </el-tab-pane>
      </el-tabs>
    </div>
  </el-dialog>
</template>
