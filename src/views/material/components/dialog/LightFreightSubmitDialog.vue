<!--
 * @Description: 运输费付款单-提交（选择行政经理审核）
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-26 19:04:20
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-01-26 19:17:13
-->
<template>
  <el-dialog title="提交" :model-value="visible" :before-close="onCancel" width="450px">
    <div v-loading="loading">
      <el-form ref="formRef" :model="form" label-width="100px">
        <el-form-item
          label="行政经理"
          prop="managerCheckId"
          :rules="[{ required: true, message: '请选择行政经理', trigger: 'change' }]"
        >
          <el-select v-model="form.managerCheckId" placeholder="请选择行政经理" filterable>
            <el-option
              v-for="item in managerList"
              :key="item.managerCheckId"
              :label="item.managerCheckName"
              :value="item.managerCheckId"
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
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'

import { errorMessage, successMessage } from '@/utils/message'

const {
  globalData: { dealId, dealCode, type },
} = useMaterialStore()

const props = defineProps({
  freightId: {
    type: Number,
    required: true,
  },
  managerList: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['determine', 'cancel'])

const formRef = ref()

const data = reactive({
  visible: true,
  form: {
    id: props.freightId,
    managerCheckId: '',
    managerCheckName: '',
  },
  clerkCheckList: [],
})
const { form, visible, clerkCheckList } = toRefs(data)

watch(
  () => data.form.managerCheckId,
  (val) => {
    if (val) {
      const findObj: any = props.managerList.find((v: any) => v.managerCheckId === val)
      data.form.managerCheckName = findObj.managerCheckName
    }
  }
)

function onSubmit() {
  formRef.value.validate(async (valid) => {
    if (valid) {
      const res = await api.lightFreightPaymentSubmit(data.form)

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
