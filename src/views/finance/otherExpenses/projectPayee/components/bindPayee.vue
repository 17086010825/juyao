<!--绑定收款人-->
<script setup lang="ts">
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
import { arrEmptyCheck } from '@/utils/form'

const props = defineProps({
  row: {
    type: Object,
    default() {
      return {}
    },
  },
})
const emits = defineEmits(['close', 'complete'])
const formRef = ref()
const formData = reactive({
  payee: '',
  userIdList: [],
})
const rules = {
  userIdList: [
    { required: true, message: '请选择收款人', trigger: ['change', 'blur'] },
    { validator: arrEmptyCheck, trigger: ['blur', 'change'], message: '请选择收款人' },
  ],
}

function onClose() {
  emits('close')
}

function onComplete() {
  unref(formRef).validate((flag) => {
    if (!flag) return
    const editForm = props.row?.form
    console.log(editForm)
    editForm[props.row?.index ?? 0].staffId = formData.payee
    emits('close')
  })
}

watchEffect(() => {
  formData.payee = formData.userIdList?.length ? formData.userIdList[formData.userIdList.length - 1] : ''
})
</script>
<template>
  <div>
    <el-dialog width="400" title="绑定收款人" :model-value="true" :before-close="onClose">
      <el-form ref="formRef" label-width="100px" :model="formData" :rules="rules">
        <el-form-item label="收款人" prop="userIdList">
          <PeopleSearch v-model="formData.userIdList" placeholder="请选择" />
        </el-form-item>
      </el-form>
      <footer class="footer flex justify-end">
        <el-button type="" @click="onClose">取 消</el-button>
        <el-button type="primary" @click="onComplete">确 定</el-button>
      </footer>
    </el-dialog>
  </div>
</template>

<style scoped></style>
