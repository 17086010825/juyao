<!--
 * @Description: 商学院-我的课程
 * @Version: 1.0
 * @Author: 吴东宇
 * @Date: 2021-12-29 08:48:19
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-21 15:30:57
-->
<template>
  <div class="my-courses">
    <header class="header">
      <div class="studyRecord" @click="tabClick('studyRecord')">
        <el-tag
          class="tag"
          :class="tabClass('studyRecord', false)"
          :type="tabClass('studyRecord', true)"
          effect="plain"
          >学习记录</el-tag
        >
      </div>
      <div class="myTask" @click="tabClick('myTask')">
        <el-tag
          :class="tabClass('myTask', false)"
          class="tag"
          :type="tabClass('myTask', true)"
          effect="plain"
          >我的任务</el-tag
        >
      </div>
    </header>
    <main class="main">
      <header class="header">
        <div
          v-for="(item, i) in navList"
          :key="i"
          class="item"
          :class="{ active: currentSubTab === item.name }"
          @click="navChange(item.name)"
        >
          {{ currentTab !== 'myTask' ? item.label : item.label2 }}
        </div>
      </header>
      <div class="list">
        <div
          v-for="(item, i) in 'studyRecord' === currentTab
            ? studyList || []
            : taskList || []"
          :key="i"
          class="item"
        >
          <div class="item-pic" @click="enter(item)">
            <el-image class="pic" fit="cover" :src="item.taskUrl" />
            <div
              v-if="
                item.isTask && item.state === 1 && 'studyRecord' === currentTab
              "
              class="pic-tag"
            >
              任务课程
            </div>
            <div v-if="item.state !== 1" class="pic-tag2">该课程已下架</div>
            <div
              v-if="
                item.isTaskFlag === 0 &&
                item.state === 1 &&
                'studyRecord' !== currentTab
              "
              class="pic-tag"
            >
              进行中
            </div>
            <div
              v-if="
                item.isTaskFlag === 1 &&
                item.state === 1 &&
                'studyRecord' !== currentTab
              "
              class="pic-tag"
            >
              未开始
            </div>
            <div
              v-if="
                item.isTaskFlag === 2 &&
                item.state === 1 &&
                'studyRecord' !== currentTab
              "
              class="pic-tag"
            >
              已结束
            </div>
          </div>
          <div class="item-desc">
            <div class="title">{{ item.courseName }}</div>
            <div class="name">
              {{ item.classifyAName }}/{{ item.classifyName }}
            </div>
            <div v-if="item.isTask" class="name">
              开始时间：{{
                moment(item.taskStartTime, 'YYYYMMDDHHmmss').format(
                  'YYYY-MM-DD',
                )
              }}
              <!-- <br> -->
              结束时间：{{
                moment(item.taskEndTime, 'YYYYMMDDHHmmss').format('YYYY-MM-DD ')
              }}
            </div>
            <div class="classHour">
              <span>
                {{ `共${item.pitch || 1}节/${item.durationName}` }}
              </span>
              <span class="right">{{ `${item.learnNum || 0}人学习` }}</span>
            </div>
            <div class="progress">
              <el-progress
                class="progress-bar"
                :text-inside="true"
                :stroke-width="26"
                :percentage="Math.round((item.taskProgress || 0) * 100)"
              />
            </div>
          </div>
          <div class="edit">
            <div class="like" @click="onLikes(item)">
              <span>点赞</span>
              <likeSVG1
                v-if="item.praiseType == 1"
                style="height: 20px; width: 20px"
                class="like-pic"
              />
              <likeSVG2
                v-else
                style="height: 20px; width: 20px"
                class="like-pic"
              />
            </div>
            <div class="num hz-mt10">{{ item.praiseNum || 0 }}</div>
            <span class="see">
              已观看:
              <span class="hz-ml10"
                >{{ Math.round(100 * (item.taskProgress || 0)) }}%</span
              >
            </span>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script lang="ts" setup>
