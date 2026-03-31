<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-09 16:37:25
 * @Description: modal模板
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { updateDate } from '@/api/house/newHouse/detail/commissionRule'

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
  data: {
    type: Object as PropType<any>,
    required: true,
    default() {
      return {}
    },
  },
})

const emits = defineEmits(['close', 'after-modal-submit'])

const defaultParams = () => ({
  endDate: '',
})

// 按钮提交loading
const submitLoading = ref(false)

// modal form ref
const modalFormRef = ref(null)

const form = reactive(defaultParams())

const rules = reactive({
  endDate: [{ required: true, message: '请选择日期', trigger: 'blur' }],
})

const submit = () => {
  // 提交时进行表单校验
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      try {
        await updateDate(form)
        ElMessage({
          type: 'success',
          message: '修改成功！',
        })
        emits('after-modal-submit')
      } catch {}

      submitLoading.value = false
    }
  })
}

/**
 * @description:禁止选择时间
 * @param {*} time
 * @return {*}
 */
const disabledDate = (time: Date) => {
  return time.getTime() < new Date(form.endDate).getTime()
}

// modal被打开时执行
watch(
  () => props.visible,
  () => {
    if (props.visible) {
      if (props.data.size) {
        for (const iterator of props.data) {
          form[iterator[0]] = iterator[1]
        }
      }
    } else {
      Object.assign(form, defaultParams())
    }
  }
)
</script>

<template>
  <el-dialog :model-value="visible" :title="title" destroy-on-close @close="emits('close')">
    <el-form ref="modalFormRef" :model="form" :rules="rules">
      <el-form-item prop="endDate" label="截止时间">
        <el-date-picker
          v-model="form.endDate"
          type="date"
          placeholder="请选择日期"
          value-format="YYYY-MM-DD"
          :disabled-date="disabledDate"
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
