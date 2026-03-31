<!--
 * @Description: 工资处理申请
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-10 21:53:17
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-19 13:17:29
-->
<script setup lang="ts">
import useJump from '@/hook/useJump'
import { shortcuts } from '@/utils/utils'
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'
import useList from '@/views/personnel/salary/apply/hook/useList'

const applyList = ref([])
const { jumpQuery } = useJump()
const { dialog, openDialog, closeDialog } = useDialog()
const {
  init,
  enumMap,
  listState,
  setMaxHeight,
  refresh,
  handleSearch,
  handleReset,
  handleCurrentChange,
  handleSizeChange,
  handleSortChange,
  handleWithdraw,
} = useList(openDialog)

onMounted(() => {
  init()
  applyList.value = [
    {
      content: 'Custom icon',
      timestamp: '2018-04-12 20:46',
      color: '#0bbd87',
    },
    {
      content: 'Custom color',
      timestamp: '2018-04-03 20:46',
      color: '#0bbd87',
    },
  ]
})
</script>

<template>
  <TableBox
    :show-setting="false"
    :total="listState.total"
    :current="listState.search.current"
    :size="listState.search.size"
    content-padding="0"
    @ready="setMaxHeight"
    @currentChange="handleCurrentChange"
    @sizeChange="handleSizeChange"
  >
    <template #header>
      <QueryBox :has-add="false" @search="handleSearch" @reset="handleReset">
        <template #show>
          <QueryItem label="申请人">
            <PeopleSearch
              has-format
              v-model="listState.search.applyUserIdList"
              placeholder="请选择申请人"
              @format="(res) => (listState.search.applyUserId = res.id)"
            />
          </QueryItem>
          <QueryItem label="状态">
            <el-select
              v-model="listState.search.checkState"
              placeholder="请选择"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['CheckStatusEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
        </template>
        <template #hide>
          <QueryItem label="申请单号">
            <el-input
              v-model.trim="listState.search.applyCode"
              placeholder="请输入申请单号"
            />
          </QueryItem>
          <QueryItem label="申请类型">
            <el-select
              v-model="listState.search.applyType"
              placeholder="请选择"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['WageApplyTypeEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
          <QueryItem label="申请日期">
            <el-date-picker
              v-model="listState.search.applyTimes"
              type="daterange"
              unlink-panels
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              :shortcuts="shortcuts"
              size="default"
              format="YYYY/MM/DD"
              value-format="YYYY-MM-DD"
            />
          </QueryItem>
          <QueryItem label="交易编号">
            <el-input
              v-model.trim="listState.search.dealCode"
              placeholder="请输入交易编号"
            />
          </QueryItem>
          <QueryItem label="业务项目单">
            <el-input
              v-model.trim="listState.search.businessVoucherCode"
              placeholder="请输入业务项目单"
            />
          </QueryItem>
        </template>
      </QueryBox>
    </template>
    <el-table
      ref="tableRef"
      border
      row-key="id"
      :data="listState.tableData"
      :max-height="listState.maxHeight"
      @sort-change="handleSortChange"
    >
      <el-table-column label="申请单号" prop="applyCode" min-width="140" />
      <el-table-column label="申请人" prop="applyUserName" min-width="100" />
      <el-table-column
        label="申请人部门"
        prop="applyDeptName"
        min-width="140"
      />
      <el-table-column label="操作金额" prop="operateSum" min-width="100" />
      <el-table-column label="申请类型" prop="applyTypeName" min-width="100" />
      <el-table-column label="申请原因" prop="applyCause" min-width="140" />
      <el-table-column
        label="互转接收人"
        prop="acceptUserName"
        min-width="110"
      />
      <el-table-column
        label="接收人部门"
        prop="acceptDeptName"
        min-width="140"
      />
      <el-table-column
        label="业绩批次号"
        prop="periodPNumber"
        min-width="100"
      />
      <el-table-column label="交易编号" min-width="150">
        <template #default="{ row }">
          <!-- TODO:跳转到交易详情  @click="jumpQuery('customerDetail', { guestId: row.id })" -->
          <el-button link type="primary">{{ row.dealCode }}</el-button>
        </template>
      </el-table-column>
      <el-table-column
        label="业务项目单编号"
        prop="businessVoucherCode"
        min-width="150"
      />
      <el-table-column
        label="工资类型"
        prop="projectTypeName"
        min-width="100"
      />
      <el-table-column label="申请时间" prop="applyTime" min-width="160" />
      <el-table-column label="状态" prop="checkStateName" min-width="100" />
      <el-table-column
        label="操作"
        min-width="200"
        align="center"
        fixed="right"
      >
        <template #default="{ row }">
          <el-button
            v-auth="[row.butPcPerm, PERM.recall]"
            link
            type="primary"
            @click="handleWithdraw(row)"
            >撤回</el-button
          >
          <el-popover placement="left" :width="400" trigger="click">
            <template #reference>
              <el-button
                v-auth="[row.butPcPerm, PERM.see_check]"
                link
                type="primary"
                @click="openDialog('ChangePayeeBankDialog', row)"
                >查看审核信息</el-button
              >
            </template>
            <div class="popover-panel-box">
              <el-timeline>
                <el-timeline-item
                  color="#0bbd87"
                  hide-timestamp
                  :timestamp="row.checkTime"
                >
                  <div class="apply-panel-box">
                    <div class="panel-status">{{ row.checkStateName }}</div>
                    <div class="panel-content">
                      <div class="content-line">
                        <div class="title">{{ row.checkUserName }}</div>
                        <div>{{ row.checkTime }}</div>
                        <div>{{ row.checkDeptName }}</div>
                      </div>
                      <div class="content-des" v-if="row.checkState === 5">
                        <span class="sub-title">驳回原因：</span>
                        <span>{{ row.rejectReason }}</span>
                      </div>
                    </div>
                  </div>
                </el-timeline-item>
              </el-timeline>
            </div>
          </el-popover>
        </template>
      </el-table-column>
    </el-table>
  </TableBox>
</template>

<style lang="scss" scoped>
.apply-panel-box {
  display: flex;
  gap: 10px;
  .panel-status {
    font-weight: bold;
  }
  .panel-content {
    .content-line {
      display: flex;
      align-items: center;
      gap: 10px;
      color: #9e9e9e;
      .title {
        color: #303133;
      }
    }
    .content-des {
      padding: 10px 0px;
      background: #f6f9ff;
      .sub-title {
        color: #303133;
      }
    }
  }
}
</style>
