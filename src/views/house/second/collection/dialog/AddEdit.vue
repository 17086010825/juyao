<!--
 * @Description: 
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-09 10:40:29
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-27 08:40:46
-->
<!-- 新增修改收藏夹 -->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import {
  houseSecondFavoritesAdd,
  houseSecondFavoritesEdit,
} from '@/api/house/otherApi'
const props = defineProps({
  info: {
    // 修改反显信息
    type: Object,
    default: () => {
      return {}
    },
  },
})
const emit = defineEmits(['onCancel', 'refresh'])
const state = reactive({
  visible: true,
  title: props.info.id ? '修改收藏夹' : '新建收藏夹',
  form: {
    favoriteName: '',
    id: '',
    version: 0,
  },
})
watchEffect(() => {
  if (props.info.id) {
    Object.assign(state.form, props.info)
  } else {
    state.form = {
      favoriteName: '',
      id: '',
      version: 0,
    }
    console.log(
      '🚀 ~ file: AddEdit.vue:29 ~ watchEffect ~ state.form',
      state.form,
    )
  }
})
const onSubmit = () => {
  if (props.info.id) {
    houseSecondFavoritesEdit(
      state.form.id,
      state.form.version,
      state.form.favoriteName,
    ).then((res) => {
      ElMessage.success('修改成功')
      emit('onCancel')
      emit('refresh')
    })
  } else {
    houseSecondFavoritesAdd(state.form.favoriteName).then(() => {
      ElMessage.success('新增成功')
      emit('onCancel')
      emit('refresh')
    })
  }
}
const onCancel = () => {
  emit('onCancel')
  emit('refresh')
}
</script>
<template>
  <el-dialog
    v-model="state.visible"
    :title="state.title"
    width="400px"
    :before-close="onCancel"
  >
    <span class="text">最多可自定义4个文件收藏夹</span>
    <el-form :model="state.form">
      <el-form-item
        label="收藏夹名称"
        prop="favoriteName"
        :rules="[{ required: true, message: '请填写', trigger: 'blur' }]"
      >
        <el-input
          v-model="state.form.favoriteName"
          maxlength="8"
          show-word-limit
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" @click="onSubmit"> 确定 </el-button>
      </span>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
.text {
  display: inline-block;
  color: rgba(195, 204, 217, 1);
  margin-bottom: 20px;
}
</style>
