<!--
 * @Description: 计算器
 * @Date: 2023-01-09 16:19:04
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-12 10:09:17
 * @FilePath: \juyao-business\src\views\house\rent\detail\dialog\OperateBarDialog\CalculatorDialog.vue
-->
<script lang="ts" setup>
import Loan from '@/views/house/second/detail/components/Calculator/LoanTotal.vue'
import Tax from '@/views/house/second/detail/components/Calculator/Loan.vue'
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
  <el-dialog v-model="state.visible" title="计算器" width="1200px" :before-close="onCancel">
    <div style="text-align: right">
      <el-tabs v-model="state.activeName" type="card">
        <el-tab-pane label="按房屋总价" name="first">
          <loan />
        </el-tab-pane>
        <el-tab-pane label="按贷款总额" name="second">
          <tax :area="data.buildArea" :total="data.priceSell" />
        </el-tab-pane>
      </el-tabs>
    </div>
  </el-dialog>
</template>

