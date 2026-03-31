<!--
 * @Author: bowen
 * @Date: 2023-03-01 16:10:23
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 19:25:19
 * @Description: 投资及分润管理
-->
<script setup lang="ts">
import TitleBarVue from '@/components/TitleBar/index.vue'

import * as api from '@/api/trade/limit/detail/revenueShare'

import SetPeopleModalVue from '@/views/trade/limitTime/detail/components/RevenueShare/components/SetPeopleModal.vue'
import InvestorsModalVue from '@/views/trade/limitTime/detail/components/RevenueShare/components/InvestorsModal.vue'
import ReturnModalVue from '@/views/trade/limitTime/detail/components/RevenueShare/components/ReturnModal.vue'

import { useRevenueShareStore } from '@/views/trade/limitTime/detail/store/useRevenueShareStore'
import { PERM } from '@/directives/permission/Perm'

const revenueShareStore = useRevenueShareStore()

const isShow = ref(true)
const SetPeopleModal = reactive({
  visible: false,
  title: '',
  data: {},
})
const InvestorsModal = reactive({
  visible: false,
  title: '',
  type: 'add',
  data: {},
})
const ReturnModal = reactive({
  visible: false,
  title: '',
  type: 'add',
  data: {},
})

/**
 * @description: 修改 voucherType 7:收款单 8:返还单
 * @param {*} row
 * @return {*}
 */
const handleEdit = (row) => {
  if (row.voucherType === 7) {
    InvestorsModal.data = row
    InvestorsModal.title = '修改投资收款单'
    InvestorsModal.type = 'edit'
    InvestorsModal.visible = true
  } else if (row.voucherType === 8) {
    ReturnModal.data = row
    ReturnModal.title = '修改投资返还单'
    ReturnModal.type = 'edit'
    ReturnModal.visible = true
  }
}

/**
 * @description: 撤回
 * @return {*}
 */
const handleWithDrawn = async (id) => {
  await api.investmentRecordWithDrawn({ voucherId: id })
}

/**
 * @description: 作废
 * @return {*}
 */
const handleNullify = async (id) => {
  await api.investmentRecordNullify({ voucherId: id })
}

revenueShareStore.getList()
</script>

