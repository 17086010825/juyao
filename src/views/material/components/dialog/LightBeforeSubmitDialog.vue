<!--
 * @Description: 轻辅-轻辅预付款单-提交（选择行政经理）
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-25 19:31:03
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-01-25 19:46:21
-->
<template>
  <el-dialog title="提交预付款单" :model-value="visible" :before-close="onCancel" width="450px">
    <div v-loading="loading">
      <el-form ref="formRef" :model="form" label-width="100px">
        <el-form-item
          label="行政经理"
          prop="userId"
          :rules="[{ required: true, message: '请选择行政经理', trigger: 'change' }]"
        >
          <el-select v-model="form.userId" placeholder="请选择行政经理" filterable>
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
      <div class="plr32">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import * as api from '@/api/renovation'

import { reactive, ref, watch } from 'vue'
import { successMessage } from '@/utils/message'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { deepClone } from '@hz_org/utils'
import { toFixedTwo } from '@/utils/utils'

const {
  globalData: { dealId, dealCode, type },
  state: storeState,
} = useMaterialStore()
const props = defineProps({
  paymentId: {
    type: Number,
    required: true,
  },
})

const emit = defineEmits(['determine', 'cancel'])

const formRef = ref(null)

const data = reactive({
  visible: true,
  form: {
    id: props.paymentId,
    name: '',
    userId: '',
  },
  projectManagerList: [],
})
const { visible, form, projectManagerList } = toRefs(data)
watch(
  () => data.form.userId,
  (val) => {
    if (val) {
      const findObj = data.projectManagerList.find((v) => v.userId === val)
      data.form.name = findObj.userName
    }
  }
)

function onCreated() {
  getAdminManagerList()
}
onCreated()

async function getAdminManagerList() {
  const res = await api.lightBeforeUserJonRoles()
  if (res.code === 200) {
    data.projectManagerList = res.data || []
  }
}

function onSubmit() {
  formRef.value.validate(async (valid) => {
    if (valid) {
      const res = await api.lightBeforeSubmitPayment(data.form)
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
