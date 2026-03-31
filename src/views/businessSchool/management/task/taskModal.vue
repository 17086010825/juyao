<!--
 * @Author: bowen
 * @Date: 2022-09-05 16:45:29
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-23 13:49:45
 * @Description: 任务管理新增modal
-->
<script lang="ts" setup>
import { ElLoading, ElMessage } from 'element-plus'
import {
  collegeModuleList,
  collegeTaskEdit,
  collegeTaskGetAddList,
  collegeTaskGetEditEcho,
  collegeTaskSave,
  schoolDeptList,
  schoolRoleList,
} from '@/api/businessSchool'
import moment from 'moment'
import { useCourseType } from './hooks'
import { onMounted, reactive, ref } from 'vue'

const props = defineProps({
  taskInfo: {
    type: Object,
    default: () => {
      return {}
    },
  },
  type: String, //弹窗类型
})
const emits = defineEmits(['cancel', 'refresh'])
const formRef = ref(null)
const visible = true
const cascaderAddRef = ref(null)
const form = reactive({
  courseId: 0,
  id: null,
  endDate: null,
  lecturerId: null,
  lecturerName: null,
  moduleName: null,
  moduleId: null,
  startDate: null,
  subModuleId: null,
  subModuleName: null,
  courseName: '',
  selectDepartment: null,
  taskCrowdVOList: [], //选择合集
})
const rules = reactive({
  moduleId: [{ required: true, message: '请选择课程分类', trigger: 'change' }],
  subModuleId: [
    { required: true, message: '请选择课程分类', trigger: 'change' },
  ],
  subModuleName: [
    { required: true, message: '请选择课程子分类', trigger: 'change' },
  ],
  classTitle: [{ required: true, message: '请输入课程标题', trigger: 'blur' }],
  courseName: [{ required: true, message: '请选择课程', trigger: 'change' }],
  startDate: [
    { required: true, message: '请选择任务开始时间', trigger: 'change' },
  ],
  endDate: [
    { required: true, message: '请选择任务结束时间', trigger: 'change' },
  ],
  selectDepartment: [
    {
      required: form.taskCrowdVOList.length,
      message: '请选择任务人群',
      trigger: 'change',
    },
  ],
})
const disabled = ref(false)
const enumObj = reactive({
  moduleNameList: [],
  childModuleList: [],
  iftestList: [
    { code: 1, value: '是' },
    { code: 0, value: '否' },
  ],
  classList: [],
})
const departmentList = ref([])
const deptProps = reactive({
  value: 'id',
  label: 'deptName',
  multiple: true,
  checkStrictly: true,
})
const footer = ref(true)
const childCourseTypeList = ref([])
const { courseTypeList, getCourseType } = useCourseType()

onMounted(() => {
  getCourseType()
  if (props.type === 'edit') {
    getEditEcho()
    disabled.value = false
    return
  }
  if (props.type === 'look') {
    getDetails()
    footer.value = false
    disabled.value = true
    return
  } else {
    disabled.value = false
    return
  }
})

// 取消
const onCancel = () => {
  emits('cancel')
}
// 获取子模块
const fatherModuleChange = (e) => {
  courseTypeList.value.forEach((i) => {
    if (i.id === e) {
      form.moduleName = i.moduleName
      form.moduleId = i.id
      childCourseTypeList.value = i.children
    }
  })
  // 获取子列表
  // getChildCourseType(e)
  // 清空子列表选中项
  const clearItems = ['courseName', 'selectDepartment', 'subModuleName']
  clearItems.forEach((item) => {
    form[item] = ''
  })
  form.taskCrowdVOList = []
}

// 点击二级分类获取课程列表
const childModuleChange = (e) => {
  childCourseTypeList.value.forEach((i) => {
    if (i.id === e) {
      form.subModuleName = i.moduleName
      form.subModuleId = i.id
    }
  })
  const data = {
    moduleId: form.moduleId,
    subModuleId: e || 0,
  }
  collegeTaskGetAddList(data).then((res: any) => {
    if (res.code === 200) {
      enumObj.classList = res.data
    }
  })
}

// 点击课程列表获取职务人群信息
const selecCourse = (e) => {
  enumObj.classList.length > 0 &&
    enumObj.classList.forEach((i) => {
      if (i.courseId === e) {
        form.courseId = i.courseId
        form.courseName = i.courseName
        form.lecturerId = i.lecturerId
        form.lecturerName = i.lecturerName
      }
    })
  schoolDeptList({
    courseId: e,
  }).then((res) => {
    departmentList.value = res.data
  })
}

// 获取部门及人员选择信息
const cascaderFun = (e) => {
  let arr = []
  arr = cascaderAddRef.value.getCheckedNodes()
  form.taskCrowdVOList = []
  let obj = {}
  arr &&
    arr.forEach((i, iIndex) => {
      // 人员部门键值对匹配组成对象
      obj = {
        targetId: i.pathNodes[i.pathNodes.length - 1].data.id,
        targetName: i.pathLabels[i.pathLabels.length - 1],
        type: i.pathNodes[i.pathLabels.length - 1].isLeaf ? 3 : 2,
        version: 0,
      }
      form.taskCrowdVOList.push(obj)
    })
}
// 清除任务人群
const eliminateDepartment = () => {
  form.taskCrowdVOList = [] // 清空选择列表
  form.selectDepartment = []
}

