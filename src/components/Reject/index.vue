<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-15 10:38:49
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-15 11:16:01
 * @FilePath: \juyao-platform\src\components\Reject\BillsConfig.vue
 * @Description: 驳回
-->
<script lang="ts" setup>
const props = defineProps({
  loading: Boolean,
  text: String,
  title: {
    type: String,
    default: '驳回原因',
  },
  hasUpload: {
    type: Boolean,
    default: false,
  },
  // text 字段是否必填
  textRequired: {
    type: Boolean,
    default: false,
  },
})
const fromRule = ref()
const emit = defineEmits(['close', 'submit'])
const form = reactive({
  text: '',
  imgList: [],
})
const visible = ref(true)
// 关闭
const close = () => {
  emit('close')
  form.text = ''
}
// 提交
const submit = (fromRule) => {
  // 驳回原因必填时
  if (props.textRequired) {
    fromRule.validate((valid, fields) => {
      if (valid) {
        emit('submit', form.text)
        form.text = ''
      }
    })
  } else {
    emit('submit', form.text)
    form.text = ''
  }
}
</script>
<template>
  <el-dialog v-model="visible" :title="title" width="400px" :before-close="close">
    <el-form ref="fromRule" :model="form">
      <el-form-item
        label-width="0"
        prop="text"
        :rules="[
          {
            required: textRequired,
            message: '请输入驳回原因',
            trigger: 'blur',
          },
        ]"
      >
        <el-input v-model="form.text" type="textarea" :rows="6" resize="none" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="close">取 消</el-button>
      <el-button type="primary" :loading="loading" @click="submit(fromRule)">确 定</el-button>
    </template>
  </el-dialog>
</template>
