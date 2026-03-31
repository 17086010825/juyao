<!--
 * @Description: 选择审核人
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2021-12-28 10:52:13
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-02-06 14:59:35
-->
<template>
  <el-dialog
    v-model="visible"
    title="选择审核人"
    :before-close="onCancel"
    width="400px"
    :append-to-body="true"
    :modal-append-to-body="true"
  >
    <el-form ref="formRef" :model="form" label-width="100px">
      <el-form-item
        label="审核人"
        prop="userId"
        :rules="[{ required: true, message: '请选择审核人', trigger: 'change' }]"
      >
        <el-select v-model="form.userId" placeholder="请选择审核人">
          <el-option
            v-for="item in userList"
            :key="item.userId"
            :label="item.userName"
            :value="item.userId"
            filterable
          />
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="onCancel">取消</el-button>
      <el-button type="primary" :loading="submitLoading" @click="onSubmit">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import * as api from '@/api/renovation'

const props = defineProps({
  type: {
    type: String,
    required: true,
  },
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
  submitLoading: false,
  form: {
    userId: '',
  },
  userList: [],
})
const { visible, submitLoading, userList, form } = toRefs(data)
function onCreated() {
  getList()
}
onCreated()

function getList() {
  api.lightClerkUsers({ dealCode: props.dealCode, dealId: props.dealId }).then((res) => {
    if (res.code === 200) {
      data.userList = res.data || []
      if (props.type === 'edit') data.form.userId = props.data.clerkId
    }
  })
}

function onSubmit() {
  formRef.value.validate(async (valid) => {
    if (valid) {
      const findObj = data.userList.find((v) => v.userId === data.form.userId)
      emit('determine', findObj)
    }
  })
}

function onCancel() {
  data.visible = false
  emit('cancel')
}
</script>
<style lang="scss" scoped></style>
