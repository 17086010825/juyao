<script setup lang="ts">
const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  }, // 控制显示
  title: {
    type: String,
    default: '标题',
  }, // 标题
  width: {
    type: String,
    default: '50%',
  },
})
const emits = defineEmits(['visible', 'commit'])
/**
 * @描述 关闭弹出框
 */
function closeDialog() {
  emits('visible', false)
}
/**
 * @描述 点击确定按钮
 */
function commit() {
  emits('commit')
}
const visible = ref(props.visible)
</script>

<!--工程清单详情提交弹窗-->
<template>
  <div>
    <el-dialog v-model="visible" :title="title" :before-close="closeDialog" :width="width">
      <slot />
      <footer class="footer">
        <el-button @click="closeDialog">取消</el-button>
        <el-button type="primary" @click="commit">确定</el-button>
      </footer>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss">
.footer {
  display: flex;
  justify-content: flex-end;
  margin: 40px 20px 0;
}
</style>
