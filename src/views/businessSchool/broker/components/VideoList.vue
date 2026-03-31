<!--
 * @Description: 商学院-视频列表组件
 * @Version: 1.0
 * @Author: 吴东宇
 * @Date: 2021-12-29 08:48:19
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-09 13:28:45
-->
<template>
  <div class="main-class">
    <header class="class-header">
      <div class="class-header-title">{{ title }}</div>
      <div v-if="hasChangeVideos" class="class-header-change" @click="onChange">
        换一批
        <img
          :src="changePic"
          :style="{
            width: '15px',
            height: '15px',
            marginLeft: '5px',
          }"
        />
      </div>
    </header>
    <main
      class="class-list"
      :style="{ 'grid-template-columns': `repeat(${columns},1fr)` }"
    >
      <div v-for="(ele, i) in data || []" :key="i" class="class-item">
        <div class="class-item-preview" @click="enter(ele)">
          <el-image
            fit="cover"
            :src="ele.taskUrl"
            :style="{ height: picHeight }"
            class="img"
          />
        </div>
        <div class="class-item-desc">
          <div class="title">{{ ele.courseName }}</div>
          <div class="data">
            <span>
              {{ `共${ele.pitch || 1}节/共${ele.durationName}` }}
            </span>
            <span>
              {{
                `${
                  title === '相关课程' ? ele.peopleNumber : ele.learnNum || 0
                }人学习`
              }}
            </span>
          </div>
        </div>
      </div>
    </main>
    <div class="pagination">
      <el-pagination
        v-if="hasPagination"
        v-model:current-page="current"
        class="hz-mr16"
        background
        small
        layout="prev, pager, next"
        :total="total"
        :page-size="size"
        @current-change="pageChange"
        @size-change="pageChange"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import changePic from '@/assets/change.png'
import { ref } from 'vue'
import useJump from '@/hook/useJump'
const { jumpQuery } = useJump()

const props = defineProps({
  // 是否有分页功能
  hasPagination: {
    type: Boolean,
    default: false,
  },
  // 是否有换一批功能
  hasChangeVideos: {
    type: Boolean,
    default: false,
  },
  // 主要数据
  data: {
    type: Array,
    required: true,
  },
  total: {
    default: 0,
    type: Number,
  },
  title: {
    type: String,
    default: '',
  },
  size: {
    type: Number,
    default: 5,
  },
  picHeight: {
    type: String,
    default: '100%',
  },
  columns: {
    type: Number,
    default: 5,
  },
})
const emits = defineEmits(['changeVideos', 'pageChange'])
const current = ref(1)
const onChange = () => {
  emits('changeVideos')
}
// 分页
const pageChange = (data) => {
  current.value = data
  emits('pageChange', data)
}
// 进入课程页
const enter = (item) => {
  jumpQuery('course', {
    courseId: props.title === '相关课程' ? item.id : item.courseId,
  })
}
</script>

<style scoped lang="scss">
.main-class {
  .class-header {
    padding: 24px 10px 10px 0;
    display: flex;
    justify-content: space-between;
    font-size: 16px;
    .class-header-title {
      font-weight: 700;
    }
    .class-header-change {
      display: flex;
      align-items: center;
      cursor: pointer;
      user-select: none;
    }
  }
  .class-list {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    grid-gap: 20px;
    .class-item {
      display: flex;
      flex-direction: column;
      border-radius: 8px;
      overflow: hidden;
      border: 1px solid #d9d9d9;
      .class-item-preview {
        cursor: pointer;
        height: 100px;
        .img {
          width: 100%;
          height: 100px;
        }
      }
      .class-item-desc {
        // height: 53px;
        border-top: 1px solid #d9d9d9;
        padding: 0 10px;

        .title {
          padding: 10px 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          font-size: 12px;
          font-family: PingFangSC-Regular, PingFang SC;
          color: #1f2329;
        }
        .data {
          display: flex;
          justify-content: space-between;
          font-size: 11px;
          font-family: PingFangSC-Regular, PingFang SC;
          color: #646a73;
        }
      }
    }
  }
  .pagination {
    .hz-mr16 {
      display: flex;
      justify-content: flex-end;
    }
  }
}
@media screen and (max-width: 1441px) {
  .main-class {
    .class-header {
      padding: 32px 10px 12px 0;
    }
    .class-list {
      .class-item {
        .class-item-preview {
          height: 130px;
          .img {
            height: 130px;
          }
        }
      }
    }
  }
}
</style>
