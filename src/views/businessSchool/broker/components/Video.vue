<!--
 * @Description: 商学院-视频组件
 * @Version: 1.0
 * @Author: 吴东宇
 * @Date: 2021-12-29 08:48:19
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-09 08:43:32
-->
<template>
  <div class="video">
    <div id="mse" ref="mse" class="mse" />
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref, toRef, watch } from 'vue'
import Player from 'xgplayer'
import HlsJsPlayer from 'xgplayer-hls.js'
import {
  collegeLearningRecordAlterSpeed,
  collegeLearningRecordContinuousPlay,
  collegeLearningRecordSuspendPlay,
  collegeMyCourseSetPraise,
} from '@/api/businessSchool'
import likes from '@/assets/likes.png'
import { ElMessage } from 'element-plus'

const props = defineProps({
  timeStep: {
    type: Number,
    default: 0,
  },
  // 是否可以倍速
  canSpeed: {
    type: Boolean,
    default: true,
  },
  // 是否快进
  canFastForward: {
    type: Boolean,
    default: true,
  },
  // 是否可以下载
  canDownload: {
    type: Boolean,
    default: true,
  },
  // 云Url
  cloudUrl: {
    type: String,
    default: '',
  },
  // 封面
  previewImage: {
    type: String,
    default: '',
  },
  // 是否任务课程
  flagTask: {
    type: Boolean,
    default: false,
  },
  // 课节
  currentCourse: {
    type: Object,
    required: true,
  },
  // 课程id
  courseId: {
    type: [String, Number],
    required: true,
  },
  // 是否点赞
  praiseType: {
    type: [Number, String],
    default: 0,
  },
})
const emits = defineEmits(['firstPlay', 'changePercent'])
const likeStyle = `
    position: absolute;
    width: 37px;
    height: 37px;
    right: 30px;
    top: 20px;
    color: #000 !important;
    cursor: pointer;
    background-color: ${props.praiseType === 1 ? 'blue' : 'transparent'};
    border-radius:50%;
  `
const mse = ref(null)
const player = ref({}) // 播放器实例
const heartBeat = ref(0) // 心跳 60s一次
const heartBeatTimer = ref(null) // 心跳定时器
const isReplay = ref(false) // 是否已经播放完毕一次了
const lastTime = ref(0)

const init = () => {
  const el = document.querySelector('#mse')
  player.value = new HlsJsPlayer({
    el,
    url: props.cloudUrl,
    poster: props.previewImage,
    lastPlayTime: props.currentCourse.studyLastTiming,
    playbackRate: [0.25, 0.5, 0.75, 1, 1.5, 2],
  })
  player.value.on('play', startHeart)
  player.value.on('pause', () => stopHeart(1))
  player.value.on('ended', () => stopHeart(2))
  player.value.on('timeupdate', onTimeChange)
}

watch(toRef(props, 'praiseType'), () => {
  if (props.praiseType) {
    if (document.querySelector('#like')) {
      document.querySelector('#like').style.backgroundColor = props.praiseType ? 'blue' : 'transparent'
    }
  }
})
watch(toRef(props, 'previewImage'), () => {
  init()
})
watch(toRef(props, 'currentCourse'), (val) => {
  if (val?.id) {
    lastTime.value = 0
  }
})

onMounted(() => {
  if (props.timeStep !== 0) {
    init()
  }
  const el = document.createElement('img')
  el.src = likes
  el.onclick = onLikes
  el.style = likeStyle
  el.id = 'like'
  mse.value.appendChild(el)
})

// 开始播放
const startHeart = () => {
  // 是否首次播放
  emits('firstPlay')

  if (isReplay.value === true) {
    emits('firstPlay', 'replay')
  }
  heartBeatTimer.value = setInterval(() => {
    heartBeat.value += 1
    if (heartBeat.value === 10) {
      heartBeat.value = 0
      collegeLearningRecordContinuousPlay({
        courseId: props.courseId,
        lessonsId: props.currentCourse.id,
        studyLastTiming: Number(player.value.currentTime.toFixed(0)),
        learningTime: 10,
      })
    }
  }, 1000)
}
// 暂停/结束播放
const stopHeart = async (type) => {
  if (type === 2) {
    isReplay.value = true
  }
  clearInterval(heartBeatTimer.value)
  const params: any = {
    courseId: props.courseId,
    lessonsId: props.currentCourse.id,
    duration: props.currentCourse.videoDuration,
    taskId: props.currentCourse.taskId || '',
    studyLastTiming: props.currentCourse.flagTask ? Math.trunc(lastTime.value) : Math.trunc(player.value.currentTime),
    type,
  }
  if (props.currentCourse.flagTask) {
    params.overDate = props.currentCourse.overDate
    params.startDate = props.currentCourse.startDate
  }
  const res: any = await collegeLearningRecordSuspendPlay(params)
  if (res.code === 200) {
    emits('changePercent', res.data.scheduleName)
    // this.currentCourse.scheduleName = res.data.scheduleName
  }
  return res
}
// 监测变化
const onTimeChange = async () => {
  if (Math.abs(player.value.currentTime - lastTime.value) >= 2 && lastTime.value !== 0) {
    if (props.currentCourse.flagTask) {
      player.value.currentTime = lastTime.value
      return
    }
    collegeLearningRecordAlterSpeed({
      courseId: props.courseId,
      lessonsId: props.currentCourse.id,
      studyLastTiming: Math.trunc(player.value.currentTime),
    })
  }
  lastTime.value = Math.trunc(player.value.currentTime)
}
// 点赞
const onLikes = () => {
  collegeMyCourseSetPraise({
    courseId: props.courseId,
  }).then((res: any) => {
    if (res.code == 200) {
      if (res.message === '点赞') {
        ElMessage({
          message: '点赞成功',
          type: 'success',
        })
        document.querySelector('#like').style.backgroundColor = 'blue'
      } else {
        document.querySelector('#like').style.backgroundColor = 'transparent'
        ElMessage({
          message: '取消点赞成功',
          type: 'success',
        })
      }
    }
  })
}
</script>

<style scoped lang="scss">
.video {
  display: flex;
  justify-content: flex-start;
}

.mse {
  width: 100% !important;
  height: 100% !important;
  position: relative;
}
</style>
