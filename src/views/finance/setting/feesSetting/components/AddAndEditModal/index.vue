<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: bowen
 * @LastEditTime: 2022-10-10 11:28:54
 * @Description: modal模板
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { fontListCost, saveListCost, updateListCost } from '@/api/cost'
import useEnum from '@/hook/useEnum'
const { enumMap, initEnum } = useEnum()
initEnum()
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
  type: {
    type: String,
    default() {
      return 'add'
    },
  },
  data: {
    type: Object,
    required: true,
    default() {
      return {}
    },
  },
})

const emits = defineEmits(['close', 'after-modal-submit'])

const defaultParams = () => ({
  id: null,
  debitNumber: '',
  name: '',
  accountTitle: '',
  costType: '',
})
// 按钮提交loading
const submitLoading = ref(false)

// modal form ref
const modalFormRef = ref(null)

const form = reactive(defaultParams())

const rules = reactive({
  debitNumber: [{ required: true, message: '请输入', trigger: 'blur' }],
  name: [{ required: true, message: '请输入', trigger: 'change' }],
  costType: [{ required: true, message: '请输入', trigger: 'blur' }],
  accountTitle: [{ required: true, message: '请输入', trigger: 'blur' }],
})

const submit = () => {
  // 提交时进行表单校验
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      const func = form.id ? updateListCost : saveListCost
      func(form)
        .then((res) => {
          if (res.code === 200) {
            ElMessage({
              type: 'success',
              message: form.id ? '修改成功！' : '新增成功！',
            })
            submitLoading.value = false
            emits('after-modal-submit')
          }
        })
        .catch(() => {
          submitLoading.value = false
        })
    }
  })
}

// type为edit时 赋值form
watch(
  () => props.data.id,
  () => {
    const form = ref(props.data)
    if (props.data.id) {
      fontListCost(props.data.id).then((res) => {
        Object.assign(form, res.data)
      })
    }
  }
)
// modal被打开时执行
watch(
  () => props.visible,
  () => {
    if (props.visible) {
      if (props.data) {
        Object.assign(form, props.data)
      }
    } else {
      Object.assign(form, defaultParams())
    }
  }
)
</script>

<template>
  <el-dialog :model-value="visible" :title="title" destroy-on-close @close="emits('close')">
    <el-form ref="modalFormRef" :model="form" label-width="85px" :rules="rules">
      <el-form-item label="费用编码" prop="debitNumber">
        <el-input v-model="form.debitNumber" placeholder="请输入" />
      </el-form-item>
      <el-form-item label="费用名称" prop="name">
        <el-input v-model="form.name" placeholder="请输入" />
      </el-form-item>
      <el-form-item label="费用类型" prop="costType">
        <el-select v-model="form.costType" placeholder="请选择" clearable>
          <el-option v-for="item in enumMap['cost_type']" :key="item.code" :label="item.label" :value="item.code" />
        </el-select>
      </el-form-item>
      <el-form-item label="会计科目	" prop="accountTitle">
        <el-input v-model="form.accountTitle" placeholder="请输入" />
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
