<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-07 08:15:57
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-20 15:32:54
 * @FilePath: \juyao-business\src\views\businessSchool\management\supelessonListrvise\index.vue
 * @Description: 课程管理
-->
<script lang="ts" setup>
import { reactive } from 'vue'
import { PERM } from '@/directives/permission/Perm'
import { videoStore } from '../video/store'
import { manageStore } from './store/index'
import ClassAdd from './dialog/ClassAdd.vue'
import TableBox from '@/components/TableBox/index.vue'
import SearchBox from './components/SearchBox.vue'
import MoveClass from './dialog/MoveClass.vue'
import LearnPeople from '@/views/businessSchool/management/lessonList/dialog/LearnPeople.vue'
import { useJump } from '@/hook'
import useEnum from '@/hook/useEnum'
const { enumMap, initEnum } = useEnum()
const { jumpQuery } = useJump()
const { validateAuth } = videoStore()
const {
  manageState,
  handleCurrentChange,
  handleSizeChange,
  addEditClick,
  getList,
  operation,
  learn,
} = manageStore()
getList()
initEnum()
const state = reactive({
  imgList: ['http://hz.png'],
  obj: { name: 'q23', children: [{ name: 'df' }] },
})
function handleUpload(imgList) {
  state.imgList = imgList
}
</script>
<template>
  <div class="video">
    <!-- 表格区域 -->
    <TableBox
      :show-setting="false"
      :total="manageState.total"
      :current="manageState.search.current"
      :size="manageState.search.size"
      @currentChange="handleCurrentChange"
      @sizeChange="handleSizeChange"
    >
      <template #header>
        <SearchBox />
      </template>
      <template #default="{ maxHeight }">
        <el-table
          :style="{ height: maxHeight + 'px' }"
          v-loading="manageState.loading"
          :data="manageState.tableData"
        >
          <el-table-column type="selection" width="36" />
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
          <el-table-column label="课程分类" min-width="120" prop="moduleName" />
          <el-table-column
            label="下级类别"
            min-width="120"
            prop="subModuleName"
          >
          </el-table-column>
          <el-table-column
            label="课程名称"
            min-width="130"
            prop="courseName"
            show-overflow-tooltip
          >
            <template #default="{ row }">
              <span
                class="class-name"
                @click="
                  jumpQuery('businessSchoolManagementLessonDetail', {
                    id: row.id,
                  })
                "
                >{{ row.courseName }}</span
              >
            </template>
          </el-table-column>
          <el-table-column
            label="讲师姓名"
            min-width="120"
            prop="lecturerUserName"
          />
          <el-table-column
            label="上传人"
            min-width="120"
            prop="uploadUserName"
          />
          <el-table-column label="上传时间" min-width="120" prop="uploadDate">
          </el-table-column>

          <el-table-column label="任务课程" min-width="120" prop="flagTask">
            <template #default="{ row }">
              {{ row.flagTask === 1 ? '是' : '否' }}
            </template>
          </el-table-column>
          <el-table-column label="状态" min-width="120" prop="operateStatus">
            <template #default="{ row }">
              {{
                enumMap['CourseOperateEnum']?.find(
                  (i) => i.code === row.operateStatus,
                )?.label
              }}
            </template>
          </el-table-column>
          <el-table-column label="备注" min-width="120" prop="remark" />
          <el-table-column
            label="操作"
            width="280"
            align="center"
            fixed="right"
          >
            <template #default="{ row }">
              <div class="btn-text-box">
                <el-button
                  link
                  type="primary"
                  v-auth="[row.butPcPerm, PERM.edit]"
                  @click="addEditClick('edit', row)"
                  >编辑</el-button
                >
                <el-button
                  v-auth="[row.butPcPerm, PERM.study_crowd]"
                  link
                  type="primary"
                  @click="learn(row)"
                  >学习人群</el-button
                >
                <el-button
                  link
                  type="primary"
                  v-auth="[row.butPcPerm, PERM.study_crowd]"
                  @click="addEditClick('look', row)"
                  >查看详情</el-button
                >
                <el-button
                  v-auth="[row.butPcPerm, PERM.putShelf]"
                  link
                  type="primary"
                  @click="operation(row, 1)"
                  >上架</el-button
                >
                <el-button
                  v-auth="[row.butPcPerm, PERM.downShelf]"
                  link
                  type="primary"
                  @click="operation(row, 2)"
                  >下架</el-button
                >
                <el-button
                  v-auth="[row.butPcPerm, PERM.hotPush]"
                  link
                  type="primary"
                  @click="operation(row, 4)"
                  >热推</el-button
                >
                <el-button
                  v-auth="[row.butPcPerm, PERM.hotDown]"
                  link
                  type="primary"
                  @click="operation(row, 5)"
                  >取消热推</el-button
                >
                <el-button
                  v-auth="[row.butPcPerm, PERM.delete]"
                  link
                  type="primary"
                  @click="operation(row, 3)"
                  >删除</el-button
                >
              </div>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template #footer>
        <el-button
          v-auth="[`collegeCourse:courseShift`]"
          @click="manageState.moveClass = true"
          >批量转移</el-button
        >
      </template>
    </TableBox>
    <!-- 新增&&编辑 -->
    <ClassAdd v-if="manageState.addEdit" />
    <!-- 课程转移 -->
    <MoveClass
      v-if="manageState.moveClass"
      @on-cancel="manageState.moveClass = false"
    />
    <!-- 学习人群 -->
    <LearnPeople
      v-if="manageState.learnPeople"
      @on-cancel="manageState.learnPeople = false"
    />
  </div>
</template>
<style lang="scss" scoped>
.class-name {
  color: #3370ff;
  cursor: pointer;
}

.module-style {
  display: flex;
}

:deep(.table-footer) {
  display: flex;
  justify-content: space-between;
}
</style>
