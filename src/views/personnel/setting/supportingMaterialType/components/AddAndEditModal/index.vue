<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-24 08:35:59
 * @Description: modal模板
-->
<script setup lang="ts">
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
    type: Object as PropType<any>,
    required: true,
    default() {
      return {}
    },
  },
})

const emits = defineEmits(['close', 'after-modal-submit'])

const defaultParams = () => ({
  radio: '',
  select: '',
})

// 按钮提交loading
const submitLoading = ref(false)

// modal form ref
const modalFormRef = ref(null)

const form = reactive(defaultParams())

const rules = reactive({})

const submit = () => {
  // 提交时进行表单校验
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      emits('after-modal-submit')
    }
  })
}

// modal被打开时执行
watch(
  () => props.visible,
  () => {
    if (props.visible) {
      if (props.type === 'edit') {
        Object.assign(form, props.data)
      } else {
        Object.assign(form, defaultParams())
      }
    }
  }
)
</script>

<template>
  <el-dialog :model-value="visible" :title="title" destroy-on-close @close="emits('close')">
    <el-form ref="modalFormRef">
      <el-form-item label="类型名称">
        <el-input placeholder="请输入类型名称" />
      </el-form-item>
      <el-form-item label="是否加入提成条件">
        <el-radio-group v-model="form.radio">
          <el-radio label="1" size="large">是</el-radio>
          <el-radio label="2" size="large">否</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="排序">
        <el-input placeholder="请输入排序" />
      </el-form-item>
      <el-form-item label="状态">
        <el-select v-model="form.select" placeholder="请选择">
          <el-option v-for="item in []" :key="item.value" :label="item.label" :value="item.value" />
        </el-select>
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
