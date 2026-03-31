<!--
 * @Author: bowen
 * @Date: 2022-09-07 16:02:52
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-29 09:12:42
 * @Description: 课程统计
-->
<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useTable } from './hooks/index'
import { collegeModuleEnumList } from '@/api/businessSchool'
import { useJump } from '@/hook'
import { PERM } from '@/directives/permission/Perm'
import { isLoading as loading } from '@/utils/http'
import { useListStore } from './store/useListStore'
import useEnum from '@/hook/useEnum'
const store = useListStore()
const { jumpQuery } = useJump()
const { data, searchParams, total, getData } = useTable()
const { enumMap, initEnum } = useEnum()
const lecturerList = ref([])
const moduleNameList = ref([])
const tableHeight = ref()
/**
 * @description: 分页跳转
 * @param {*} page
 * @return {*}
 */
const handleCurrentChange = (page) => {
  searchParams.current = page
  getData()
}
// 讲师列表
// const deptRootListFun = () => {
//   courseManagementGetLecturer().then((res) => {
//     lecturerList.value = res.data
//   })
// }
// 获取模块列表
const getModuleOptions = () => {
  collegeModuleEnumList().then((res) => {
    moduleNameList.value = res.data
  })
}
// 课程分类中文化
const moduleNameChinese = (data) => {
  for (let i = 0; i < moduleNameList.value.length; i++) {
    if (data.classify === moduleNameList.value[i].code) {
      return moduleNameList.value[i].value
    }
  }
}

onMounted(() => {
  // getData()
  // deptRootListFun()
  // getModuleOptions()
  store.getList()
})
const onSearch = () => {
  searchParams.current = 1
  getData()
}
const onReset = () => {
  const obj = {
    current: 1,
    size: 10,
    courseName: null,
    lecturerUserId: null,
    lecturerUserIds: [],
    lecturerName: null,
  }
  Object.assign(searchParams, obj)
  getData()
}
const handleTableReady = (height: number) => {
  tableHeight.value = height
}
initEnum()
</script>

<template>
  <div>
    <TableBox
      :total="store.listTotal"
      @current-change="handleCurrentChange"
      @ready="handleTableReady"
      :show-setting="false"
    >
      <template #header>
        <QueryBox :has-more="false" @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem label="课程标题">
              <el-input
                v-model.trim="searchParams.courseName"
                placeholder="请输入课程标题"
                clearable
              />
            </QueryItem>
            <QueryItem label="讲师姓名">
              <DeptSearch v-model="searchParams.lecturerUserIds" />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <el-table
          :style="{ height: maxHeight + 'px' }"
          v-loading="loading"
          :data="store.list"
          width="100%"
          :max-height="tableHeight"
        >
          <el-table-column label="序号" prop="id" type="index" width="60" />
          <el-table-column label="来源" min-width="120" prop="flagZfb">
            <template #default="{ row }">
              {{
                enumMap['CollegeSourceEnum']?.find(
                  (i) => i.code === row.flagZfb,
                )?.label
              }}
            </template>
          </el-table-column>
          <el-table-column label="课程名称" min-width="120" prop="courseName" />
          <el-table-column
            label="课程总时长"
            min-width="120"
            prop="lengthTime"
          />
          <el-table-column label="课程分类" min-width="120" prop="moduleName" />
          <el-table-column
            label="课程二级分类"
            min-width="120"
            prop="subModuleName"
          />
          <el-table-column
            label="学习人数"
            min-width="120"
            prop="learnNum"
            align="center"
          >
            <template #default="{ row }">
              <span>{{ row.learnNum ? row.learnNum : 0 }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="完课人数"
            min-width="120"
            prop="finishNum"
            align="center"
          >
          </el-table-column>
          <el-table-column label="操作" width="280" align="center">
            <template #default="{ row }">
              <div class="btn-text-box">
                <el-link
                  type="primary"
                  v-auth="[row.butPcPerm, PERM.college_see_learn_detail]"
                  @click="
                    jumpQuery('businessSchoolManagementLessonDetail', {
                      id: row.courseId,
                    })
                  "
                  >查看人员学习详情</el-link
                >
              </div>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
  </div>
</template>

<style lang="scss" scoped></style>
