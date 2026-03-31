<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'

import * as api from '@/api/trade/limit/detail/index'
import useJump from '@/hook/useJump'
import { useInfoStore } from '@/views/trade/limitTime/detail/store/useInfoStore'
import useDialog from '@/hook/useDialog'
import { PERM } from '@/directives/permission/Perm'

const infoStore = useInfoStore()
const { openDialog, closeDialog, dialog } = useDialog()
const { jumpQuery } = useJump()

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
  jumpQuery('LimitTimeTradeCreate', {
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

const createBuyTrade = () => {
  api.createBuyOrSaleTrade({
    id: infoStore.primaryInfo.id,
    clinchType: 1,
  })
}

const createSaleTrade = () => {
  api.createBuyOrSaleTrade({
    id: infoStore.primaryInfo.id,
    clinchType: 2,
  })
}
</script>

<template>
  <div class="trade_info">
    <div class="main_info">
      <div class="jy-justify-between header">
        <div class="jy-align-center">
          <div class="title">{{ infoStore.primaryInfo.nameVillage }}</div>
          <span
            class="status_tag jy-align-center"
            :class="
              infoStore.primaryInfo.dealState === 2
                ? 'close_status_tag'
                : infoStore.primaryInfo.dealState === 3
                ? 'success_status_tag'
                : ''
            "
            >{{
              infoStore.enumMap['DealStateTypeEnum']?.find(
                (i) => i.code === infoStore.primaryInfo.dealState,
              )?.label
            }}</span
          >
        </div>
        <div>
          <el-button
            v-auth="[infoStore.primaryInfo.butPcPerm, PERM.add_buy_deal]"
            color="#DAE5FF"
            style="color: var(--jy-color-blue)"
            @click="createBuyTrade"
            >新增买入交易</el-button
          >
          <el-button
            v-auth="[infoStore.primaryInfo.butPcPerm, PERM.add_sale_deal]"
            color="#DAE5FF"
            style="color: var(--jy-color-blue)"
            @click="createSaleTrade"
            >新增卖出交易</el-button
          >
          <el-button
            v-auth="[infoStore.primaryInfo.butPcPerm, PERM.deal_settle]"
            color="#D5ECE0"
            style="color: var(--jy-color-green)"
            @click="caseClosed"
            >结案</el-button
          >
          <el-button
            v-auth="[infoStore.primaryInfo.butPcPerm, PERM.deal_edit]"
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
              {{ infoStore.primaryInfo.num }}
            </div>
            <div style="margin-left: 6px">
              {{ infoStore.primaryInfo.buildArea }}㎡
            </div>
          </div>
          <div class="jy-align-center info_item">
            <div>
              {{ infoStore.primaryInfo.siteName }}
            </div>
          </div>
          <div class="jy-align-center info_item">
            <div>
              朝向：{{ infoStore.primaryInfo.directionName }} | 楼层{{
                infoStore.primaryInfo.floorName
              }}
              | 房屋用途:{{ infoStore.primaryInfo.purposeName }}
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
                jumpQuery('secondHandDetail', {
                  id: infoStore.primaryInfo.secondId,
                })
              "
            >
              {{ infoStore.primaryInfo.secondCode }}
            </el-link>
          </div>
        </div>
      </div>
    </div>
    <div class="sub_info">
      <el-row class="info_item">
        <el-col :span="8" class="jy-flex-row">
          <div class="key">交易类型:</div>
          <div class="value">
            {{ infoStore.primaryInfo.dealTypeName }}
          </div>
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">成交金额:</div>
          <div class="value">{{ infoStore.primaryInfo.dealPrice }}元</div>
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">业务人员:</div>
          <div class="value">
            {{ infoStore.primaryInfo.businessUserName }}
          </div>
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">原维护人:</div>
          <div class="value">
            {{ infoStore.primaryInfo.houseAccendantUserName }}
          </div>
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">创建人:</div>
          <div class="value">{{ infoStore.primaryInfo.createByName }}</div>
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">创建人部门:</div>
          <div class="value">{{ infoStore.primaryInfo.createDeptName }}</div>
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">创建时间:</div>
          <div class="value">{{ infoStore.primaryInfo.createTime }}</div>
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">销售开始日期:</div>
          <div class="value">{{ infoStore.primaryInfo.sellStartDate }}</div>
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">销售结束日期:</div>
          <div class="value">{{ infoStore.primaryInfo.sellEndDate }}</div>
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
        </el-col>
      </el-row>
    </div>
  </div>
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
  }

  .sub_info {
    padding: 8px 22px;
    padding-bottom: 30px;

    .info_item {
      font-size: 14px;
      font-weight: 400;
      color: #1f2329;

      .key {
        font-size: 14px;
        font-weight: 400;
        color: #989ea6;
        white-space: nowrap;
        margin-bottom: 12px;
      }

      .value {
        font-size: 14px;
        font-weight: 400;
        color: #1f2329;
        margin-left: 14px;
        padding-right: 6px;
        margin-bottom: 12px;
      }

      .link {
        margin-left: 16px;
      }
    }
  }
}
</style>
