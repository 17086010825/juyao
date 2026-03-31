<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2023-01-02 13:51:41
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-20 21:24:06
 * @FilePath: \juyao-business\src\views\house\second\detail\components\OperateBar.vue
 * @Description: 二手房详情操作按钮
-->
<script lang="ts" setup>
import useDialog from '@/hook/useDialog'
import IconItem from '@/views/house/second/detail/components/IconItem.vue'
import ChangeInfo from '@/views/house/second/detail/dialog/OperateBarDialog/taobao/ChangeInfo.vue'
import OpenApplication from '@/views/house/second/detail/dialog/OperateBarDialog/OpenApplication.vue'
import ErrorDialog from '@/views/house/second/detail/dialog/OperateBarDialog/ErrorDialog.vue'
import Comeback from '@/views/house/second/detail/dialog/OperateBarDialog/Comeback.vue'
import NoticeRevoke from '@/views/house/second/detail/dialog/OperateBarDialog/NoticeRevoke.vue'
import ChangeStatus from '@/views/house/second/detail/dialog/OperateBarDialog/ChangeStatus.vue'
import Complaint from '@/views/house/second/detail/dialog/OperateBarDialog/Complaint.vue'
import Collection from '@/views/house/second/detail/dialog/OperateBarDialog/Collection.vue'
import CalculatorDialog from '@/views/house/second/detail/dialog/OperateBarDialog/CalculatorDialog.vue'
import SecondHouseDialog from '@/views/house/second/list/dialog/SecondHouseDialog.vue'
import FollowUp from '@/views/house/second/detail/dialog/OperateBarDialog/FollowUp.vue'
import SecondHouseTipDialog from '@/views/house/second/list/dialog/SecondHouseTipDialog.vue'
import { useOperateBarStore } from '@/views/house/second/detail/store/useOperateBarStore'
import { useSecondDetailStore } from '@/views/house/second/detail/store/useSecondDetailStore'
import { operationButtonPermission } from '@/api/house/second/detail'

const props = defineProps({
  detailData: {
    // 房源详情
    type: Object,
    default: () => {
      return {}
    },
  },
  // 用途
  purpose: {
    type: Number,
    required: true,
  },
  code: String, //房源code
})

const { queryDetails } = useSecondDetailStore()
const { dialog, openDialog, closeDialog } = useDialog()
const { barState, dialogState, getIcons, commonFun } = useOperateBarStore()

watchEffect(() => {
  barState.info = props.detailData
})
const handleDialogSubmit = () => {
  closeDialog('SecondHouseDialog')
  refresh()
}
const refresh = () => {
  // 刷新接口
  console.log(77777777)
  queryDetails(barState.info.id)
  getBtnPermissions(barState.info.id)
}
/* 获取按钮操作权限 */
const getBtnPermissions = async (id) => {
  barState.loading = true
  const res: any = await operationButtonPermission(id).catch(() => {
    barState.loading = false
  })
  barState.upList = res.data.pcUpList || []
  barState.loading = false
}
setTimeout(() => {
  getBtnPermissions(barState.info.id)
}, 1000)
</script>
<template>
  <div class="operate-bar" v-loading="barState.loading">
    <!-- TODO:限时闪卖跳转交易签合同 -->
    <div
      v-for="item in barState.upList"
      :key="item.code"
      @click="
        commonFun(item.code, { openDialog, purpose, houseId: detailData.id })
      "
    >
      <IconItem :icon="getIcons(item.code)">{{ item.name }}</IconItem>
    </div>
    <!-- 开盘 -->
    <OpenApplication
      v-if="dialog[`OpenApplication`]"
      :flag-need-edit="dialog.row.flagNeedEdit"
      :flag-edit-village="dialog.row.flagEditVillage"
      :flag-edit-tung="dialog.row.flagEditTung"
      :purpose="dialog.row.purpose"
      :house-id="dialog.row.houseId"
      @close="closeDialog('OpenApplication')"
      @submit="closeDialog('OpenApplication'), refresh()"
    />
    <!-- 淘宝修改信息 -->
    <ChangeInfo
      v-if="dialogState.changeInfoDialog"
      :id="barState.info.id"
      :data="dialogState.tabaoInfo"
      @on-cancel="dialogState.changeInfoDialog = false"
      @refresh="refresh()"
    />
    <!-- 翻盘 -->
    <Comeback
      v-if="dialogState.comebackDialog"
      @on-cancel="dialogState.comebackDialog = false"
      :id="detailData.id"
      @refresh="refresh()"
    />
    <!-- 通知撤单 -->
    <NoticeRevoke
      v-if="dialogState.noticeRevokeDialog"
      :id="detailData.id"
      @on-cancel="dialogState.noticeRevokeDialog = false"
      @refresh="refresh()"
    />
    <!-- 状态变更 -->
    <ChangeStatus
      v-if="dialogState.changeStatusDialog"
      :id="barState.info.id"
      @on-cancel="dialogState.changeStatusDialog = false"
      @refresh="refresh()"
    />
    <!-- 举报 -->
    <Complaint
      v-if="dialogState.complaintDialog"
      :id="detailData.id"
      @on-cancel="dialogState.complaintDialog = false"
      @refresh="refresh()"
    />
    <!-- 收藏 -->
    <Collection
      v-if="dialogState.collectionDialog"
      :id="barState.info.id"
      @on-cancel="dialogState.collectionDialog = false"
      @refresh="refresh()"
    />
    <!-- 公共组件：失败提醒 -->
    <ErrorDialog
      v-if="dialogState.errorDialog"
      :message="dialogState.errorMessage"
      @on-cancel="dialogState.errorDialog = false"
    />
    <!-- 计算器Dialog -->
    <CalculatorDialog
      v-if="dialogState.calculatorDialog"
      @cancel="dialogState.calculatorDialog = false"
    />
    <!-- 写跟进 -->
    <FollowUp
      v-if="dialogState.followDialog"
      :id="props.detailData.id"
      :code="code"
      @on-cancel="dialogState.followDialog = false"
      @refresh="refresh()"
    />

    <!-- 提示信息 -->
    <SecondHouseTipDialog
      v-if="dialog[`SecondHouseTipDialog`]"
      :msg="dialog.row.msg"
      @close="closeDialog('SecondHouseTipDialog')"
    />

    <!-- 编辑房源 -->
    <SecondHouseDialog
      v-if="dialog[`SecondHouseDialog`]"
      :type="dialog.row.type"
      :purpose="dialog.row.purpose"
      :house-id="dialog.row.houseId"
      @close="closeDialog('SecondHouseDialog')"
      @submit="handleDialogSubmit"
    />
  </div>
</template>
<style lang="scss" scoped>
.operate-bar {
  display: flex;
  background: #fff;
  padding: 21px 14px;
  flex-wrap: wrap;
}

.el-message-box--center .el-message-box__title {
  justify-content: flex-start !important;
}

:deep(.el-message-box--center .el-message-box__title) {
  justify-content: flex-start !important;
}
</style>
