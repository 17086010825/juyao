<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import EditAmountModalVue from '@/views/trade/rent/detail/components/BaseInfo/components/TradeInfo/components/EditAmountModal.vue'
import EditLoanModalVue from '@/views/trade/rent/detail/components/BaseInfo/components/TradeInfo/components/EditLoanModal.vue'
import EditRemarkModalVue from '@/views/trade/rent/detail/components/BaseInfo/components/TradeInfo/components/EditRemarkModal.vue'

import ChoosePassengerVue from '@/views/trade/components/ChoosePassenger.vue'
import ChooseHouseVue from '@/views/trade/rent/tradeCreate/components/ChooseHouse/index.vue'

import * as api from '@/api/trade/rent/detail/index'
import useJump from '@/hook/useJump'
import { useInfoStore } from '@/views/trade/rent/detail/store/useInfoStore'
import useDialog from '@/hook/useDialog'
import { PERM } from '@/directives/permission/Perm'

const infoStore = useInfoStore()
const { openDialog, closeDialog, dialog } = useDialog()
const { jumpQuery } = useJump()

const EditAmountModal = reactive({
  visible: false,
  amount: '',
})

const EditLoanModal = reactive({
  visible: false,
  amount: '',
})

const EditRemarkModal = reactive({
  visible: false,
  text: '',
})

/**
 * @description: 结案
 * @return {*}
 */
const caseClosed = async () => {
  const { id, version } = infoStore.primaryInfo
  ElMessageBox.confirm(`确定要改为结案状态吗?`, '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(async () => {
    await api.caseClosed({
      id,
      version,
    })
    ElMessage.success('结案成功!')
    infoStore.getInfo()
  })
}

/**
 * @description: 跳转到编辑交易
 * @return {*}
 */
const jumpEdit = () => {
  jumpQuery('RentTradeCreate', {
    dealId: infoStore.primaryId,
    pageType: 'edit',
  })
}

/**
 * @description: 关闭交易
 * @return {*}
 */
const closeTrade = async () => {
  const { id, version } = infoStore.primaryInfo
  ElMessageBox.confirm(`确定要改为关闭状态吗?`, '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(async () => {
    await api.closeTrade({
      id,
      version,
    })
    ElMessage.success('关闭成功!')
    infoStore.getInfo()
  })
}

/**
 * @description: 更换客源
 * @param {*} guestId
 * @param {*} guestDetailId
 * @return {*}
 */
const handlePassengerCallback = async ({ guestId, guestDetailId }) => {
  await api.setCustomer({
    id: infoStore.primaryId,
    guestId,
    guestDetailId,
    version: infoStore.primaryInfo.version,
  })
  ElMessage.success('更换客源成功!')
  infoStore.getInfo()
}

/**
 * @description: 更换房源
 * @param {*} id
 * @return {*}
 */
const handleHouseCallback = async ({ id }) => {
  await api.setHouse({
    id: infoStore.primaryId,
    houseId: id,
    version: infoStore.primaryInfo.version,
  })
  ElMessage.success('更换房源成功!')
  infoStore.getInfo()
}
</script>

