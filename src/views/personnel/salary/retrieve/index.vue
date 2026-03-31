<!--
 * @Description: 工资收回
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-11 15:25:12
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-19 15:17:25
-->
<script setup lang="ts">
import useJump from '@/hook/useJump'
import { shortcuts } from '@/utils/utils'
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'
import useList from '@/views/personnel/salary/retrieve/hook/useList'
import AddRetrieveDialog from '@/views/personnel/salary/retrieve/dialog/AddRetrieveDialog.vue'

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
  handleWithdraw,
} = useList()

onMounted(() => {
  init()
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
      <QueryBox
        has-add
        add-perm-name="takeBackControllers:add"
        @add="openDialog('AddRetrieveDialog')"
        @search="handleSearch"
        @reset="handleReset"
      >
        <template #show>
          <QueryItem label="单据编号">
            <el-input
              v-model.trim="listState.search.code"
              placeholder="请输入单据编号"
            />
          </QueryItem>
          <QueryItem label="人员">
            <PeopleSearch
              has-format
              v-model="listState.search.userIdList"
              @format="(res) => (listState.search.userId = res.id)"
            />
          </QueryItem>
        </template>
        <template #hide>
          <QueryItem label="部门">
            <DeptSearch
              has-format
              v-model="listState.search.deptIdList"
              :check-strictly="true"
              @format="(res) => (listState.search.deptId = res.id)"
            />
          </QueryItem>
          <QueryItem label="制单人">
            <PeopleSearch
              has-format
              v-model="listState.search.makeUserIdList"
              @format="(res) => (listState.search.makeUserId = res.id)"
            />
          </QueryItem>
          <QueryItem label="单据日期">
            <el-date-picker
              v-model="listState.search.makeTimes"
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
          <QueryItem label="在职状态">
            <el-select
              v-model="listState.search.flagDimission"
              placeholder="请选择"
              filterable
              class="jy-el-select"
            >
              <el-option label="不限" value="" />
              <el-option label="在职" :value="1" />
              <el-option label="离职" :value="2" />
            </el-select>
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
    >
      <el-table-column label="单据编号" prop="code" min-width="140" />
      <el-table-column label="人员姓名" prop="userName" min-width="100" />
      <el-table-column label="部门" prop="deptName" min-width="140" />
      <el-table-column label="身份证号" prop="idCard" min-width="200" />
      <el-table-column label="交款金额" prop="paySum" min-width="100" />
      <el-table-column label="职务" prop="postName" min-width="100" />
      <el-table-column
        label="是否在职"
        prop="flagDimissionName"
        min-width="100"
      />
      <el-table-column
        label="结算方式"
        prop="settleModesName"
        min-width="100"
      />
      <el-table-column label="银行信息" prop="bankMsg" min-width="140" />
      <el-table-column label="流水号" prop="serialNumber" min-width="130" />
      <el-table-column label="备注" prop="remark" min-width="120" />
      <el-table-column label="制单人" prop="makeUserIdName" min-width="100" />
      <el-table-column label="单据时间" prop="makeTime" min-width="160" />
      <el-table-column label="状态" prop="checkStateName" min-width="100" />
      <el-table-column
        label="发放状态"
        prop="settleStateName"
        min-width="100"
      />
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

    <!-- 新增工资收回 -->
    <AddRetrieveDialog
      v-if="dialog[`AddRetrieveDialog`]"
      @close="closeDialog('AddRetrieveDialog')"
      @submit="closeDialog('AddRetrieveDialog'), refresh()"
    />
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
