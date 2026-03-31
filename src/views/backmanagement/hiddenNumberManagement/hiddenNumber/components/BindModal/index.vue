<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-01 09:42:44
 * @Description: 新增隐号
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import PeopleSearchVue from '@/components/linkage/PeopleSearch.vue'
import { bindHiddenNumber } from '@/api/backmanagement'

const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  title: {
    type: String,
    required: true,
    default() {
      return ''
    },
  },
  id: String,
})

const emits = defineEmits(['close', 'after-modal-submit'])

const defaultParams = () => ({
  user: [],
  userId: '',
})

// 按钮提交loading
const submitLoading = ref(false)

// modal form ref
const modalFormRef = ref(null)

const form = reactive(defaultParams())

const rules = reactive({
  userId: [{ required: true, message: '请选择', trigger: 'change' }],
})

const submit = () => {
  // 提交时进行表单校验
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      bindHiddenNumber(props.id, form.userId).then((res) => {
        if (res.code === 200) {
          ElMessage.success({
            message: '提交成功！',
          })
          emits('after-modal-submit')
        } else {
          ElMessage.warning({
            message: '提交失败！',
          })
        }
      })
    }
  })
}
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="title"
    destroy-on-close
    @close="emits('close')"
    @open="Object.assign(form, defaultParams())"
  >
    <el-form ref="modalFormRef" :model="form" :rules="rules" label-width="125px">
      <el-form-item prop="userId" label="选择员工">
        <PeopleSearchVue
          v-model="form.user"
          @update:model-value="(values) => (form.userId = values[values.length - 1])"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
