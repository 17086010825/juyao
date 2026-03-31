<!--
 * @Description: 商学院-课程
 * @Version: 1.0
 * @Author: 吴东宇
 * @Date: 2021-12-29 08:48:19

 * @LastEditors: sunye
 * @LastEditTime: 2023-03-21 16:43:43
-->
<template>
  <div class="course">
    <header class="header">{{ courseName }}</header>
    <section class="main">
      <main class="video-box">
        <div class="video-box-box">
          <Video
            v-if="isShowVideo"
            ref="videoRef"
            :time-step="timeStep"
            :can-download="false"
            :can-fast-forward="false"
            :course-id="courseId"
            :current-course="currentCourse"
            :preview-image="previewImage"
            :cloud-url="currentCourse?.cloudUrl"
            :flag-task="currentCourse?.flagTask"
            :praise-type="praiseType"
            @first-play="firstPlay"
            @change-percent="changePercent"
          />
        </div>
      </main>
      <aside class="aside">
        <nav class="aside-tabs">
          <div
            class="aside-tab-item"
            :class="currentTab === 'catalogue' ? 'active' : ''"
            @click="tabClick('catalogue')"
          >
            目录
          </div>
          <div
            class="aside-tab-item"
            :class="currentTab === 'introduce' ? 'active' : ''"
            @click="tabClick('introduce')"
          >
            课程介绍
          </div>
        </nav>
        <div v-show="currentTab === 'catalogue'" class="course-list">
          <div
            v-for="(item, i) in list"
            :key="i"
            class="course-item"
            @click="courseClick(item)"
          >
            <div
              class="course-item-name"
              :class="{
                active: activeStyleId === item.id,
                finished: ['已学完', '100%'].includes(item.scheduleName),
              }"
            >
              第{{ i + 1 }}节 {{ item.courseDetailName }}
            </div>
            <div
              v-if="['已学完', '100%'].includes(item.scheduleName)"
              class="course-item-progress"
            >
              已学完
            </div>
            <div
              v-else-if="item.scheduleName === '未学习'"
              class="course-item-progress"
            >
              未学习
            </div>
            <div v-else class="course-item-progress">
              已学{{ item.scheduleName }}
            </div>
          </div>
        </div>
        <div v-show="currentTab !== 'catalogue'" ref="givingRef" class="giving">
          <div v-html="giving" />
        </div>
      </aside>
    </section>
    <section class="other-courses">
      <div class="content">
        <VideoList
          title="相关课程"
          :data="courseData"
          :total="total"
          :size="size"
          :has-pagination="false"
          :has-change-videos="true"
          :clear-flag="clearFlag"
          @change-videos="onChange"
        />
        <div
          v-if="!courseData.length"
          :style="{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }"
        >
          <img :src="brokerDefault" />
          <div style="color: #85888c">暂无相关课程</div>
        </div>
      </div>
    </section>
  </div>
</template>