import likeSVG1 from '@/assets/点赞.svg'
import likeSVG2 from '@/assets/点赞2.svg'
import {
  collegeMyCourseList,
  collegeMyCourseSetPraise,
  collegeMyCourseTaskList,
} from '@/api/businessSchool'
import moment from 'moment'
import { computed, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { jumpSXYDetail } from '.'

const currentTab = ref('studyRecord')
const currentSubTab = ref(1)
const navList = ref([
  { label: '学习中', label2: '未完成', name: 1 },
  { label: '已学完', name: 2, label2: '已完成' },
])
const taskList = ref([]) // 我的任务
const studyList = ref([]) // 学习记录
const isLike = ref(false)
const likeSVG = ref(likeSVG1)
const tabClass = computed(() => {
  return (type, flag) => {
    if (flag) {
      return currentTab.value === type ? '' : 'info'
    }
    return currentTab.value === type ? 'active' : ''
  }
})

const getList = async () => {
  if (currentTab.value === 'studyRecord') {
    // 学习记录
    const res = await collegeMyCourseList(currentSubTab.value)
    studyList.value = res.data || []
  }
  if (currentTab.value === 'myTask') {
    // 我的任务
    console.log(
      '🚀 ~ file: myCourses.vue:197 ~ getList ~ currentSubTab.value:',
      currentSubTab.value,
    )

    const res = await collegeMyCourseTaskList(currentSubTab.value)
    taskList.value = res.data || []
  }
}
const tabClick = (type) => {
  currentTab.value = type
  getList()
}
const navChange = (name) => {
  currentSubTab.value = name
  getList()
}
// 点赞
const onLikes = (item) => {
  collegeMyCourseSetPraise(item.courseId, item.version).then((res) => {
    ElMessage.success(res.data.flagPraise === 1 ? '点赞成功' : '取消点赞')
    getList()
  })
}
// 进入课程页
const enter = (item) => {
  jumpSXYDetail('course', {
    courseId: item.courseId,
    taskId: item.taskId,
  })
}
getList()
</script>

<style scoped lang="scss">
.my-courses {
  margin: 0 auto;
  padding: 20px;
  > .header {
    // padding: 20px 30px;
    display: flex;
    user-select: none;

    .studyRecord,
    .myTask {
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
      color: #1f2329;
      cursor: pointer;
      margin: 12px 12px 20px 0;

      .tag {
        border-radius: 4px;
        padding: 8px 11px;
        font-size: 14px;
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        height: 100%;
        color: rgba(16, 16, 16, 100);
        background: #d9d9d9;

        width: 75px;
        height: 36px;
        border-radius: 4px;
        border: 1px solid #d9d9d9;
        box-sizing: border-box;
        &.active {
          background-color: #fff;
          border: 1px solid #979797;
        }
      }
    }
  }

  .main {
    // padding: 0 30px;
    font-family: 'SourceHanSansSC-regular';

    .header {
      // padding: 10px 0;
      display: flex;
      grid-gap: 40px;
      user-select: none;

      .item {
        cursor: pointer;
        margin-right: 44px;
        padding: 12px 0;
        font-size: 14px;
        font-family: PingFangSC-Medium, PingFang SC;

        color: #646a73;
        &.active {
          font-weight: 700;
          color: #1f2329;
        }
      }
    }

    .list {
      display: flex;
      flex-direction: column;

      .item {
        padding: 12px 0;
        display: flex;
        gap: 20px;
        border-bottom: 1px solid #e4e7ec;
        .item-pic {
          position: relative;
          cursor: pointer;
          width: 195px;
          height: 113px;
          background: #e4e7ec;
          border-radius: 8px;
          overflow: hidden;
          .pic {
            width: 100%;
            height: 100%;
          }

          .pic-tag {
            font-size: 12px;
            position: absolute;
            top: 10px;
            left: 0;
            background-color: #fff;
            border-bottom-right-radius: 10px;
            border-top-right-radius: 10px;
            padding: 5px;
            padding-right: 10px;
          }

          .pic-tag2 {
            width: 100%;
            height: 100%;
            background-color: rgb(232, 232, 232);
            position: absolute;
            top: 0;
            left: 0;
            display: flex;
            justify-content: center;
            align-items: center;
            color: rgba(16, 16, 16, 100);
            font-size: 20px;
          }
        }

        .item-desc {
          padding: 10px 0;
          font-size: 20px;
          display: flex;
          flex-direction: column;
          justify-content: space-around;
          .title {
            font-size: 14px;
            font-family: PingFangSC-Medium, PingFang SC;
            font-weight: 600;
            color: #1f2329;
          }

          .name {
            font-size: 12px;
            font-family: PingFangSC-Regular, PingFang SC;
            color: #646a73;
          }

          .classHour {
            font-size: 12px;
            font-family: PingFangSC-Regular, PingFang SC;
            color: #646a73;
            .right {
              padding-left: 30px;
            }
          }

          .progress {
            display: flex;
            .progress-bar {
              height: 14px;
              width: 330px;
              border-radius: 0;
            }
          }
        }

        .edit {
          padding: 10px 0;
          display: flex;
          flex-direction: column;

          .num {
            text-align: center;
            font-size: 12px;
            flex-grow: 1;
          }
          .see {
            font-size: 12px;
            font-family: PingFangSC-Regular, PingFang SC;
            color: #646a73;
          }

          .like {
            text-align: center;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 10px;

            font-size: 12px;
            font-family: PingFangSC-Regular, PingFang SC;
            color: #646a73;
          }
        }
      }
    }
  }
}
@media screen and (min-width: 1441px) {
  .my-courses {
    width: 1200px !important;
  }
}

:deep(.el-progress-bar__outer) {
  height: 14px !important;
  .el-progress-bar__innerText {
    margin-top: -10px;
  }
}
</style>
