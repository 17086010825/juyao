<!--
 * @Author: bowen
 * @Date: 2023-02-07 16:52:51
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-13 14:10:08
 * @Description: 卡片
-->
<script setup lang="ts">
import PrintReceiptModalVue from '@/views/trade/components/print/PrintReceiptsModal/PrintReceiptModal.vue'
import DepositHoldingReceiptModalVue from '@/views/trade/secondHandHouseTrade/detail/modalComponents/ReceiptsModal/DepositHoldingReceiptModal.vue'
import DepositReturnReceiptModalVue from '@/views/trade/secondHandHouseTrade/detail/modalComponents/ReceiptsModal/DepositReturnReceiptModal.vue'
import UploadModalVue from '@/views/trade/secondHandHouseTrade/detail/components/Deposit/components/UploadModal.vue'

import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'

import DetailModalVue from './DetailModal.vue'

import useMessage from '@/hook/useMessage'
import { repealed, retract } from '@/api/trade/secondHand/detail/deposit'

import { useDepositStore } from '@/views/trade/secondHandHouseTrade/detail/store/useDepositStore'
import { PERM } from '@/directives/permission/Perm'

const depositStore = useDepositStore()
const infoStore = useInfoStore()

const props = defineProps({
  data: {
    type: Object as PropType<any>,
    default() {
      return {}
    },
  },
})

const emits = defineEmits(['refresh'])

const { messageBox, messageBoxLoadingStatus } = useMessage()

const PrintReceiptModal = reactive({
  visible: false,
  type: 'depositRefund',
  id: '',
})
const DepositHoldingReceiptModal = reactive({
  visible: false,
  type: 'edit',
  data: {},
})
const DepositReturnReceiptModal = reactive({
  visible: false,
  type: 'edit',
  data: {},
})

const DetailModal = reactive({
  visible: false,
  data: {},
  dataDetail: {},
})

const uploadModal = reactive({
  visible: false,
  data: {},
})

const tagEnum = {
  1: 'jy-bg-blue',
  2: 'jy-bg-green',
  3: 'jy-bg-red',
  4: 'jy-bg-orange',
  5: 'jy-bg-gray',
  6: 'jy-bg-blue',
  7: 'jy-bg-blue',
  8: 'jy-bg-green',
  9: 'jy-bg-red',
  10: 'jy-bg-blue',
  11: 'jy-bg-green',
  12: 'jy-bg-red',
}

const handleDetail = () => {
  DetailModal.data = props.data
  DetailModal.dataDetail =
    props.data.voucherType === 1
      ? props.data.depositDetailVO
      : props.data.depositReturnDetailVO
  DetailModal.visible = true
}

const handlePrint = () => {
  if (props.data.voucherType === 1) {
    // 保管单
    PrintReceiptModal.type = 'depositHolding'
  } else {
    // 返还单
    PrintReceiptModal.type = 'depositRefund'
  }
  PrintReceiptModal.id = props.data.id
  PrintReceiptModal.visible = true
}

const handleEdit = () => {
  if (props.data.voucherType === 1) {
    // 保管单
    DepositHoldingReceiptModal.visible = true
    DepositHoldingReceiptModal.data = props.data
  } else {
    // 返还单
    DepositReturnReceiptModal.visible = true
    DepositReturnReceiptModal.data = props.data
  }
}

/**
 * @description:撤回
 * @return {*}
 */
const handleWithdrawn = async () => {
  const params = {
    id: props.data.id,
    version: props.data.version,
    dealId: infoStore.primaryId,
  }
  await messageBox('撤回', () => retract(params), 'warning')
  emits('refresh')
}

/**
 * @description:作废
 * @return {*}
 */
const handleRepealed = async () => {
  const params = {
    id: props.data.id,
    version: props.data.version,
    dealId: infoStore.primaryId,
  }
  await messageBox('作废', () => repealed(params), 'error')
  emits('refresh')
}

/**
 * @description:上传材料
 * @return {*}
 */
const handleBtnUpload = async () => {
  uploadModal.data = props.data
  uploadModal.visible = true
}
</script>

