<!--
 * @Description: 录音
 * @Date: 2023-01-18 08:50:56
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-13 15:15:34
 * @FilePath: \juyao-business\src\views\house\second\detail\components\follow\Audio.vue
-->
<script lang="ts" setup>
const props = defineProps({
  playUrl: {
    // 录音地址
    type: String,
  },
  audioType: {
    // 点击录音条是否可以播放录音
    type: Boolean,
    default: true
  }
})
const state = reactive({
  loading: false,
  firstClick: true,
  src: '',
})

// 播放录音
const onLoadAudio = async () => {
  if (props.audioType) {
    state.src = props.playUrl
    state.firstClick = false
  }
}

</script>
<template>
  <div class="hz-flex-row-between audio-wrap">
    <audio class="audio" :controls='audioType' :src="state.src" autoplay style="width: 100%" />
    <div v-show="state.firstClick" v-loading="state.loading" class="simulate-play" @click="onLoadAudio">
      <div class="block" />
      <i class="el-icon-caret-right" />
    </div>

    <!-- TODO:用户信息userInfo -->
    <!-- <el-link v-if="userInfo.userId === 18713" class="download" type="primary" @click="onDownload">下载</el-link> -->
  </div>
</template>

<style lang="scss" scoped>
.audio-wrap {
  .audio {
    height: 20px;
    line-height: 20px;
  }

  .simulate-play {
    width: 46px;
    height: 20px;
    position: absolute;
    top: 7px;
    z-index: 1;
    background: #f1f3f4;

    &:hover {
      cursor: pointer;
    }

    .el-icon-caret-right {
      display: inline-block;
      text-align: center;
      font-size: 18px;
      padding-left: 14px;
    }
  }

  .download {
    width: 100px;
  }

  .block {
    display: inline-block;
    height: 0;
    width: 0;
    border-top: 10px solid rgb(0, 0, 0);
    border-bottom: 10px solid transparent;
    border-left: 5px solid transparent;
    border-right: 5px solid transparent;
    transform: rotate(-90deg);
  }
}
</style>
