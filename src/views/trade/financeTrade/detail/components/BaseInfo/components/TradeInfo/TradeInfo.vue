<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { useInfoStore } from '@/views/trade/financeTrade/detail/store/useInfoStore'

import * as api from '@/api/trade/finance/detail/index'
import useJump from '@/hook/useJump'
import { PERM } from '@/directives/permission/Perm'

const infoStore = useInfoStore()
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
  jumpQuery('FinanceTradeCreate', {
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
</script>

<template>
  <div class="trade_info">
    <div class="main_info">
      <div class="jy-justify-between header">
        <div class="jy-align-center">
          <div class="title">交易信息</div>
          <span
            class="status_tag jy-align-center"
            :class="
              infoStore.primaryInfo.dealStatus === 2
                ? 'close_status_tag'
                : infoStore.primaryInfo.dealStatus === 3
                ? 'success_status_tag'
                : ''
            "
          >
            {{
              infoStore.enumMap['DealStateTypeEnum']?.find(
                (i) => i.code === infoStore.primaryInfo.dealStatus,
              )?.label
            }}
          </span>
        </div>
        <div>
          <el-button
            v-auth="[infoStore.primaryInfo.butPcPerm, PERM.deal_settle]"
            color="#D5ECE0"
            style="color: var(--jy-color-green)"
            @click="caseClosed"
          >
            结案
          </el-button>
          <el-button
            v-auth="[infoStore.primaryInfo.butPcPerm, PERM.deal_edit]"
            color="#DAE5FF"
            style="color: var(--jy-color-blue)"
            @click="jumpEdit"
          >
            编辑交易
          </el-button>
          <el-button
            v-auth="[infoStore.primaryInfo.butPcPerm, PERM.deal_close]"
            color="#FFD9DC"
            style="color: var(--jy-color-red)"
            @click="closeTrade"
          >
            关闭交易
          </el-button>
        </div>
      </div>
      <div class="jy-justify-end">
        <div>
          <div class="jy-align-center jy-justify-start info_item">
            <div>交易编号：</div>
            <span>{{ infoStore.primaryInfo.dealCode }}</span>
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
          </div>
        </div>
      </div>
    </div>
    <div class="sub_info">
      <el-row class="info_item">
        <el-col :span="8" class="jy-flex-row">
          <div class="key">贷款金额:</div>
          <div class="value">{{ infoStore.primaryInfo.loanPrice }}万元</div>
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">贷款类型:</div>
          <div class="value">{{ infoStore.primaryInfo.loanTypeName }}</div>
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">贷款银行:</div>
          <div class="value">{{ infoStore.primaryInfo.loanBank }}</div>
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">贷款年限:</div>
          <div class="value">{{ infoStore.primaryInfo.loanTermName }}</div>
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">佣金:</div>
          <div class="value">
            {{ infoStore.primaryInfo.commissionAmount }}元
          </div>
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">居间方:</div>
          <div class="value">{{ infoStore.primaryInfo.middleSide }}</div>
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">创建人:</div>
          <div class="value">{{ infoStore.primaryInfo.makerUserName }}</div>
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">创建部门:</div>
          <div class="value">{{ infoStore.primaryInfo.makerDeptName }}</div>
        </el-col>
        <el-col :span="8" class="jy-flex-row">
          <div class="key">创建时间:</div>
          <div class="value">{{ infoStore.primaryInfo.makerDate }}</div>
        </el-col>
        <el-col :span="24" class="jy-flex-row">
          <div class="key">备注:</div>
          <div class="value">
            <el-tooltip placement="top">
              <template #content>{{ infoStore.primaryInfo.remark }}</template>
              <div>
                {{ infoStore.primaryInfo.remark }}
              </div>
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
        margin-bottom: 12px;
        white-space: nowrap;
      }
      .value {
        font-size: 14px;
        font-weight: 400;
        color: #1f2329;
        margin-left: 14px;
        margin-right: 6px;
      }
      .link {
        margin-left: 16px;
      }
    }
  }
}
</style>
