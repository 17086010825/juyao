<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-14 10:51:55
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
})

const emits = defineEmits(['close', 'after-modal-submit'])

const defaultParams = () => ({})

// 按钮提交loading
const submitLoading = ref(false)

// // modal form ref
// const modalFormRef = ref(null);

// const form = reactive(defaultParams());

// const rules = reactive({});

const submit = () => {
  // 提交时进行表单校验
  // modalFormRef.value.validate(async (valid) => {
  //   if (valid) {
  //   }
  // })
}

// // modal被打开时执行
// watch(
//   () => props.visible,
//   () => {
//     if (props.visible) {
//       if (props.type === 'edit') {
//         Object.assign(form, props.data);
//       }
//     }
//   }
// );
</script>

<template>
  <el-dialog :model-value="visible" :title="title" destroy-on-close @close="emits('close')">
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submit">确认提交</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
