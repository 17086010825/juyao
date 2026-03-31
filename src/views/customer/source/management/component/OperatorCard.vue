<!--
 * @Description: 客源操作栏
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-02 15:04:50
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-03 15:37:59
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import * as api from '@/api/customer'
import { ElMessage, ElMessageBox } from 'element-plus'
import router from '@/router'
import useJump from '@/hook/useJump'
import useDialog from '@/hook/useDialog'
import PartnerIcon from '@/assets/svg/partner.svg?component'
import FinancialIcon from '@/assets/svg/financial.svg?component'
import FitmentIcon from '@/assets/svg/fitment.svg?component'
import TransferIcon from '@/assets/svg/transfer.svg?component'
import TaobaoIcon from '@/assets/svg/taobao.svg?component'
import RemoveCustomer from '@/assets/svg/removeCustomer.svg?component'
import TransferInvalid from '@/assets/svg/transferInvalid.svg?component'
import PartnerDialog from '@/views/customer/source/management/dialog/PartnerDialog.vue'
import TransferFinancialDialog from '@/views/customer/source/management/dialog/TransferFinancialDialog.vue'
import TransferFitmentDialog from '@/views/customer/source/management/dialog/TransferFitmentDialog.vue'
import TransferCustomerDialog from '@/views/customer/source/management/dialog/TransferCustomerDialog.vue'
import ApplyInvalidDialog from '@/views/customer/source/management/dialog/ApplyInvalidDialog.vue'
import { useDetailStore } from '@/views/customer/source/management/store/useDetailStore'

const { closeTag } = useJump()
const { detailState } = useDetailStore()
const { dialog, openDialog, closeDialog, handleDialogSubmit } = useDialog()
const emits = defineEmits(['submit', 'closeTag'])
const props = defineProps({
  // 客源id
  guestId: {
    type: String,
    required: true,
  },
  // 需求类型  1:买新房 2:买二手 3:租房 4:金融 5:装修
  demandType: {
    type: Number as PropType<1 | 2 | 3 | 4 | 5>,
    required: true,
  },
})

function handleTransferTaoBaoConfirm() {
  ElMessageBox.confirm('放入淘宝后该客源将不属于您,确定要放入淘宝池中吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      await api.saveTransferTaoBao(props.guestId, detailState.guestInfo?.version)
      ElMessage.success('操作成功!')
      closeTag('/static/customerDetail')
    })
    .catch()
}

function handleDeleteCustomerConfirm() {
  ElMessageBox.confirm('是否确认移除客源?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      await api.deleteCustomerInfo(props.guestId, detailState.guestInfo?.version)
      ElMessage.success('操作成功!')
      closeTag('/static/customerDetail')
      // emits('submit')
    })
    .catch()
}

// 按钮权限
const butPerm = computed(() => {
  return detailState.guestInfo?.butPcPerm || []
})

// 转移成功后需要关闭标签页
const handleTransferCustomer = () => {
  closeDialog('transferCustomer')
  closeTag('/static/customerDetail')
}
</script>

<template>
  <div class="operator-card">
    <div v-auth="[butPerm, PERM.initiate_cooperation]" class="icon-wrap" @click="openDialog('partnerDialog')">
      <PartnerIcon class="icon" />
      <div class="label">发起合作</div>
    </div>
    <div v-auth="[butPerm, PERM.into_finance]" class="icon-wrap" @click="openDialog('transferFinancial')">
      <FinancialIcon class="icon" />
      <div class="label">转入金融</div>
    </div>
    <!-- <div class="icon-wrap" @click="openDialog('transferFitment')">
                          <FitmentIcon class="icon" />
                          <div class="label">转入装修</div>
                        </div> -->
    <div v-auth="[butPerm, PERM.transfer]" class="icon-wrap" @click="openDialog('transferCustomer')">
      <TransferIcon class="icon" />
      <div class="label">转移</div>
    </div>
    <div v-auth="[butPerm, PERM.into_pond_taobao]" class="icon-wrap" @click="handleTransferTaoBaoConfirm">
      <TaobaoIcon class="icon" />
      <div class="label">放入淘宝</div>
    </div>
    <div v-auth="[butPerm, PERM.invalid_application]" class="icon-wrap" @click="openDialog('applyInvalidDialog')">
      <TransferInvalid class="icon" />
      <div class="label">申请无效</div>
    </div>
    <div v-auth="[butPerm, PERM.together_remove]" class="icon-wrap" @click="handleDeleteCustomerConfirm">
      <RemoveCustomer class="icon" />
      <div class="label">移除客源</div>
    </div>

    <!-- 发起合作 -->
    <PartnerDialog v-if="dialog['partnerDialog']" type="add" :guest-id="props.guestId"
      @close="closeDialog('partnerDialog')" @submit="handleDialogSubmit('partnerDialog', emits)" />

    <!-- 转入金融 -->
    <TransferFinancialDialog v-if="dialog['transferFinancial']" :guest-id="props.guestId"
      @close="closeDialog('transferFinancial')" @submit="handleDialogSubmit('transferFinancial', emits)" />

    <!-- 转入装修 -->
    <TransferFitmentDialog v-if="dialog['transferFitment']" :guest-id="props.guestId"
      @close="closeDialog('transferFitment')" @submit="handleDialogSubmit('transferFitment', emits)" />

    <!-- 转移客源 -->
    <TransferCustomerDialog v-if="dialog['transferCustomer']" type="single" :guest-ids="[props.guestId]"
      @close="closeDialog('transferCustomer')" @submit="handleTransferCustomer" />

    <!-- 申请无效 -->
    <ApplyInvalidDialog v-if="dialog['applyInvalidDialog']" :guest-id="props.guestId"
      :version="detailState.guestInfo?.version" @close="closeDialog('applyInvalidDialog')"
      @submit="handleDialogSubmit('applyInvalidDialog', emits)" />
  </div>
</template>

<style lang="scss" scoped>
.operator-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;

  .icon-wrap {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    flex: 1;

    &:hover {
      cursor: pointer;
    }

    .icon {
      margin-bottom: 8px;
    }

    .label {
      font-size: 12px;
    }
  }
}
</style>
