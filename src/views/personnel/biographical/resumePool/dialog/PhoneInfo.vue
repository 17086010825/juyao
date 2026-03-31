<!-- 查看联系方式 -->
<script setup lang="ts">
import { viewLiaison } from '@/api/personnel'
const emit = defineEmits(['onCancel'])
const props = defineProps({
  id: String, //简历id
})
const state = reactive({
  visible: true,
  info: {},
})
// 获取联系方式
const getConcat = async () => {
  const res = await viewLiaison(props.id)
  state.info = res.data
}
const onCancel = () => {
  emit('onCancel')
}

getConcat()
</script>

<template>
  <el-dialog
    v-model="state.visible"
    title="查看联系方式"
    width="600px"
    :before-close="onCancel"
  >
    <div class="info-box">
      <div>
        <span class="name">张三三</span>
        <span>{{ state.info.jobNames }}</span>
      </div>
      <div>
        <span class="title">虚拟电话:</span>
        <span>{{ state.info.userVirtualPhone }}</span>
      </div>
      <div>
        <span class="title">真实电话:</span>
        <span>{{ state.info.userPhone }}</span>
      </div>
      <div>
        <span class="title">微信:</span>
        <span>{{ state.info.weChatCode }}</span>
      </div>
      <div>
        <span class="title">邮箱:</span>
        <span>{{ state.info.userEmail }}</span>
      </div>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button type="primary" @click="onCancel">我知道了</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.info-box {
  line-height: 27px;
  margin-left: 30px;
  .name {
    font-weight: bold;
    margin-right: 10px;
    font-size: 16px;
  }
  .title {
    color: rgb(170 169 169);
    margin-right: 8px;
  }
}
</style>
