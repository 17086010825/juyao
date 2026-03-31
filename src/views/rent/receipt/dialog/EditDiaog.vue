<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-27 10:26:01
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-25 14:06:04
 * @FilePath: \juyao-platform\src\views\rent\receipt\dialog\editDiaog.vue
 * @Description: 收款单-详情-修改
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { updateHeatingCost } from '@/api/shopRent'

const props = defineProps({
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const obj = ref(props.data)
const emit = defineEmits(['close', 'getDetail'])
const state = reactive({
  showUpdateDialog: true,
  leaseAmount: '',
  heatingCost: '',
  propertyCode: '',
})
const closeDialog = () => {
  emit('close')
}
// 修改采暖费 物业费 租赁费用
const updateHandler = () => {
  const body = {
    heatingCost: state.heatingCost,
    propertyCode: state.propertyCode,
    leaseAmount: state.leaseAmount,
    id: obj.value.id,
  }
  if (!obj.value.listPayment) {
    obj.value.listPayment = [[]]
  }
  // TODO:@sunye 这块改下（不要使用at方法）
  // const flag = Number(body.leaseAmount) > Number(obj.value.listPayment[0].at(0).cost)
  const flag = true
  if (body.leaseAmount && flag) {
    ElMessage.warning('租赁费用不能大于合同金额')
    return
  }
  updateHeatingCost(obj.value.id, body).then((res) => {
    if (res.code === 200) {
      closeDialog()
      emit('getDetail')
      ElMessage.success('修改成功')
    }
  })
}
</script>
<template>
  <el-dialog v-model="state.showUpdateDialog" title="修改" width="500px" :before-close="closeDialog">
    <div class="payment-dialog-item">
      <div>租赁费用:</div>
      <!-- v-number="2" -->
      <el-input
        v-model="state.leaseAmount"
        v-number="2"
        :placeholder="`小于等于${data.listPayment.length && data.listPayment[0].length && data.listPayment[0][0].cost}`"
      >
        <template #append>元</template>
      </el-input>
      <div>采暖费:</div>
      <el-input v-model="state.heatingCost" v-number="2" placeholder="2000.00">
        <template #append>元</template>
      </el-input>
      <div>物业费:</div>
      <el-input v-model="state.propertyCode" v-number="2" placeholder="2000.00">
        <template #append>元</template>
      </el-input>
    </div>
    <template #footer>
      <el-button type="" @click="closeDialog">取消</el-button>
      <el-button type="primary" @click="updateHandler">确定</el-button>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
.payment-dialog-item {
  display: grid;
  grid-gap: 20px;
  grid-template-columns: auto 1fr;
  align-items: center;
}
</style>