<template>
  <div style="padding: 24px">
    <div class="card">
      <div class="card_header jy-align-center jy-justify-between">
        <div class="jy-align-center">
          <div class="card_header_title">投资款及分润</div>
          <div class="card_header_amount">
            利润/亏损：{{ revenueShareStore.investmentProfitsList.profit }}元
          </div>
        </div>

        <div
          class="card_header_right jy-align-center"
          style="margin-right: 29px"
        >
          <div>
            <!-- TODO: 按钮权限 -->
            <el-button
              v-auth="['dealLimitFlashInfo:setPeople']"
              plain
              @click="
                () => {
                  SetPeopleModal.visible = true
                  SetPeopleModal.title = `设置投资人`
                }
              "
            >
              设置投资人
            </el-button>
          </div>

          <div
            class="card_header_right jy-align-center"
            style="margin-left: 29px"
            @click="
              () => {
                isShow = !isShow
              }
            "
          >
            <el-link
              type="primary"
              style="margin-right: 9px; user-select: none"
            >
              {{ isShow ? '收起' : '展开' }}
            </el-link>
          </div>
        </div>
      </div>
      <Transition name="detail">
        <div v-show="isShow" :gutter="24" class="card_content">
          <el-table
            :data="revenueShareStore.investmentProfitsList.detailVOList || []"
          >
            <el-table-column prop="investRoleName" label="角色">
              <template #header>
                <div class="jy-align-center">
                  <div>角色</div>
                  <el-popover placement="bottom" :width="400" trigger="hover">
                    <template #reference>
                      <IconifyIconOffline icon="question-filled" />
                    </template>
                    <div>
                      <div>业务规则：</div>
                      <div>一级投资人分润=利润*分润比例</div>
                      <div>二级投资人分润=(利润-一级投资人分润)*分润比例</div>
                      <div>
                        三级投资人分润=(利润-二级投资人分润-一级投资人分润)*分润比例
                      </div>
                      <div>
                        四级投资人分润=(利润-三级投资人分润-二级投资人分润-一级投资人分润)*分润比例
                      </div>
                      <div>
                        2.设置投资人：在"财务管理-设置投资利润比例"设置投资利润比例后不可再修改投资人
                      </div>
                    </div>
                  </el-popover>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="investUserName" label="投资人" />
            <el-table-column prop="investDeptName" label="部门" />
            <el-table-column prop="investPrice" label="投资金额(元)" />
            <el-table-column prop="investRatio" label="投资比例(%)" />
            <el-table-column prop="profitRatio" label="分润/亏损比例(%)" />
            <el-table-column prop="profitPrice" label="分润/亏损金额(元)" />
            <el-table-column label="操作">
              <template #default="{ row }">
                <div class="jy-table-operator-box">
                  <el-link
                    v-auth="[row.butPcPerm, PERM.deal_add_invest]"
                    type="primary"
                    @click="
                      () => {
                        InvestorsModal.visible = true
                        InvestorsModal.title = `新增投资收款单`
                        InvestorsModal.type = 'add'
                        InvestorsModal.data = row
                      }
                    "
                    >投资</el-link
                  >
                  <el-link
                    v-auth="[row.butPcPerm, PERM.deal_add_return]"
                    type="primary"
                    @click="
                      () => {
                        ReturnModal.visible = true
                        ReturnModal.title = `新增投资返还单`
                        ReturnModal.type = 'add'
                        ReturnModal.data = row
                      }
                    "
                    >返还</el-link
                  >
                </div>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </Transition>
    </div>
    <TitleBarVue>
      <template #title>投资记录</template>
    </TitleBarVue>
    <el-table :data="revenueShareStore.investmentRecordList">
      <el-table-column prop="voucherCode" label="单据编号"></el-table-column>
      <el-table-column prop="voucherTypeName" label="类型"></el-table-column>
      <el-table-column prop="investDetail" label="投资明细"></el-table-column>
      <el-table-column prop="amount" label="单据金额(元)"></el-table-column>
      <el-table-column prop="makerDate" label="制单时间"></el-table-column>
      <el-table-column prop="voucherStatusName" label="状态">
        <!-- <template #default> </template> -->
      </el-table-column>
      <el-table-column label="操作">
        <template #default="{ row }">
          <div class="jy-table-operator-box">
            <el-link v-auth="[row.butPcPerm, PERM.see_info]" type="primary"
              >查看详情</el-link
            >
            <el-link
              v-auth="[row.butPcPerm, PERM.edit]"
              type="primary"
              @click="handleEdit(row)"
              >修改</el-link
            >
            <!-- TODO: 按钮权限待定 -->
            <el-link
              v-auth="[row.butPcPerm, PERM.VOUCHER_RETRACT]"
              type="primary"
              @click="handleWithDrawn(row.id)"
              >撤回</el-link
            >
            <el-link
              v-auth="[row.butPcPerm, PERM.VOUCHER_TO_VOID]"
              type="primary"
              @click="handleNullify(row.id)"
              >作废</el-link
            >
          </div>
        </template>
      </el-table-column>
    </el-table>
    <SetPeopleModalVue
      :visible="SetPeopleModal.visible"
      :title="SetPeopleModal.title"
      :data="SetPeopleModal.data"
      @close="SetPeopleModal.visible = false"
      @complete="revenueShareStore.getList()"
    />
    <InvestorsModalVue
      :visible="InvestorsModal.visible"
      :title="InvestorsModal.title"
      :data="InvestorsModal.data"
      :type="InvestorsModal.type"
      @close="InvestorsModal.visible = false"
      @complete="revenueShareStore.getList()"
    />
    <ReturnModalVue
      :visible="ReturnModal.visible"
      :title="ReturnModal.title"
      :data="ReturnModal.data"
      :type="ReturnModal.type"
      @close="ReturnModal.visible = false"
      @complete="revenueShareStore.getList()"
    />
  </div>
</template>

<style lang="scss" scoped>
.card {
  width: 100%;
  min-width: 450px;
  // height: 382px;
  background: #ffffff;
  border-radius: 5px;
  border: 1px solid #dbdee9;
  margin-bottom: 24px;
  .card_header {
    width: 100%;
    height: 58px;
    margin-top: 22px;
    background: linear-gradient(270deg, #ffffff 0%, #e2ebff 100%);
    margin-bottom: 22px;
    .card_header_title {
      font-size: 16px;
      font-weight: 600;
      margin-left: 16px;
      color: #3370ff;
    }
    .card_header_amount {
      font-size: 14px;
      font-weight: 400;
      color: #1f2329;
      margin-left: 32px;
    }
  }
  .card_content {
    padding: 0 24px;
    margin-bottom: 24px;
    .card_content_header {
      border-top: 1px solid #e5e7eb;
      border-left: 1px solid #e5e7eb;
      border-right: 1px solid #e5e7eb;
      padding: 14px 18px;
    }
  }
  .card_content_title {
    font-size: 16px;
    font-weight: 600;
    color: #1f2329;
  }
}
:deep(.el-table__footer-wrapper) {
  .el-table__cell {
    background: rgba(51, 112, 255, 0.07);
    border-color: rgba(51, 112, 255, 0.37);
    border-top-width: 1px;
    z-index: 9;
    &:nth-child(1) {
      border-left-width: 1px;
    }
  }
}
@keyframes show {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
.detail-enter-active {
  animation: show 1s;
}
.detail-leave-active {
  animation: show 0.5s reverse;
}
</style>
