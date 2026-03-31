<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2023-01-03 15:06:39
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-14 13:34:18
 * @FilePath: \juyao-platform\src\views\house\second\detail\dialog\OperateBarDialog\ErrorDialog.vue
 * @Description: 失败提醒
-->
<script lang="ts" setup>
defineProps({
  message: String,
})
const emit = defineEmits(['onCancel'])
const visible = ref(true)
</script>
<template>
  <el-dialog v-model="visible" title="提示" width="400px" :show-close="false">
    <div class="text"><i class="warning" />{{ message }}</div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emit('onCancel')"> 知道了 </el-button>
      </div>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
.text {
  display: flex;
  justify-content: center;
  align-items: center;
}
.dialog-footer {
  text-align: center;
}
.el-dialog__header {
  display: none;
}
.warning {
  display: inline-block;
  width: 15px;
  height: 15px;
  background: url('@/assets/warning.png');
  background-size: 100% 100%;
  margin-right: 10px;
}
</style>
