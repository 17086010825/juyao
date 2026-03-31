<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-08 13:07:56
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-19 15:26:57
 * @FilePath: \juyao-business\src\views\businessSchool\management\lessonList\dialog\ClassAdd.vue
 * @Description: 新增课程
-->
<script lang="ts" setup>
import { ref } from 'vue'
import Editor from '@/components/Editor/Editor.vue'
import { classAddStore } from '../store/classAdd'
import { manageStore } from '../store/index'
import SelectClass from './SelectClass.vue'
import type { FormInstance } from 'element-plus'

const {
  classAddState,
  onCancel,
  getMsg,
  addClass,
  cancelchange,
  changeSubmit,
  onSubmit,
  handleUpload,
  getClassList,
  getModuleOptions,
  formValue,
  editClassName,
  toUpDown,
  deleteChapter,
  eliminateDepartment,
  getTree,
  handlePeopleSearchReady,
} = classAddStore()
const { manageState } = manageStore()

const rules = {
  courseName: [
    { required: true, message: '请输入课程标题', trigger: 'blur' },
    { max: 22, message: '最多支持22个字符', trigger: 'blur' },
  ],
  moduleId: [{ required: true, message: '请选择课程分类', trigger: 'change' }],
  subModuleId: [
    { required: true, message: '请选择课程分类', trigger: 'change' },
  ],
  lecturerIds: [{ required: true, message: '请选择讲师姓名', trigger: 'blur' }],
  learnersType: [
    { required: true, message: '请选择学习人群', trigger: 'change' },
  ],
  imgList: [{ required: true, message: '请上传图片', trigger: 'change' }],
  giving: [{ required: true, message: '请输入内容', trigger: 'blur' }],
}

onMounted(() => {
  // deptRootListFun()
  getModuleOptions()
  // getlecturerNameList()
  if (manageState.classInfo.id) {
    getClassList()
  } else {
    classAddState.form = formValue()
    classAddState.form.detailVOList = []
    classAddState.selectPeopleList = []
  }
})
// 查看禁止操作
const lookNoOption = computed(() => {
  if (manageState.classInfo.type === 'look') {
    return true
  }
})

const { proxy } = getCurrentInstance() as any
const formRef = ref<FormInstance>()
</script>
<template>
  <div class="class-video-add">
    <el-dialog
      :model-value="true"
      :title="manageState.classInfo.id ? '编辑' : '新增'"
      width="1200px"
      :before-close="onCancel"
    >
      <div class="title-style">基本信息</div>
      <div>
        <el-form
          ref="formRef"
          :model="classAddState.form"
          label-width="120px"
          :rules="rules"
        >
          <el-form-item label="课程标题" prop="courseName">
            <el-input
              :disabled="lookNoOption"
              v-model="classAddState.form.courseName"
              style="width: 60%"
              placeholder="请输入（最多支持22个字符）"
            />
          </el-form-item>
          <el-row>
            <el-col :span="11">
              <el-form-item label="课程分类" prop="moduleId">
                <el-select
                  :disabled="lookNoOption"
                  v-model="classAddState.form.moduleId"
                  style="width: 60%"
                  placeholder="请选择"
                >
                  <el-option
                    v-for="item in classAddState.classType.classTypeOneList"
                    :key="item.id"
                    :label="item.moduleName"
                    :value="item.id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8" class="classifyA">
              <el-form-item label="" label-width="0" prop="subModuleId">
                <el-select
                  :disabled="lookNoOption"
                  v-model="classAddState.form.subModuleId"
                  placeholder="请选择"
                >
                  <el-option
                    v-for="item in classAddState.classType.classTypeTwoList"
                    :key="item.id"
                    :label="item.moduleName"
                    :value="item.id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-form-item label="讲师姓名" prop="lecturerId">
            <PeopleSearch
              :disabled="lookNoOption"
              v-model="classAddState.form.lecturerIds"
              @ready="handlePeopleSearchReady"
              @update:modelValue="
                (e) => (classAddState.form.lecturerUserId = e[e.length - 1])
              "
            />
          </el-form-item>
          <el-form-item label="" prop="taskUrl">
            <span class="upload-img">课程封面</span>
            <ImageUpload
              :disabled="lookNoOption"
              file-type="business_guest_house_task"
              :img-list="classAddState.form.imgList"
              :minWidth="200"
              :width="140"
              :height="120"
              @upload="handleUpload"
              :max="10"
            />
          </el-form-item>
          <el-form-item label="学习人群" prop="learnType">
            <el-radio-group
              v-model="classAddState.form.learnType"
              :disabled="classAddState.form.operateStatus === 2"
            >
              <el-radio :label="0">所有人</el-radio>
              <el-radio :label="1">部分人</el-radio>
            </el-radio-group>
          </el-form-item>

          <el-form-item
            v-if="classAddState.form.learnType === 1"
            label=""
            prop="students"
            class="cascader-form"
          >
            <PeopleSearch
              :disabled="lookNoOption"
              v-model="classAddState.selectPeopleList"
              multiple
              @ready="getTree"
              checkStrictly
            />
            <div
              v-if="classAddState.form.crowdVOList.length > 0"
              class="select-people"
            >
              <div class="select-title">
                <span>已选择</span>
                <el-link
                  :disabled="
                    classAddState.form.operateStatus === 2 && lookNoOption
                  "
                  class="empty-link"
                  @click="eliminateDepartment"
                  >清空</el-link
                >
              </div>
              <div class="select-content">
                <div
                  v-for="(item, index) in classAddState.form.crowdVOList"
                  :key="index"
                  class="people"
                >
                  {{ item.targetName }}
                </div>
              </div>
            </div>
          </el-form-item>

          <el-form-item label="课程介绍" class="mb108" prop="courseIntro">
            <Editor
              ref="editor"
              :editor-value="classAddState.form.courseIntro"
              @getMsg="getMsg"
            />
          </el-form-item>
        </el-form>
        <div class="class-num">
          <div class="title-style">上传课节</div>
          <el-button
            type="primary"
            :disabled="classAddState.form.operateStatus === 2 && lookNoOption"
            @click="addClass"
            >添加课节</el-button
          >
        </div>
        <!-- 表格区域 -->
        <TableBox
          :pagination="false"
          :has-header="false"
          :height="'120px'"
          :show-add="false"
          :show-setting="false"
        >
          <template #default>
            <el-table :data="classAddState.form.detailVOList" width="100%">
              <el-table-column
                label="课节顺序"
                prop="id"
                type="index"
                width="130"
              />
              <el-table-column
                label="名称"
                min-width="120"
                prop="lessonsName"
                align="center"
              />
              <el-table-column
                label="操作"
                width="280"
                align="right"
                fixed="right"
              >
                <template #default="scope">
                  <div class="btn-text-box">
                    <el-button
                      link
                      type="primary"
                      :disabled="
                        classAddState.form.operateStatus === 2 && lookNoOption
                      "
                      @click="editClassName(scope.row)"
                      >重命名</el-button
                    >
                    <el-button
                      v-if="scope.$index !== 0"
                      link
                      :disabled="
                        classAddState.form.operateStatus === 2 && lookNoOption
                      "
                      type="primary"
                      @click="toUpDown(scope.$index, scope.row, 1)"
                      >上移</el-button
                    >
                    <el-button
                      v-if="
                        scope.$index !==
                        classAddState.form.detailVOList.length - 1
                      "
                      link
                      :disabled="
                        classAddState.form.operateStatus === 2 && lookNoOption
                      "
                      type="primary"
                      @click="toUpDown(scope.$index, scope.row, 2)"
                      >下移</el-button
                    >
                    <el-button
                      link
                      :disabled="
                        classAddState.form.operateStatus === 2 && lookNoOption
                      "
                      type="primary"
                      @click="addClass"
                      >选课</el-button
                    >
                    <el-button
                      link
                      :disabled="
                        classAddState.form.operateStatus === 2 && lookNoOption
                      "
                      type="primary"
                      @click="deleteChapter(scope.row)"
                      >删除</el-button
                    >
                  </div>
                </template>
              </el-table-column>
            </el-table>
          </template>
        </TableBox>
        <!-- 重命名 -->
        <el-dialog
          v-model="classAddState.showChangeName"
          append-to-body
          title="重命名"
          :before-close="cancelchange"
        >
          <el-input v-model="classAddState.changeName" />
          <template #footer>
            <el-button @click="cancelchange">取 消</el-button>
            <el-button type="primary" @click="changeSubmit">确 定</el-button>
          </template>
        </el-dialog>
      </div>
      <template #footer>
        <el-button @click="onCancel">取消</el-button>
        <el-button
          type="primary"
          :disabled="lookNoOption"
          @click="onSubmit(formRef)"
          >提交</el-button
        >
      </template>
    </el-dialog>
    <!-- 添加章节Dialog -->
    <SelectClass v-if="classAddState.showAllClass" />
  </div>