// 提交
const onSubmit = (formRef) => {
  formRef.validate((valid) => {
    if (valid) {
      if (moment(form.startDate) > moment(form.endDate)) {
        ElMessage.error('开始时间要小于结束时间')
        return
      }
      let request =
        props.type === 'add'
          ? collegeTaskSave(form)
          : props.type === 'edit'
          ? collegeTaskEdit(form.id, form.version, form)
          : null
      const text =
        props.type === 'add' ? '新增' : props.type === 'edit' ? '修改' : ''
      request.then(() => {
        ElMessage.success(text + '成功')
        onCancel()
        emits('refresh')
      })
    }
  })
}

// 反显数据（编辑）
const getEditEcho = () => {
  collegeTaskGetEditEcho({ id: props.taskInfo.id }).then((res: any) => {
    Object.assign(form, res.data)
    form.taskCrowdVOList = res.data.crowdVOList || []
    // 初始化加载课程，模块，人群下拉框
    if (!props.taskInfo.details) {
      childModuleChange(form.subModuleId)
      selecCourse(form.courseId)
      collegeModuleList().then((res) => {
        enumObj.childModuleList = res.data
      })
    }
  })
}
// 反显数据（查看）
const getDetails = () => {
  collegeTaskGetEditEcho({ id: props.taskInfo.id }).then((res: any) => {
    if (res.code === 200) {
      Object.assign(form, res.data)
      form.taskCrowdVOList = res.data.crowdVOList || []
    }
  })
}
</script>
<template>
  <el-dialog
    :model-value="visible"
    :title="
      props.taskInfo.id ? (props.taskInfo.details ? '详情' : '编辑') : '新增'
    "
    width="900px"
    :before-close="onCancel"
    destroy-on-close
  >
    <div>
      <el-form
        ref="formRef"
        :model="form"
        label-width="120px"
        :rules="rules"
        class="module-form"
      >
        <el-row>
          <el-col :span="8">
            <el-form-item label="课程分类" prop="moduleId">
              <el-select
                v-model="form.moduleId"
                :disabled="disabled"
                placeholder="请选择"
                filterable
                @change="fatherModuleChange"
              >
                <el-option
                  v-for="item in courseTypeList"
                  :key="item.id"
                  :label="item.moduleName"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="9" class="child-module">
            <el-form-item prop="subModuleId">
              <el-select
                v-model="form.subModuleName"
                :disabled="disabled"
                placeholder="请选择"
                filterable
                @change="childModuleChange"
              >
                <el-option
                  v-for="item in childCourseTypeList"
                  :key="item.id"
                  :label="item.moduleName"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="课程标题" prop="courseName">
          <el-select
            v-model="form.courseName"
            :disabled="disabled"
            placeholder="请选择课程"
            filterable
            @change="selecCourse"
          >
            <el-option
              v-for="item in enumObj.classList"
              :key="item.courseId"
              :label="item.courseName"
              :value="item.courseId"
            />
          </el-select>
        </el-form-item>
        <el-row>
          <el-col :span="7">
            <el-form-item label="任务开始时间" prop="startDate">
              <el-date-picker
                v-model="form.startDate"
                :disabled="disabled"
                value-format="YYYY-MM-DD"
                type="date"
                placeholder="选择任务开始时间"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8" :style="{ marginLeft: '140px' }">
            <el-form-item label="任务结束时间" prop="endDate">
              <el-date-picker
                v-model="form.endDate"
                :disabled="disabled"
                value-format="YYYY-MM-DD"
                type="date"
                placeholder="选择任务结束时间"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="任务人群" prop="selectDepartment">
          <el-cascader
            ref="cascaderAddRef"
            v-model="form.selectDepartment"
            :disabled="disabled"
            :placeholder="
              form.taskCrowdVOList.length > 0
                ? '已选择人员'
                : '按部门及人员选择'
            "
            :options="departmentList"
            :props="deptProps"
            clearable
            collapse-tags
            @change="cascaderFun"
          />
          <div v-if="form.taskCrowdVOList.length > 0" class="select-people">
            <div class="select-title">
              <span>已选择</span>
              <span v-if="!disabled" @click="eliminateDepartment">清空</span>
            </div>
            <div class="select-content">
              <div
                v-for="(item, index) in form.taskCrowdVOList"
                :key="item.targetId"
                class="people"
              >
                {{ item.targetName }}
              </div>
            </div>
          </div>
        </el-form-item>
      </el-form>
    </div>
    <template v-if="footer" #footer>
      <el-button @click="onCancel">取消</el-button>
      <el-button type="primary" @click="onSubmit(formRef)">提交</el-button>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
:deep(.el-cascader__tags .el-tag .el-icon-close) {
  display: none;
}

:deep(.el-form-item__content) {
  display: block;
}

.child-module {
  :deep(.el-form-item__content) {
    margin-left: 12px !important;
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

    span:last-child {
      color: rgba(255, 50, 50, 1);
      cursor: pointer;
    }
  }

  .select-content {
    display: flex;
    flex-wrap: wrap;

    .people {
      min-width: 20%;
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
</style>
