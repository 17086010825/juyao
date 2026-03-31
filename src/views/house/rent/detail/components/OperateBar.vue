<!--
 * @Description: 租赁房源操作按钮
 * @Date: 2023-02-21 14:44:28
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-21 09:06:02
 * @FilePath: \juyao-business\src\views\house\rent\detail\components\OperateBar.vue
-->
<script lang="ts" setup>
import useDialog from '@/hook/useDialog'
import IconItem from '@/views/house/second/detail/components/IconItem.vue'
import ChangeInfo from '@/views/house/rent/detail/dialog/OperateBarDialog/taobao/ChangeInfo.vue'
import OpenApplication from '@/views/house/rent/detail/dialog/OperateBarDialog/OpenApplication.vue'
import ErrorDialog from '@/views/house/rent/detail/dialog/OperateBarDialog/ErrorDialog.vue'
import Comeback from '@/views/house/rent/detail/dialog/OperateBarDialog/Comeback.vue'
import NoticeRevoke from '@/views/house/rent/detail/dialog/OperateBarDialog/NoticeRevoke.vue'
import ChangeStatus from '@/views/house/rent/detail/dialog/OperateBarDialog/ChangeStatus.vue'
import Complaint from '@/views/house/rent/detail/dialog/OperateBarDialog/Complaint.vue'
import CalculatorDialog from '@/views/house/rent/detail/dialog/OperateBarDialog/CalculatorDialog.vue'
import RentHouseDialog from '@/views/house/rent/list/dialog/RentHouseDialog.vue'
import FollowUp from '@/views/house/rent/detail/dialog/OperateBarDialog/FollowUp.vue'
import Reminders from '@/views/house/rent/detail/dialog/OperateBarDialog/Reminders.vue'
import RentHouseTipDialog from '@/views/house/rent/list/dialog/RentHouseTipDialog.vue'
import { useOperateBarStore } from '@/views/house/rent/detail/store/useOperateBarStore'
import { useRentDetailStore } from '@/views/house/rent/detail/store/useRentDetailStore'
import { operationButtonPermission } from '@/api/house/rent/detail'

const { queryDetails } = useRentDetailStore()
const { dialog, openDialog, closeDialog } = useDialog()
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
})

const { barState, dialogState, getIcons, commonFun, getRemindList } =
  useOperateBarStore()
watchEffect(() => {
  barState.info = props.detailData
})
const handleDialogSubmit = () => {
  closeDialog('RentHouseDialog')
  refresh()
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
const refresh = () => {
  // 刷新接口
  getBtnPermissions(barState.info.id)
  queryDetails(barState.info.id)
}

setTimeout(() => {
  getBtnPermissions(barState.info.id)
  getRemindList()
}, 1000)
</script>
<template>
  <div class="operate-bar">
    <div
      class="icon-list"
      v-for="item in barState.upList"
      :key="item.code"
      @click=""
    >
      <IconItem
        :icon="getIcons(item.code)"
        @click="
          commonFun(item.code, { openDialog, purpose, houseId: detailData.id })
        "
      >
        {{ item.name }}
      </IconItem>
      <div
        v-if="item.code === 38 && barState.remindList?.length"
        class="red-icon"
      >
        {{ barState.remindList?.length }}
      </div>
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

    <!-- 修改信息 -->
    <ChangeInfo
      v-if="dialogState.changeInfoDialog"
      :id="barState.info.id"
      :data="dialogState.tabaoInfo"
      @on-cancel="dialogState.changeInfoDialog = false"
      @refresh="getBtnPermissions(barState.info.id)"
    />

    <!-- 翻盘 -->
    <Comeback
      v-if="dialogState.comebackDialog"
      @on-cancel="dialogState.comebackDialog = false"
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
    <!-- 公共组件：失败提醒 -->
    <ErrorDialog
      v-if="dialogState.errorDialog"
      :message="dialogState.errorMessage"
      @on-cancel="dialogState.errorDialog = false"
    />
    <!-- 计算器Dialog -->
    <!-- :data="housingDetail" -->
    <CalculatorDialog
      v-if="dialogState.calculatorDialog"
      @cancel="dialogState.calculatorDialog = false"
    />
    <!-- 写跟进 -->
    <FollowUp
      v-if="dialogState.followDialog"
      :id="props.detailData.id"
      :code="props.detailData.code"
      @on-cancel="dialogState.followDialog = false"
      @refresh="refresh()"
    />

    <!-- 提示信息 -->
    <RentHouseTipDialog
      v-if="dialog[`RentHouseTipDialog`]"
      :msg="dialog.row.msg"
      @close="closeDialog('RentHouseTipDialog')"
    />

    <!-- 编辑房源 -->
    <RentHouseDialog
      v-if="dialog[`RentHouseDialog`]"
      :type="dialog.row.type"
      :purpose="dialog.row.purpose"
      :house-id="dialog.row.houseId"
      @close="closeDialog('RentHouseDialog')"
      @submit="handleDialogSubmit"
    />
    <!-- 设置提醒 -->
    <Reminders
      v-if="dialogState.reminders"
      @on-cancel="dialogState.reminders = false"
    />
  </div>
</template>
<style lang="scss" scoped>
.operate-bar {
  display: flex;
  background: #fff;
  padding: 21px 14px;
}

.el-message-box--center .el-message-box__title {
  justify-content: flex-start !important;
}

.remind {
  position: relative;

  .info-num {
    background: red;
    // padding: 5px 0;
    width: 20px;
    text-align: center;
    border-radius: 20px;
    color: #fff;
    position: absolute;
    top: 0;
    right: 10px;
  }
}
.icon-list {
  position: relative;
}
.red-icon {
  position: absolute;
  top: 0;
  right: 8px;
  width: 21px;
  text-align: center;
  border-radius: 15px;
  background: red;
  color: #fff;
}
:deep(.el-message-box--center .el-message-box__title) {
  justify-content: flex-start !important;
}
</style>
