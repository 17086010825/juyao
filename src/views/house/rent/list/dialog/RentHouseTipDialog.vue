<!--
 * @Description: 租赁房源房源- 新增房源校验提示信息
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-08 10:21:04
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-08 12:58:03
-->
<script setup lang="ts">
const emits = defineEmits(['close'])
const props = defineProps({
  // 房源id
  msg: {
    type: String,
    required: true,
  },
})

// 关闭弹窗
const closeDialog = () => {
  emits('close')
}
</script>

<template>
  <div>
    <el-dialog
      :model-value="true"
      draggable
      width="460px"
      center
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="closeDialog"
    >
      <div class="tip-content">
        <IconifyIconOffline icon="information-line" class="information-line-icon" />
        <div class="information-text">{{ msg }}</div>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="default" style="width: 300px" @click="closeDialog">知道了</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.tip-content {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 10px;
  .information-line-icon {
    font-size: 3rem;
    color: #f44336;
  }
  .information-text {
    font-weight: bold;
    font-size: 1rem;
  }
}
.dialog-footer {
  padding-bottom: 40px;
}
</style>