<template>
  <div v-loading="messageBoxLoadingStatus" class="card">
    <div
      class="card_header jy-align-center jy-justify-between"
      :class="data.voucherStatus === 11 ? 'success' : 'default'"
    >
      <div class="card_header_title">
        {{ data.voucherTypeName }}据编号:{{ data.voucherCode }}
      </div>
      <div class="card_header_tag" :class="tagEnum[data.voucherStatus]">
        {{ data.voucherStatusName }}
      </div>
    </div>
    <!-- 保管单-->
    <template v-if="data.voucherType === 1">
      <div class="amount">
        定金：{{ data.depositDetailVO?.depositAmount }}元
      </div>
      <div class="divider" />
      <div class="content">
        <el-row class="row">
          <el-col :span="12" class="jy-align-center">
            <div class="key">交款人姓名:</div>
            <div class="value">{{ data.depositDetailVO?.name }}</div>
          </el-col>
          <el-col :span="12" class="jy-align-center">
            <div class="key">结算方式:</div>
            <div class="value">
              {{ data.depositDetailVO?.collectPayMethodName }}
            </div>
          </el-col>
        </el-row>
        <el-row class="row">
          <el-col :span="12" class="jy-align-center">
            <div class="key">流水号:</div>
            <div class="value">{{ data.depositDetailVO?.voucherWater }}</div>
          </el-col>
          <!-- 2023/3/17 银行去掉 -->
          <!-- <el-col :span="12" class="jy-align-center">
            <div class="key">收款银行:</div>
            <div class="value">{{ data.depositDetailVO?.bankInfo }}</div>
          </el-col> -->
        </el-row>
        <el-row class="row">
          <el-col :span="24" class="jy-flex-row">
            <div class="key">备注:</div>
            <div class="value">
              {{ data.depositDetailVO?.remark }}
            </div>
          </el-col>
        </el-row>
        <el-row class="row">
          <el-col :span="12" class="jy-align-center">
            <div class="key">制单人:</div>
            <div class="value">{{ data.depositDetailVO?.makerUserName }}</div>
          </el-col>
          <el-col :span="12" class="jy-align-center">
            <div class="key">单据日期:</div>
            <div class="value">{{ data.depositDetailVO?.makerDate }}</div>
          </el-col>
        </el-row>
      </div>
    </template>
    <!-- 返还单 -->
    <template v-else>
      <div class="amount">
        总计:{{ data.depositReturnDetailVO?.allAmount }}元
      </div>
      <div class="divider" />
      <div class="content">
        <el-row class="row">
          <el-col :span="12" class="jy-align-center">
            <div class="key">返还方:</div>
            <div class="value">
              {{ data.depositReturnDetailVO?.returnSquareName }}
            </div>
          </el-col>
          <el-col :span="12" class="jy-align-center">
            <div class="key">返还类型:</div>
            <div class="value">
              {{ data.depositReturnDetailVO?.depositReturnTypeName }}
            </div>
          </el-col>
          <el-col :span="12" class="jy-align-center">
            <div class="key">收款人姓名:</div>
            <div class="value">
              {{ data.depositReturnDetailVO?.name }}
            </div>
          </el-col>
          <el-col :span="12" class="jy-align-center">
            <div class="key">收款银行:</div>
            <div class="value">{{ data.depositReturnDetailVO?.bankInfo }}</div>
          </el-col>
          <el-col :span="12" class="jy-align-center">
            <div class="key">收款卡号:</div>
            <div class="value">
              {{ data.depositReturnDetailVO?.bankCardNum }}
            </div>
          </el-col>
          <el-col :span="24" class="jy-flex-row">
            <div class="key">备注:</div>
            <div class="value">
              {{ data.depositReturnDetailVO?.remark }}
            </div>
          </el-col>
          <el-col :span="12" class="jy-align-center">
            <div class="key">制单人:</div>
            <div class="value">
              {{ data.depositReturnDetailVO?.makerUserName }}
            </div>
          </el-col>
          <el-col :span="12" class="jy-align-center">
            <div class="key">单据日期:</div>
            <div class="value">{{ data.depositReturnDetailVO?.makerDate }}</div>
          </el-col>
        </el-row>
      </div>
    </template>
    <div class="btns jy-justify-end">
      <el-button
        v-auth="[data.butPcPerm, PERM.VOUCHER_SEE]"
        color="#3370ff"
        plain
        @click="handleDetail"
        >查看详情</el-button
      >
      <el-button
        v-auth="[data.butPcPerm, PERM.VOUCHER_PRINT]"
        color="#3370ff"
        plain
        @click="handlePrint"
        >打印单据</el-button
      >
      <el-button
        v-auth="[data.butPcPerm, PERM.VOUCHER_UPLOAD]"
        v-if="data.voucherType !== 1"
        color="#3370ff"
        @click="handleBtnUpload"
      >
        上传材料
      </el-button>
      <el-button
        v-auth="[data.butPcPerm, PERM.VOUCHER_UPDATE]"
        color="#3370ff"
        @click="handleEdit"
        >修 改</el-button
      >
      <el-button
        v-auth="[data.butPcPerm, PERM.VOUCHER_RETRACT]"
        color="#fc9324"
        style="color: #fff"
        @click="handleWithdrawn"
        >撤 回</el-button
      >
      <el-button
        v-auth="[data.butPcPerm, PERM.VOUCHER_TO_VOID]"
        color="#fc3d4b"
        @click="handleRepealed"
        >作 废</el-button
      >
    </div>
  </div>
  <DepositHoldingReceiptModalVue
    :visible="DepositHoldingReceiptModal.visible"
    :type="DepositHoldingReceiptModal.type"
    :data="DepositHoldingReceiptModal.data"
    @close="DepositHoldingReceiptModal.visible = false"
  />
  <DepositReturnReceiptModalVue
    :visible="DepositReturnReceiptModal.visible"
    :type="DepositReturnReceiptModal.type"
    :data="DepositReturnReceiptModal.data"
    @close="DepositReturnReceiptModal.visible = false"
  />
  <PrintReceiptModalVue
    :visible="PrintReceiptModal.visible"
    :type="PrintReceiptModal.type"
    :id="PrintReceiptModal.id"
    @close="PrintReceiptModal.visible = false"
  />

  <DetailModalVue
    :visible="DetailModal.visible"
    :data="DetailModal.data"
    @close="DetailModal.visible = false"
    @edit="handleEdit"
    @print="handlePrint"
    @withdrawn="handleWithdrawn"
    @repealed="handleRepealed"
    @upload="handleBtnUpload"
  />

  <UploadModalVue
    :visible="uploadModal.visible"
    :data="uploadModal.data"
    @close="
      () => {
        uploadModal.visible = false
      }
    "
    @refresh="emits('refresh')"
  />
