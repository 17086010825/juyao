<!-- 申请确认 -->
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { PERM } from '@/directives/permission/Perm'
import peopleSearch from '@/components/linkage/peopleSearch.vue'
import RejectDialog from '@/components/Reject/index.vue'
import { examineWarrant } from '@/api/port'
import { useState, useTable } from './hooks'
const clearFlag = ref()
const { searchParams } = useState()
const { tableData, tableTotal, isLoading, getTableList, listParams, reject } = useTable()

getTableList()

/**
 * @description:搜索
 * @return {*}
 */
const onSearch = () => {
  // 扣款人
  const deductionUserIdList = searchParams.deductionUserIdList
  if (deductionUserIdList.length) {
    searchParams.deductionUserId = deductionUserIdList[deductionUserIdList.length - 1]
  }
  // 申请人
  const userIdList = searchParams.userIdList
  if (userIdList.length) {
    searchParams.userId = userIdList[userIdList.length - 1]
  }
  getTableList(searchParams)
}
/**
 * @description: 重置
 * @return {*}
 */
const onReset = () => {
  for (const key in searchParams) {
    if (Object.prototype.hasOwnProperty.call(searchParams, key)) {
      searchParams[key] = null
    }
  }
  clearFlag.value = true
  nextTick(() => {
    clearFlag.value = false
  })
  getTableList()
}
/**
 * @description: 通过
 * @param {*} id
 * @return {*}
 */
const approvalClick = (row) => {
  ElMessageBox.confirm('确定审批通过此项?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      const params = {
        id: row.id,
        examineStatus: 2,
        version: row.version,
      }
      return examineWarrant(params)
    })
    .then((res: any) => {
      if (res.code === 200) {
        ElMessage({
          type: 'success',
          message: '审批通过!',
        })
        getTableList()
      }
    })
    .catch()
}

/**
 * @description: 驳回
 * @param {*} id
 * @return {*}
 */
const rejectClick = (row) => {
  reject.id = row.id
  reject.visible = true
  reject.version = row.version
}

/**
 * @description: 驳回意见提交
 * @param {*} text
 * @return {*}
 */
const handleRejectSubmit = (text) => {
  reject.loading = true
  examineWarrant({
    id: reject.id,
    examineStatus: 3,
    version: reject.version,
    examineReasons: text,
  })
    .then((res) => {
      reject.loading = false
      if (res.code === 200) {
        ElMessage.success('驳回成功')
        reject.visible = false
        getTableList()
      }
    })
    .catch(() => {
      reject.loading = false
    })
}

/**
 * @description: 分页
 * @param {*}
 * @return {*}
 */
const handleCurrentChange = (current: number) => {
  listParams.current = current
  getTableList()
}
const sizeChange = (size: number) => {
  listParams.size = size
  getTableList()
}
</script>

<template>
  <div>
    <TableBox
      :show-setting="false"
      :loading="isLoading"
      :total="tableTotal"
      :show-add="false"
      :current="listParams.current"
      :size="listParams.size"
      @currentChange="handleCurrentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox :has-more="true" @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem label="申请人">
              <peopleSearch ref="peopleSearchRef" v-model="searchParams.userIdList" />
            </QueryItem>
            <QueryItem label="扣款人">
              <peopleSearch ref="peopleSearchRef" v-model="searchParams.deductionUserIdList"
            /></QueryItem>
          </template>
          <template #hide>
            <QueryItem label="申请日期">
              <div class="search-time">
                <el-date-picker
                  v-model="searchParams.applyVerifyDateStart"
                  style="width: 52%"
                  type="date"
                  clearable
                  value-format="YYYY-MM-DD hh:mm:ss"
                  placeholder="开始日期"
                />
                -
                <el-date-picker
                  v-model="searchParams.applyVerifyDateEnd"
                  style="width: 50%"
                  type="date"
                  clearable
                  value-format="YYYY-MM-DD hh:mm:ss"
                  placeholder="结束日期"
                />
              </div>
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <el-table :data="tableData" :style="{ height: maxHeight + 'px' }">
          <el-table-column fixed label="申请人" prop="userName" min-width="80" show-overflow-tooltip />
          <el-table-column label="确认人" min-width="90">
            <template #default="{ row }">{{ row.warrantUserName || '-' }}</template>
          </el-table-column>
          <el-table-column label="确认人部门" min-width="150" show-overflow-tooltip>
            <template #default="{ row }">{{ row.warrantUserDeptName || '-' }}</template>
          </el-table-column>
          <el-table-column prop="deductionTypeName" label="扣款类型" min-width="110">
            <template #default="{ row }">
              <template v-if="row.warrantUserName && row.deductionType === 1">
                <span>{{ row.deductionTypeName }} <strong class="warrant-text">[担保]</strong></span>
              </template>
              <span v-else>{{ row.deductionTypeName }}</span>
            </template>
          </el-table-column>
          <el-table-column label="单价(元)" prop="portAmount" align="right" min-width="100">
            <template #default="{ row }">{{ row.portAmount ? row.portAmount : 0 }}</template>
          </el-table-column>
          <el-table-column min-width="100">
            <template #header>
              <span style="padding-left: 10px">确认状态</span>
            </template>
            <template #default="{ row }">
              <DotStatus
                :options="{
                  1: 'wait',
                  2: 'complete',
                  3: 'fail',
                  4: 'complete',
                }"
                :status="row.warrantExamineStatus"
              >
                {{ row.warrantExamineStatusName }}
              </DotStatus>
            </template>
          </el-table-column>
          <el-table-column label="确认时间" min-width="170">
            <template #default="{ row }">{{ row.warrantExamineDate || '-' }}</template>
          </el-table-column>
          <el-table-column label="驳回原因" prop="examineReasons" min-width="150" show-overflow-tooltip>
            <template #default="{ row }">{{ row.warrantExamineReasons || '-' }}</template>
          </el-table-column>
          <el-table-column label="端口名称" prop="portName" min-width="180" show-overflow-tooltip />
          <el-table-column label="供应商" prop="portSupplierName" min-width="100" />
          <el-table-column label="端口类型" prop="portTypeName" min-width="100" />
          <el-table-column label="申请日期" prop="applyVerifyDate" min-width="170" />
          <el-table-column prop="name" align="left" label="操作" min-width="140" fixed="right">
            <template #default="{ row }">
              <el-link v-auth="[row.butPcPerm, PERM.flow_adopt]" type="primary" @click="approvalClick(row)"
                >通过</el-link
              >
              <el-link v-auth="[row.butPcPerm, PERM.flow_reject]" type="primary" @click="rejectClick(row)"
                >驳回</el-link
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <!--
      组件名称  驳回原因弹窗
      :visible 控制弹窗的显示隐藏
      :loading 提交按钮的loading控制
      @close   处理弹窗的管理
      @submit  处理弹窗的提交，会传回驳回原因
    -->
    <RejectDialog
      v-if="reject.visible"
      :loading="reject.loading"
      :text-required="true"
      @close="reject.visible = false"
      @submit="handleRejectSubmit"
    />
  </div>
</template>

<style lang="scss" scoped>
.warrant-text {
  color: #f56c6c;
}
//操作按钮
.btn-text-box {
  .el-link {
    padding-left: 8px;
    padding-right: 8px;
    &:last-child {
      border-right: none;
      padding-right: 0;
    }
  }
}
.search-time {
  display: flex;
}
</style>