</template>
<style lang="scss" scoped>
.class-video-add {
  .title-style {
    color: black;
    font-size: 18px;
    font-weight: 500;
    margin-bottom: 20px;
    margin-left: 27px;

    &::before {
      content: '|';
      font-weight: bold;
      position: relative;
      top: -3px;
      margin-right: 5px;
      color: #3370ff;
    }
  }

  .class-num {
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
    margin-right: 27px;
  }

  .upload-img {
    &::before {
      content: '*';
      color: #f56c6c;
      margin-right: 4px;
    }

    position: relative;
    left: -75px;
  }

  .file-upload {
    margin-top: -25px;

    .upload-wrap {
      margin-bottom: 0;
    }
  }

  .select-people {
    background: rgb(237, 237, 237);
    padding: 10px 20px;
    margin-top: 10px;

    .select-title {
      display: flex;
      justify-content: space-between;
      color: rgb(16, 16, 16);
    }

    .empty-link {
      color: rgba(255, 50, 50, 1);

      &:hover {
        color: rgba(255, 50, 50, 1);

        &::after {
          display: none;
        }
      }
    }

    .select-content {
      display: flex;
      flex-wrap: wrap;

      .people {
        width: 20%;
        margin-top: 10px;
        text-align: center;
        border: 1px solid rgb(187, 187, 187);
        background: #fff;
        line-height: 24px;
        padding: 0 8px;
        border-radius: 3px;
        margin-right: 20px;
      }
    }
  }
}
:deep(.people-cascader .el-cascader__tags .el-tag--light) {
  top: 0;
}

:deep(.cascader-form .el-form-item__content) {
  display: block;
}

:deep(.el-cascader__tags .el-tag .el-icon-close) {
  display: none;
}

:deep(.el-dialog__footer) {
  padding: 20px !important;
}

:deep(.classifyA) {
  margin-left: -150px;
}

:deep(.class-fa-select .el-dialog__body) {
  overflow: hidden;
  overflow-y: auto;
}

:deep(.jy-image-upload-wrapper) {
  margin-left: -65px;
}

:deep(.el-checkbox) {
  margin-right: 0 !important;
}
</style>
