<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-22 16:22:44
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-27 17:00:16
 * @FilePath: \juyao-platform\src\views\rent\shopRent\dialog\detail\RwntingDialog.vue
 * @Description: 租赁合同-详情-合同详情-新增租赁期间
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { object } from 'vue-types'
import { storeSubletLeasingDetailAddStoreLeaseTerm, storeSubletLeasingDetailEditStoreLeaseTerm } from '@/api/shopRent'

const props = defineProps({
  type: Number,
  rowInfo: {
    type: Object,
    default: () => {
      return {}
    },
  },
  storeId: String,
  contractId: [Number, String],
})
const state = reactive({
  visible: true,
  startDate: '',
  endDate: '',
  leaseAmount: '',
})
const emit = defineEmits(['onClose', 'getDetails'])
const onClose = () => {
  emit('onClose')
}
if (props.type === 2) {
  state.endDate = ref(props.rowInfo.endDate)
  state.startDate = ref(props.rowInfo.startDate)
  state.leaseAmount = ref(props.rowInfo.leaseAmount)
}
// 添加租赁期间
const insertLeaseTerm = async () => {
  if (!state.leaseAmount) {
    return ElMessage.error('租赁费用不能小于0')
  }
  if (!state.endDate) {
    return ElMessage.error('结束时间不能为空')
  }
  if (!state.startDate) {
    return ElMessage.error('开始时间不能为空')
  }
  const formData = {
    endDate: state.endDate,
    startDate: state.startDate,
    leaseAmount: state.leaseAmount,
    subletId: props.contractId,
    storeId: props.storeId,
  }
  let request
  if (props.type === 1) {
    console.log('props.rowInfo', props.rowInfo)
    request = storeSubletLeasingDetailAddStoreLeaseTerm(props.contractId, formData)
  }
  if (props.type === 2) {
    formData.id = props.rowInfo.id
    request = storeSubletLeasingDetailEditStoreLeaseTerm(props.rowInfo.id, formData)
  }
  const res = await request

  if (res.code === 200) {
    onClose()
    ElMessage.success('操作成功')
    emit('getDetails')
  }
}
</script>
<template>
  <el-dialog v-model="state.visible" :before-close="onClose" :title="type === 1 ? '新增' : '修改'" width="400px">
    <div class="dialog-title-bottom">开始日期</div>
    <el-date-picker v-model="state.startDate" placeholder="请选择" style="width: 100%" value-format="YYYY-MM-DD" />
    <div class="dialog-title">结束日期</div>
    <el-date-picker v-model="state.endDate" placeholder="请选择" style="width: 100%" value-format="YYYY-MM-DD" />
    <div class="dialog-title">租赁金额</div>
    <el-input v-model="state.leaseAmount" v-number="2" placeholder="请输入">
      <template #append>元</template>
    </el-input>
    <template #footer>
      <el-button type="" @click="onClose">取消</el-button>
      <el-button type="primary" @click="insertLeaseTerm">确定</el-button>
    </template>
  </el-dialog>
</template>
<style lang="scss" setup>
.dialog-title {
  margin: 10px 0;
}
.dialog-title-bottom {
  margin-bottom: 10px;
  margin-top: -15px;
}
</style>
