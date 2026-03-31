<!--
 * @Author: bowen
 * @Date: 2022-09-06 13:15:24
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-24 09:06:47
 * @Description: 任务统计
-->
<script lang="ts" setup>
import TableBox from '@/components/TableBox/index.vue'
import { isLoading as loading } from '@/utils/http'
import { useTable } from './hooks/index'

const { state, getData, page, defaultData } = useTable()

/**
 * @description: 分页跳转
 * @param {*} page
 * @return {*}
 */
const handleCurrentChange = (page) => {
  page.current = page
  getData()
}
const handleSizeChange = (size) => {
  page.current = 1
  page.size = size
  getData()
}

// 搜索
const onSearch = (): any => {
  page.current = 1
  getData()
}
// 重置
const onReset = () => {
  state.searchParams = defaultData()
  getData()
}

// 部门搜索
watch(
  () => state.searchParams.deptIdList,
  (nVal) => {
    state.searchParams.deptId = nVal[nVal.length - 1]
  },
)
getData()
</script>
<template>
  <div class="task-statistics">
    <!-- 表格区域 -->
    <TableBox
      :total="state.total"
      @current-change="handleCurrentChange"
      :size="page.size"
      :current="page.current"
      @size-change="handleSizeChange"
      :show-setting="false"
    >
      <template #header>
        <!-- 查询区域 -->
        <QueryBox :has-more="false" @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem label="课程标题">
              <el-input
                v-model.trim="state.searchParams.courseName"
                style="100%"
                clearable
                placeholder="请输入课程标题"
              />
            </QueryItem>
            <QueryItem label="人员部门">
              <DeptSearch
                v-model="state.searchParams.deptIdList"
                placeholder="请选择"
              />
            </QueryItem>
            <QueryItem label="人员姓名">
              <el-input
                v-model="state.searchParams.userName"
                placeholder="请输入"
              ></el-input>
            </QueryItem>
            <QueryItem label="首次观看时间">
              <el-date-picker
                v-model="state.searchParams.firstDates"
                style="width: 100%"
                type="daterange"
                unlink-panels
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
            <QueryItem label="最后观看时间">
              <el-date-picker
                v-model="state.searchParams.lastDates"
                style="width: 100%"
                type="daterange"
                align="right"
                unlink-panels
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <el-table
          v-loading="loading"
          :data="state.data"
          width="100%"
          :style="{ height: maxHeight + 'px' }"
        >
          <el-table-column label="序号" prop="id" type="index" width="60" />
          <el-table-column label="门店" prop="deptName" align="center" />
          <el-table-column label="岗位" prop="roleName" align="center" />
          <el-table-column
            label="姓名"
            prop="userName"
            width="100"
            align="center"
          />
          <el-table-column
            label="状态"
            prop="tenureStatus"
            width="100"
            align="center"
          >
            <template #default="{ row }">
              <div>{{ row.tenureStatus === 1 ? '在职' : '离职' }}</div>
            </template>
          </el-table-column>
          <el-table-column
            label="课程名称"
            prop="courseName"
            align="center"
            show-overflow-tooltip
          >
            <template #default="{ row }">
              <div class="job-status">{{ row.courseName }}</div>
            </template>
          </el-table-column>
          <el-table-column
            label="首次观看时间"
            prop="firstDate"
            width="130"
            align="center"
          />
          <el-table-column
            label="最后观看时间"
            prop="lastData"
            width="130"
            align="center"
          />
          <el-table-column
            label="完成度"
            prop="schedule"
            width="80"
            align="center"
            fixed="right"
          />
        </el-table>
      </template>
    </TableBox>
  </div>
</template>
<style lang="scss" scoped>
.task-statistics {
  .search-box {
    padding: 24px;
    padding-bottom: 0;
    background: #ffffff;
    border: 1px solid #d0d6df;
    min-height: 42px;
    margin-bottom: 8px;

    .search-box-two {
      .selected-time {
        .el-range-input {
          margin-left: 8px;
        }
      }
    }
  }

  .job-status {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}

:deep(.el-range-input) {
  margin-left: 10px;
}
</style>
