<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2023-01-03 08:41:39
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2023-01-03 09:34:58
 * @FilePath: \juyao-platform\src\views\house\second\detail\dialog\taobao\ChangeTips.vue
 * @Description: 淘宝申请
-->
<script lang="ts" setup>
const emit = defineEmits(['onCancel', 'changeInfo'])
const visible = ref(true)
const onCancel = () => {
  emit('onCancel')
}
</script>
<template>
  <el-dialog v-model="visible" title="淘宝申请" width="400px" :before-close="onCancel">
    <div class="text">楼盘字典中此房源存在变动，须修改信息后方能淘宝</div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emit('changeInfo')"> 去修改信息 </el-button>
      </div>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
.dialog-footer {
  text-align: center;
}
.text {
  text-align: center;
}
</style>