</template>

<style lang="scss" scoped>
.default {
  background: linear-gradient(270deg, #ffffff 0%, #e2ebff 100%);
  color: var(--jy-color-blue);
}
.success {
  background: linear-gradient(270deg, #ffffff 0%, #daefe7 100%);
  color: var(--jy-color-green);
}

.card {
  width: 100%;
  min-width: 450px;
  height: 382px;
  background: #ffffff;
  border-radius: 5px;
  border: 1px solid #dbdee9;
  margin-bottom: 24px;
  &_header {
    width: 100%;
    height: 58px;
    margin-top: 22px;
    &_title {
      font-size: 16px;
      font-weight: 600;
      margin-left: 16px;
    }
    &_tag {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 70px;
      height: 30px;
      font-size: 14px;
      font-weight: 400;
      margin-right: 27px;
    }
  }
  .amount {
    font-size: 14px;
    font-weight: 400;
    color: #1f2329;
    margin: 16px 21px;
  }
  .divider {
    width: 525px;
    height: 1px;
    border: 1px dashed #dbdee9;
  }
  .content {
    font-size: 14px;
    padding: 16px 21px;
    .row {
      .key {
        white-space: nowrap;
        color: #c3ccd9;
        margin-right: 6px;
        margin-bottom: 12px;
      }
      .value {
        color: #1f2329;
        margin-bottom: 12px;
      }
    }
  }
  .btns {
    margin-right: 28px;
  }
}
</style>
