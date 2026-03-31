<script lang="ts" setup>
import MoveMore from './MoveMore.vue'
import { moveClassStore } from '@/views/businessSchool/management/lessonList/store/moveClass'
import useEnum from '@/hook/useEnum'
const { enumMap, initEnum } = useEnum()
const {
  classState,
  page,
  handleCurrentChange,
  handleSizeChange,
  onSearch,
  onReset,
  enumObj,
  handleSelectionChange,
  moveMore,
  dialogState,
  getList,
  getModuleOptions,
} = moveClassStore()
const emit = defineEmits(['onCancel'])

const onCancel = () => {
  emit('onCancel')
}

initEnum()
getList()
getModuleOptions()
</script>
<template>
  <div>
    <el-dialog
      v-model="classState.visible"
      title="转移课程"
      width="1200px"
      :before-close="onCancel"
    >
      <TableBox
        :show-setting="false"
        :total="classState.total"
        :current="page.current"
        :size="page.size"
        @currentChange="handleCurrentChange"
        @sizeChange="handleSizeChange"
      >
        <template #header>
          <QueryBox
            :has-add="false"
            :has-more="true"
            add-perm-name="noPerm"
            @search="onSearch"
            @reset="onReset"
          >
            <template #show>
              <QueryItem label="课程标题">
                <el-input
                  v-model="classState.searchParams.courseName"
                  style="100%"
                  clearable
                  placeholder="请输入项目名称"
                />
              </QueryItem>
              <QueryItem label="模块名称">
                <el-cascader
                  v-model="classState.searchParams.moduleList"
                  :options="enumObj.moduleOptions"
                  :props="enumObj.props"
                />
              </QueryItem>
            </template>
          </QueryBox>
        </template>
        <template #default>
          <el-table
            border
            :data="classState.tableData"
            @selection-change="handleSelectionChange"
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
            <el-table-column
              label="课程分类"
              min-width="120"
              prop="moduleName"
            />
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
                <!-- @click="lookDetails(row)" -->
                <span class="class-name">{{ row.courseName }}</span>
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
          </el-table>
        </template>
        <template #footer>
          <el-button @click="moveMore">批量转移</el-button>
        </template>
      </TableBox>
      <template #footer>
        <el-button @click="onCancel">关闭</el-button>
      </template>
    </el-dialog>

    <!--  批量转移 -->
    <MoveMore
      v-if="dialogState.moveClass"
      @on-cancel="dialogState.moveClass = false"
      @refresh="getList"
    />
  </div>
</template>
