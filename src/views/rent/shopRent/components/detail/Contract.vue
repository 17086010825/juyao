<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-22 11:29:47
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-25 14:22:52
 * @FilePath: \juyao-platform\src\views\rent\shopRent\components\detail\contract.vue
 * @Description: 租赁合同-详情-合同详情
-->
<script lang="ts" setup>
import TitleBar from '@/components/TitleBar/blue.vue'
import AddRentContractImgDialog from '../../dialog/detail/AddRentContractImgDialog.vue'
import EditRentContractDateDialog from '../../dialog/detail/EditRentContractDateDialog.vue'
import EditRentContractRemarkDialog from '../../dialog/detail/EditRentContractRemarkDialog.vue'

const props = defineProps({
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
  toExamine: [Number, String],
})
watchEffect(() => {
  console.log('-------------', props.data)
})
const emit = defineEmits(['getDetails'])
const state = reactive({
  // 承担方式
  timeEnum: [
    { code: 0, name: '月' },
    { code: 1, name: '季' },
    { code: 2, name: '年' },
    { code: 3, name: '半年' },
  ],
  perEnum: [
    { code: 0, name: '全部承担' },
    { code: 1, name: '部分承担' },
    { code: 2, name: '不承担' },
  ],
  dialogData: {},
  addRentContractImgDialog: false,
  showViewer: false,
  editRentContractDateDialog: false,
  editRentContractRemarkDialog: false,
})

// 追加合同
const addContractImg = (data) => {
  state.dialogData = {
    contractId: data.id,
    contractCode: data.contractCode,
  }
  console.log('🚀 ~ file: Contract.vue:51 ~ addContractImg ~ state.dialogData', state.dialogData)

  state.addRentContractImgDialog = true
}
// 修改提前缴费时间
const editDate = (data) => {
  state.dialogData = {
    contractId: data.id,
    forwardDay: data.advanceRentPaymentTime,
  }
  state.editRentContractDateDialog = true
}
// 修改备注
const editRemark = (data) => {
  state.dialogData = {
    contractId: data.id,
    remark: data.remarks,
  }
  state.editRentContractRemarkDialog = true
}
// 关闭dialog
const determine = (type) => {
  switch (type) {
    case 1:
      state.addRentContractImgDialog = false
      break
    case 2:
      state.editRentContractDateDialog = false
      break
    case 3:
      state.editRentContractRemarkDialog = false
      break
  }
  emit('getDetails')
}
</script>
<template>
  <div>
    <TitleBar>
      <template #title>合同详情</template>
      <template #right>
        <div style="text-align: right">
          <!-- 已审核下展示 -->
          <el-button v-if="toExamine === 1" type="primary" size="mini" @click="addContractImg(data)"
            >追加合同图片</el-button
          >
        </div>
      </template>
    </TitleBar>

    <div class="main-box">
      <div class="text-box">
        <span class="title">合同编号：</span>
        <span class="text blue" @click="state.showViewer = true">{{ data.contractCode }}</span>
        <el-image-viewer
          v-if="state.showViewer"
          :url-list="(data.imgList || []).map((ele) => ele.fullUrl)"
          @close="() => (state.showViewer = false)"
        />
      </div>
      <div class="text-box">
        <span class="title">合同签订日期：</span>
        <span class="text">{{ data.signingDateString || '-' }}</span>
      </div>
      <div class="text-box">
        <span class="title">提前缴费时间：</span>
        <span class="text" style="padding-right: 10px">{{
          data.advanceRentPaymentTime ? data.advanceRentPaymentTime + '天' : '-'
        }}</span>
        <el-button link type="primary" @click="editDate(data)">变更</el-button>
      </div>
      <div class="text-box">
        <span class="title">付款周期：</span>
        <span class="text">{{
          (state.timeEnum.find((ele) => ele.code === data.leaseAmountType) || {}).name || '-'
        }}</span>
      </div>
      <div class="text-box">
        <span class="title">押金金额：</span>
        <span class="text">{{ data.depositAmount ? data.depositAmount : '0.00' }} 元</span>
      </div>
      <div class="text-box">
        <span class="title">兑费金额：</span>
        <span class="text">{{ data.exchangeFeeAmount ? data.exchangeFeeAmount : '0.00' }} 元</span>
      </div>
      <div class="text-box">
        <span class="title">采暖承担：</span>
        <span class="text">{{ (state.perEnum.find((ele) => ele.code === data.heatingCommitment) || {}).name }}</span>
      </div>
      <div class="text-box">
        <span class="title">物业承担：</span>
        <span class="text">{{ (state.perEnum.find((ele) => ele.code === data.propertyUndertaking) || {}).name }}</span>
      </div>
      <div class="text-box item-1">
        <span class="title">备注：</span>
        <span class="text remark" style="padding-right: 10px">{{ data.remarks || '-' }}</span>
        <el-button link type="primary" @click="editRemark(data)">变更</el-button>
      </div>
    </div>
  </div>

  <!-- 追加合同图片 -->
  <AddRentContractImgDialog
    v-if="state.addRentContractImgDialog"
    :contract-id="state.dialogData.contractId"
    :contract-code="state.dialogData.contractCode"
    @determine="determine(1)"
    @cancel="state.addRentContractImgDialog = false"
  />

  <!-- 修改提前缴费时间 -->
  <EditRentContractDateDialog
    v-if="state.editRentContractDateDialog"
    :contract-id="state.dialogData.contractId"
    :forward-day="state.dialogData.forwardDay"
    @determine="determine(2)"
    @cancel="state.editRentContractDateDialog = false"
  />

  <!-- 修改备注 -->
  <EditRentContractRemarkDialog
    v-if="state.editRentContractRemarkDialog"
    :contract-id="state.dialogData.contractId"
    :remark="state.dialogData.remark"
    @determine="determine(2)"
    @cancel="state.editRentContractRemarkDialog = false"
  />
</template>
<style lang="scss" scoped>
@import '../../style/index.scss';
</style>
