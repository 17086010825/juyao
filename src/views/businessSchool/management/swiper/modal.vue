<!--
 * @Author: bowen
 * @Date: 2022-09-05 13:23:22
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-29 10:15:09
 * @Description: 新增或编辑轮播图
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { onMounted, reactive, ref } from 'vue'
import {
  collegeBannerEdit,
  collegeBannerGetEditEcho,
  collegeBannerSave,
  collegeCoursesList,
} from '@/api/businessSchool'

import { useListStore } from './store/useListStore'
const store = useListStore()

const props = defineProps({
  visible: Boolean,
  typeObj: {
    type: Object,
    default() {
      return {}
    },
  },
})
const emits = defineEmits(['cancel', 'getList'])
const formRef = ref(null)
const form = ref({
  photoUrl: [],
  photoName: '',
  photoShow: 1,
  id: 0,
  flagRelation: 0,
  courseId: '',
})
const photoShowList = reactive([
  { value: 0, label: '禁用' },
  { value: 1, label: '启用' },
])
const courseList = ref([])
const valiIcon = (rule, value, callback) => {
  if (form.value.photoUrl.length === 0) {
    callback(new Error('请上传分类图'))
  } else {
    callback()
  }
}
const rules = {
  photoName: [
    { required: true, message: '请填写广告名称', trigger: 'change' },
    { max: 20, message: '最多支持20个字符', trigger: 'blur' },
  ],
  photoShow: [{ required: true, message: '请选择展示状态', trigger: 'change' }],
  photoUrl: [
    {
      required: true,
      message: '请上传图片',
      validator: valiIcon,
      trigger: 'change',
    },
  ],
}

// 课程列表
const getCourse = async () => {
  const res = await collegeCoursesList()
  courseList.value = res.data
}

const onSubmit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      const data = {
        ...form.value,
        photoUrl: form.value.photoUrl[0],
      }
      if (!props.typeObj.id) {
        collegeBannerSave(data).then((res) => {
          if (res.code === 200) {
            emits('cancel')
            emits('getList')
            ElMessage.success('新增成功')
          }
        })
      } else {
        data.id = form.value.id
        collegeBannerEdit(data).then((res) => {
          if (res.code === 200) {
            emits('cancel')
            emits('getList')
            ElMessage.success('修改成功')
          }
        })
      }
    }
  })
}
// 合同图片
const handleUpload = (imgList) => {
  form.value.photoUrl = imgList
}

watch(
  () => props.typeObj.id,
  (nVal) => {
    if (nVal) {
      collegeBannerGetEditEcho({ id: nVal }).then((res) => {
        form.value = res.data
        console.log(
          '🚀 ~ file: modal.vue:113 ~ collegeBannerGetEditEcho ~ form.value:',
          form.value,
        )
        form.value.photoUrl = [res.data.photoUrl]
      })
    } else {
      form.value = {
        photoUrl: [],
        photoName: '',
        photoShow: 1,
        id: 0,
        flagRelation: 0,
        courseId: '',
      }
    }
  },
)
const onCancel = () => {
  emits('cancel')
}

getCourse()
</script>
<template>
  <el-dialog
    :model-value="visible"
    :title="typeObj.title"
    :before-close="onCancel"
    destroy-on-close
  >
    <el-form ref="formRef" :model="form" :rules="rules" class="module-form">
      <el-form-item label="广告名称" prop="photoName">
        <el-input v-model="form.photoName" placeholder="请输入（限制20字符）" />
      </el-form-item>
      <el-form-item label="是否关联课程">
        <el-radio-group v-model="form.flagRelation">
          <el-radio :label="1">是</el-radio>
          <el-radio :label="0">否</el-radio>
        </el-radio-group>
      </el-form-item>
      <!-- TODO: 关联课程为是展示课程名称选择 -->
      <el-form-item v-if="form.flagRelation" label="课程名称">
        <el-select placeholder="选择课程" v-model="form.courseId">
          <el-option
            v-for="item in courseList"
            :label="item.courseName"
            :value="item.id"
            >{{ item.courseName }}</el-option
          >
        </el-select>
      </el-form-item>
      <el-form-item label="展示状态" prop="photoShow">
        <el-radio-group v-model="form.photoShow">
          <el-radio
            v-for="item in photoShowList"
            :key="item.value"
            :label="item.value"
            >{{ item.label }}</el-radio
          >
        </el-radio-group>
      </el-form-item>
      <el-form-item label="广告图片" prop="photoUrl">
        <ImageUpload
          file-type="college_image"
          :img-list="form.photoUrl"
          :max="1"
          @upload="handleUpload"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="plr32">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" @click="onSubmit">提交</el-button>
      </div>
    </template>
  </el-dialog>
</template>
