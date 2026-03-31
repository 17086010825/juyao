<script lang="ts" setup>
import Audio from '@/views/house/second/detail/components/follow/Audio.vue'
defineProps({
  playUrl: String
})
const emit = defineEmits(['onCancel'])
const state = reactive({
  visible: true
})
const onCancel = () => {
  emit('onCancel')
}
</script>  
<template >
  <el-dialog v-model="state.visible" title="播放录音" width="500px" :before-close="onCancel">
    <div class="audio">
      <Audio ref="audioRef" :play-url="playUrl" :audioType="true" />

    </div>
  </el-dialog>
</template> 
<style lang="scss" setup>
.audio {
  position: relative;
}

.audio .audio-wrap .simulate-play {
  top: -1px;

  .block {
    margin-left: 20px;
  }
}

:deep(.simulate-play) {
  top: -1px;
}
</style>