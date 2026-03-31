<!--
 * @Description: 主材退料单-提交操作-选择对应的审核文员
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-25 08:44:20
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-01-25 09:27:31
-->
<template>
  <el-dialog v-model="visible" title="提交" :before-close="onCancel" width="450px">
    <div v-loading="loading">
      <el-form ref="formRef" :model="form" label-width="100px">
        <el-form-item
          label="主材文员"
          prop="clerkCheckId"
          :rules="[{ required: true, message: '请选择主材文员', trigger: 'change' }]"
        >
          <el-select v-model="form.clerkCheckId" placeholder="请选择主材文员" filterable>
            <el-option
              v-for="item in clerkCheckList"
              :key="item.clerkCheckId"
              :label="item.clerkCheckName"
              :value="item.clerkCheckId"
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

<script lang="ts" setup>
import * as api from '@/api/renovation'
import { successMessage } from '@/utils/message'
import { isLoading as loading } from '@/utils/http'

const props = defineProps({
  returnId: {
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
    returnId: props.returnId,
    status: 1, // 1:提交
    clerkCheckId: '',
    clerkCheckName: '',
  },
  clerkCheckList: [],
})

const { visible, clerkCheckList, form } = toRefs(data)

watch(
  () => data.form.clerkCheckId,
  (val) => {
    if (val) {
      const findObj = data.clerkCheckList.find((v) => v.clerkCheckId === val)
      data.form.clerkCheckName = findObj.clerkCheckName
    }
  }
)

function onCreated() {
  getClerkCheckList()
}
onCreated()

async function getClerkCheckList() {
  const params = { dealId: props.dealId, dealCode: props.dealCode }
  const res = await api.mainRefundUserJobRoles(params)
  if (res.code === 200) {
    data.clerkCheckList = res.data || []
  }
}

function onSubmit() {
  formRef.value.validate(async (valid) => {
    if (valid) {
      const res: any = api.mainRefundChangeStatus(data.form)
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
