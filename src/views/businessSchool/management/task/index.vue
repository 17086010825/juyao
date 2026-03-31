<!--
 * @Author: bowen
 * @Date: 2022-09-05 15:03:44
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-16 08:51:51
 * @Description: 任务管理
-->
<script lang="ts" setup>
import { ref } from 'vue'
import { isLoading as loading } from '@/utils/http'
import useEnum from '@/hook/useEnum'
import TaskModal from './taskModal.vue'
import { useTask } from './hooks/index'
import { PERM } from '@/directives/permission/Perm'
const { enumMap, initEnum } = useEnum()

const showModal = ref(false)

const { data, total, search, enumObj, getData, taskInfo, page, editOrAdd, deleteRow, defaultData, getFatherModule, toPush, dialogType } =
  useTask()

getData()
getFatherModule()
initEnum()
// 课程详情
const lookDetails = (type, row) => {
  dialogType.value = type
  showModal.value = true
  taskInfo.id = row.id
  taskInfo.details = true
}

// 新增、修改
const addEditClick = (type, row) => {
  showModal.value = true
  dialogType.value = type
  editOrAdd(row)
}

// 搜索
const onSearch = () => {
  page.current = 1
  getData()
}
// 重置
const onReset = () => {
  search.value = defaultData()
}

// 分页
const currentChange = (current) => {
  page.current = current
  getData()
}
const sizeChange = (size) => {
  page.size = size
  page.current = 1
  getData()
}

const onAdd = () => {
  showModal.value = true
}
// 模块搜索
watch(() => search.value.moduleList, (nVal) => {
  const len = nVal.length
  if (len == 1) {
    search.value.moduleId = nVal[0]
  } else {
    search.value.moduleId = nVal[0]
    search.value.subModuleId = nVal[1]
  }
})
</script>
<template>
  <div class="task-management">
    <!-- 表格区域 -->
    <TableBox :show-setting="false" :total="total" :size="page.size" :current="page.current"
      @current-change="currentChange" @size-change="sizeChange">
      <template #header>
        <!-- 查询区域 -->
        <QueryBox class="search-form" :has-more="false" :has-add="true" add-perm-name="noPerm" @search="onSearch"
          @reset="onReset" @add="addEditClick('add', null)">
          <template #show>
            <QueryItem label="来源">
              <el-select v-model="search.flagZfb" placeholder="请选择" filterable>
                <el-option v-for="item in enumMap['CollegeSourceEnum']" :key="item.code" :label="item.label"
                  :value="item.code" />
              </el-select>
            </QueryItem>
            <QueryItem label="课程标题">
              <el-input v-model.trim="search.courseName" style="100%" clearable placeholder="请输入课程标题" />
            </QueryItem>
            <QueryItem label="模块名称">
              <el-cascader v-model="search.moduleList" :options="enumObj.moduleOptions" :props="enumObj.props" />
            </QueryItem>
            <QueryItem label="任务时间">
              <el-date-picker v-model="search.dates" style="width: 100%; display: flex" type="daterange"
                placeholder="选择任务开始时间" value-format="YYYY-MM-DD" />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <el-table v-loading="loading" :data="data" :style="{ height: maxHeight + 'px' }">
          <el-table-column label="序号" prop="id" type="index" width="60" />
          <el-table-column label="来源" min-width="120" prop="flagZfb">
            <template #default="{ row }">
              {{ enumMap['CollegeSourceEnum']?.find(i => i.code === row.flagZfb)?.label }}
            </template>
          </el-table-column>
          <el-table-column label="模块名称" min-width="120" prop="moduleName" />
          <el-table-column label="下级模块" min-width="120" prop="subModuleName" />
          <el-table-column label="课程名称" min-width="120" prop="courseName">
            <template #default="{ row }">
              <el-button style="color:#009df5" link @click="lookDetails('look', row)">{{ row.courseName }}</el-button>
            </template>
          </el-table-column>
          <el-table-column label="讲师姓名" min-width="120" prop="lecturerUserName" />
          <el-table-column label="任务完成度" min-width="120" prop="completion">
            <template #default="{ row }">
              <span>{{ row.completion ? row.completion : 0 }}</span>
            </template>
          </el-table-column>

          <el-table-column label="学习人数" min-width="120" prop="studentNum">
            <template #default="{ row }">
              <span>{{ row.studentNum ? row.studentNum : 0 }}</span>
            </template>
          </el-table-column>
          <el-table-column label="发布情况" min-width="120" prop="status">
            <template #default="{ row }">
              {{ enumMap['CollegeTaskStatusEnum']?.find(i => i.code === row.status)?.label }}
            </template>
          </el-table-column>
          <el-table-column label="任务开始时间" min-width="120" prop="startDate" />
          <el-table-column label="任务结束时间" min-width="120" prop="endDate" />
          <el-table-column label="操作" width="280" fixed="right">
            <template #default="{ row }">
              <el-button link type="primary" v-auth="[row.butPcPerm, PERM.college_publish_now]"
                @click="toPush(row)">立即发布</el-button>
              <el-button link type="primary" v-auth="[row.butPcPerm, PERM.edit]"
                @click="addEditClick('edit', row)">编辑</el-button>
              <el-button link type="primary" v-auth="[row.butPcPerm, PERM.delete]" @click="deleteRow(row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>

    </TableBox>
    <!-- 新增&&修改 -->
    <TaskModal v-if="showModal" :task-info="taskInfo" @cancel="showModal = false" @refresh="getData()"
      :type="dialogType" />
  </div>
</template>