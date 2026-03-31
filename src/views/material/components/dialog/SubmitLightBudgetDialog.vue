<!--
 * @Description: 轻辅-提交预算单
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-22 10:02:32
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-01-25 20:05:23
-->
<template>
  <el-dialog v-model="visible" title="提交预算单" :before-close="onCancel" width="450px">
    <div v-loading="loading">
      <el-form ref="formRef" :model="form" label-width="100px">
        <el-form-item
          label="行政经理"
          prop="adminManagerId"
          :rules="[{ required: true, message: '请选择行政经理', trigger: 'change' }]"
        >
          <el-select v-model="form.adminManagerId" placeholder="请选择行政经理" filterable>
            <el-option
              v-for="item in adminManagerList"
              :key="item.userId"
              :label="item.userName"
              :value="item.userId"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          label="工程经理"
          prop="projectManagerId"
          :rules="[{ required: true, message: '请选择工程经理', trigger: 'change' }]"
        >
          <el-select v-model="form.projectManagerId" placeholder="请选择工程经理" filterable>
            <el-option
              v-for="item in projectManagerList"
              :key="item.userId"
              :label="item.userName"
              :value="item.userId"
            />
          </el-select>
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <el-button @click="onCancel">取消</el-button>
      <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import * as api from '@/api/renovation'
import { isLoading as loading } from '@/utils/http'
import { successMessage } from '@/utils/message'

const props = defineProps({
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
  dealType: {
    type: Number,
    required: true,
  },
  dealId: {
    type: Number,
    required: true,
  },
  dealCode: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['determine', 'cancel'])

const formRef = ref(null)

const data = reactive({
  visible: true,
  form: {
    type: props.dealType,
    dealCode: props.dealCode,
    dealId: props.dealId,
    adminManagerId: '',
    adminManagerName: '',
    projectManagerId: '',
    projectManagerName: '',
  },
  adminManagerList: [],
  projectManagerList: [],
})
const { visible, form, adminManagerList, projectManagerList } = toRefs(data)

watch(
  () => data.form.adminManagerId,
  (val) => {
    if (val) {
      const findObj = data.adminManagerList.find((v) => v.userId === val)
      data.form.adminManagerName = findObj.userName
    }
  }
)

watch(
  () => data.form.projectManagerId,
  (val) => {
    if (val) {
      const findObj = data.projectManagerList.find((v) => v.userId === val)
      data.form.projectManagerName = findObj.userName
    }
  }
)

function onCreated() {
  getAdminManagerList()
}
onCreated()

async function getAdminManagerList() {
  const res = await api.lightUserJobRoles()
  if (res.code === 200) {
    const { administrationList = [], projectHeadList = [] } = res.data || {}
    data.adminManagerList = administrationList
    data.projectManagerList = projectHeadList
  }
}

function onSubmit() {
  formRef.value.validate(async (valid) => {
    if (valid) {
      const res = await api.lightSubmitOperationBudget(data.form)
      if (res.code === 200) {
        successMessage('操作成功!')
        emit('determine')
      }
    }
  })
}

function onCancel() {
  data.visible = false
  emit('cancel')
}
</script>
<style lang="scss" scoped></style>