<template>
  <div class="trade_info">
    <div class="main_info">
      <div class="jy-justify-between header">
        <div class="jy-align-center">
          <div class="title">{{ infoStore.primaryInfo.villageName }}</div>
          <span
            class="status_tag jy-align-center"
            :class="
              infoStore.primaryInfo.dealStatus === 2
                ? 'close_status_tag'
                : infoStore.primaryInfo.dealStatus === 3
                ? 'success_status_tag'
                : ''
            "
            >{{
              infoStore.enumMap['DealStateTypeEnum']?.find(
                (i) => i.code === infoStore.primaryInfo.dealStatus,
              )?.label
            }}</span
          >
        </div>
        <div>
          <el-button
            v-auth="[infoStore.primaryInfo.butPcPerm, PERM.deal_settle]"
            color="#D5ECE0"
            style="color: var(--jy-color-green)"
            @click="caseClosed"
            >结案</el-button
          >
          <el-button
            v-auth="[infoStore.primaryInfo.butPcPerm, PERM.deal_settle]"
            color="#DAE5FF"
            style="color: var(--jy-color-blue)"
            @click="jumpEdit"
            >编辑交易</el-button
          >
          <el-button
            v-auth="[infoStore.primaryInfo.butPcPerm, PERM.deal_close]"
            color="#FFD9DC"
            style="color: var(--jy-color-red)"
            @click="closeTrade"
            >关闭交易</el-button
          >
        </div>
      </div>
      <div class="jy-justify-between">
        <div>
          <div class="jy-align-center info_item">
            <div>
              {{ infoStore.primaryInfo.numBedroom }}室{{
                infoStore.primaryInfo.numLivingRoom
              }}厅{{ infoStore.primaryInfo.numKitchen }}厨{{
                infoStore.primaryInfo.numRestRoom
              }}卫{{ infoStore.primaryInfo.numBalcony }}阳台
            </div>
            <div style="margin-left: 6px">
              {{ infoStore.primaryInfo.buildArea }}㎡
            </div>
          </div>
          <div class="jy-align-center info_item">
            <div>
              {{ infoStore.primaryInfo.regionName }}-{{
                infoStore.primaryInfo.areaName
              }}
            </div>
          </div>
          <div class="jy-align-center info_item">
            <div>
              朝向：{{
                infoStore.enumMap['HousePurposeEnum']?.find(
                  (i) => i.code === infoStore.primaryInfo.direction,
                )?.label
              }}
              | 楼层{{ infoStore.primaryInfo.floor }}/{{
                infoStore.primaryInfo.maxFloor
              }}
              | 建筑年代:{{ infoStore.primaryInfo.buildYear }} | 房屋用途:{{
                infoStore.enumMap['HousePurposeEnum']?.find(
                  (i) => i.code === infoStore.primaryInfo.purpose,
                )?.label
              }}
            </div>
          </div>
        </div>
        <div>
          <div class="jy-align-center jy-justify-start info_item">
            <div>交易编号：</div>
            <span>{{ infoStore.primaryInfo.dealCode }}</span>
          </div>
          <div class="jy-align-center jy-justify-start info_item">
            <div>房源编号：</div>
            <el-link
              type="primary"
              @click="
                jumpQuery('rentDetail', {
                  id: infoStore.primaryInfo.houseId,
                })
              "
            >
              {{ infoStore.primaryInfo.houseCode }}
            </el-link>
            <el-link
              v-auth="[infoStore.primaryInfo.butPcPerm, PERM.change_house]"
              type="primary"
              class="link"
              @click="openDialog('ChooseHouseVue')"
              >更换</el-link
            >
          </div>
          <div class="jy-align-center jy-justify-start info_item">
            <div>客源编号：</div>
            <el-link
              type="primary"
              @click="
                jumpQuery('customerDetail', {
                  guestId: infoStore.primaryInfo.guestId,
                })
              "
            >
              {{ infoStore.primaryInfo.guestCode }}
            </el-link>
            <el-link
              v-auth="[infoStore.primaryInfo.butPcPerm, PERM.change_guest]"
              type="primary"
              class="link"
              @click="openDialog('ChoosePassengerVue')"
              >更换</el-link
            >
          </div>
        </div>
      </div>
    </div>
    <div class="sub_info">
      <el-row class="info_item">
        <el-col :span="8" class="jy-flex-row">
          <div class="key">创建人:</div>
          <div class="value">{{ infoStore.primaryInfo.makerUserName }}</div>
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">创建人部门:</div>
          <div class="value">{{ infoStore.primaryInfo.makerDeptName }}</div>
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">创建时间:</div>
          <div class="value">{{ infoStore.primaryInfo.makerDate }}</div>
        </el-col>
      </el-row>
      <el-row class="info_item">
        <el-col :span="8" class="jy-flex-row">
          <div class="key">交易类型:</div>
          <div class="value">
            {{
              infoStore.enumMap['DealTypeEnum']?.find(
                (i) => i.code === infoStore.primaryInfo.dealType,
              )?.label
            }}
          </div>
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">月租金额:</div>
          <div class="value">{{ infoStore.primaryInfo.leaseAmount }}元</div>
          <el-link
            v-auth="[infoStore.primaryInfo.butPcPerm, PERM.update_lease_amount]"
            type="primary"
            class="link"
            @click="
              () => {
                EditAmountModal.visible = true
                EditAmountModal.amount = ''
              }
            "
            >修改</el-link
          >
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">付款周期:</div>
          <div class="value">
            {{ infoStore.primaryInfo.payPeriodName }}
          </div>
          <el-link
            v-auth="[infoStore.primaryInfo.butPcPerm, PERM.update_pay_peroid]"
            type="primary"
            class="link"
            @click="
              () => {
                EditLoanModal.visible = true
                EditLoanModal.amount = ''
              }
            "
            >修改</el-link
          >
        </el-col>
      </el-row>
      <el-row class="info_item">
        <el-col :span="24" class="jy-flex-row">
          <div class="key">租赁到期日:</div>
          <div class="value">
            {{ infoStore.primaryInfo.leaseStartDate }}至
            {{ infoStore.primaryInfo.leaseFinishDate }}
          </div>
        </el-col>
      </el-row>
      <el-row class="info_item">
        <el-col :span="24" class="jy-flex-row">
          <div class="key">备注:</div>
          <div class="value">
            <el-tooltip placement="top">
              <template #content>{{ infoStore.primaryInfo.remarks }}</template>
              <div>{{ infoStore.primaryInfo.remarks }}</div>
            </el-tooltip>
          </div>
          <el-link
            v-auth="[infoStore.primaryInfo.butPcPerm, PERM.edit_remark]"
            type="primary"
            class="link"
            @click="
              () => {
                EditRemarkModal.visible = true
                EditRemarkModal.text = ''
              }
            "
            >修改</el-link
          >
        </el-col>
      </el-row>
    </div>
  </div>
  <EditAmountModalVue
    :visible="EditAmountModal.visible"
    title="修改成交金额"
    :amount="EditAmountModal.amount"
    @close="
      () => {
        EditAmountModal.visible = false
        infoStore.getInfo()
      }
    "
  />
  <EditLoanModalVue
    :visible="EditLoanModal.visible"
    title="修改付款方式"
    :amount="EditLoanModal.amount"
    @close="
      () => {
        EditLoanModal.visible = false
        infoStore.getInfo()
      }
    "
  />

  <EditRemarkModalVue
    :visible="EditRemarkModal.visible"
    title="编辑备注"
    :text="EditRemarkModal.text"
    @close="
      () => {
        EditRemarkModal.visible = false
        infoStore.getInfo()
      }
    "
  />

  <ChoosePassengerVue
    v-if="dialog['ChoosePassengerVue']"
    @close="closeDialog(['ChoosePassengerVue'])"
    @complete="handlePassengerCallback"
  />
  <ChooseHouseVue
    v-if="dialog['ChooseHouseVue']"
    @close="closeDialog(['ChooseHouseVue'])"
    @complete="handleHouseCallback"
  />