<script lang="ts" setup>
import { nextTick, onMounted, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import VideoList from './components/VideoList.vue'
import Video from './components/Video.vue'
import {
  collegeLearningRecordFirstPlay,
  collegeLearningRecordGetCourseByCourseId,
  collegeLearningRecordGetMyCourses,
} from '@/api/businessSchool'
import brokerDefault from '@/assets/brokerDefault.png'

const route = useRoute()

const givingRef = ref(null)
const videoRef = ref(null)

const courseId = ref(null) // 当前学习的课程id
const giving = ref() // 课程介绍
const current = ref(1) // 当前换一批次数（1开始)
const courseName = ref('') // 课程名称
const previewImage = ref('') // 封面
const currentTab = ref('catalogue')
const list = ref([]) // 课节列表,
const currentCourse = ref<any>({}) // 当前课节
const courseData = ref([])
const total = ref(0)
const size = ref(5)
const isShowVideo = ref(true)
const timeStep = ref(0)
const activeId = ref(0)
const activeStyleId = ref(0)
const praiseType = ref(0) // 当前课程是否点赞
const clearFlag = ref({})
const taskId = ref<any>('')

courseId.value = route.query.courseId
taskId.value = route.query.taskId

// 相关课程列表
const getCourseList = () => {
  collegeLearningRecordGetMyCourses(courseId.value).then((res: any) => {
    if (res.code === 200) {
      courseData.value = res.data || []
    }
  })
}

// 获取数据接口
const getList = () => {
  return collegeLearningRecordGetCourseByCourseId(courseId.value).then(
    (res: any) => {
      if (res.code === 200) {
        courseName.value = res.data.courseName
        list.value = res.data.list || []
        previewImage.value = res.data.coverUrl
        currentCourse.value = list.value[0]
        activeStyleId.value = list.value[0].id
        activeId.value = list.value[0].id
        giving.value = res.data.courseIntro
        praiseType.value = res.data.flagPraise
        list.value.forEach((e) => {
          e.isFirstFlag = true
        })
        nextTick(() => {
          forDom(givingRef.value)
        })
      }
    },
  )
}
const forDom = (root1) => {
  if (root1.children != undefined) {
    if (root1.tagName === 'IMG') {
      root1.style.width = '290px'
      root1.style.height = 'auto'
    }
    for (let i = 0; root1.children[i] != undefined; i++) {
      forDom(root1.children[i])
    }
  }
}

const changePercent = (v) => {
  currentCourse.value.scheduleName = v
}

// 切换课节
const courseClick = async (item) => {
  activeStyleId.value = item.id
  activeId.value = item.id
  // 重新渲染播放器数据
  isShowVideo.value = false
  timeStep.value = Date.now()
  setTimeout(() => {
    currentCourse.value = item
    isShowVideo.value = true
  }, 50)
}
// 首次播放 或者重播 需要调该接口
const firstPlay = async (type) => {
  if (currentCourse.value.isFirstFlag || type === 'replay') {
    const params: any = {
      courseId: courseId.value,
      lessonsId: currentCourse.value.id,
      duration: currentCourse.value.videoDuration,
      taskId: currentCourse.value.taskId || '',
    }
    if (currentCourse.value.flagTask) {
      params.overDate = currentCourse.value.overDate
      params.startDate = currentCourse.value.startDate
    }
    await collegeLearningRecordFirstPlay(params)
  }
  currentCourse.value.isFirstFlag = false
}
const tabClick = (tab) => {
  currentTab.value = tab
}
// 换一批
const onChange = () => {
  if (Math.ceil(Number(total) / Number(size.value)) === Number(current.value)) {
    current.value = 1
  } else {
    current.value++
  }
  getCourseList()
}
onMounted(() => {
  getCourseList()
  getList()
})
</script>

<style scoped lang="scss">
.course {
  width: 1200px;
  margin: 0 auto;
  font-family: SourceHanSansSC-regular;
  display: flex;
  flex-direction: column;

  .header {
    font-size: 18px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    margin: 23px 0 17px;
    color: #1f2329;

    color: rgba(16, 16, 16, 100);
    font-size: 28px;
  }

  .main {
    // flex-grow: 2;
    // height: 0;
    display: flex;

    .video-box {
      padding-right: 10px;
      height: 374px;
      width: 615px;
      flex-grow: 1;
      flex-direction: column;
      display: flex;

      .video-box-box {
        width: 100%;
        height: 100%;

        > * {
          width: 100%;
          height: 100%;
        }
      }
    }

    .aside {
      width: 310px;
      height: 374px;
      background: #e4e7ec;
      display: flex;
      flex-direction: column;
      .aside-tabs {
        padding: 14px 20px;
        font-size: 18px;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        color: #1f2329;

        border-bottom: 1px solid #cccccc;

        display: flex;
        //grid-gap: 50px;
        font-size: 24px;
        color: rgba(158, 158, 158, 100);

        .aside-tab-item {
          cursor: pointer;
          margin-right: 20px;

          &.active {
            color: rgba(16, 16, 16, 100);
          }
        }
      }
      .course-list,
      .giving {
        flex-grow: 1;
        overflow-y: auto;
      }
      .course-list {
        padding: 20px 0;

        .course-item {
          padding: 7px 12px;
          display: flex;
          justify-content: space-between;

          &-name {
            &.finished {
              color: rgba(3, 212, 99, 100);
            }

            &.active {
              color: rgba(79, 143, 255, 100);
            }
          }

          &-progress {
            color: rgba(158, 158, 158, 100);
          }
        }
      }
    }
  }

  .other-courses {
    margin-top: 30px;
    height: 0;
    min-height: 340px;
    flex-grow: 1;
    // padding: 10px 40px 40px;
    display: flex;
    flex-direction: column;

    .title {
      font-size: 22px;
      font-weight: 400;
    }

    .content {
      flex-grow: 1;
      text-align: center;
    }
  }
}

@media screen and (max-width: 1441px) {
  .course {
    width: 100%;
  }
}
</style>