</template>

<style lang="scss" scoped>
.trade_info {
  .main_info {
    border-bottom: 1px solid #dbdee9;
    padding: 24px 22px;

    .header {
      margin-bottom: 16px;

      .title {
        font-size: 22px;
        font-weight: 600;
        color: #1f2329;
      }

      .status_tag {
        position: relative;
        margin-left: 10px;
        width: 76px;
        height: 26px;
        background: var(--jy-color-blue);
        border-radius: 2px;
        font-size: 12px;
        font-weight: 500;
        color: #ffffff;
        padding-left: 22px;

        cursor: pointer;

        &::before {
          content: '';
          position: absolute;
          width: 6px;
          height: 6px;
          background: #ffffff;
          border-radius: 180px;
          left: 12px;
        }
      }
      .close_status_tag {
        background: var(--jy-color-grey);
      }
      .success_status_tag {
        background: var(--jy-color-green);
      }
    }

    .info_item {
      margin-bottom: 12px;
      font-size: 14px;
      font-weight: 400;
      color: #1f2329;

      .link {
        margin-left: 16px;
      }
    }
  }

  .sub_info {
    padding: 8px 22px;
    padding-bottom: 30px;

    .info_item {
      margin-bottom: 12px;
      font-size: 14px;
      font-weight: 400;
      color: #1f2329;

      .key {
        font-size: 14px;
        font-weight: 400;
        color: #989ea6;
        white-space: nowrap;
      }

      .value {
        font-size: 14px;
        font-weight: 400;
        color: #1f2329;
        margin-left: 14px;
        padding-right: 6px;
      }

      .link {
        margin-left: 16px;
      }
    }
  }
}
</style>
