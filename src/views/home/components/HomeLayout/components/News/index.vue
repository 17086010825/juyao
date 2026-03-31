<!--
 * @Author: bowen
 * @Date: 2023-04-18 20:33:13
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-19 18:25:56
 * @Description: 新闻播报模块
-->
<script setup lang="ts">
import ModuleHeaderVue from '@/views/home/components/ModuleHeader.vue'
import news_default from '@/assets/news_default.png'
import { useNewsStore } from '@/views/home/components/HomeLayout/components/News/store/useNewsStore'
import useJump from '@/hook/useJump'
import { useModalStore } from '@/views/home/store/useModalStore'
const newsStore = useNewsStore()
const { jumpMenu } = useJump()
const modalStore = useModalStore()

const currentIndex = ref(0)
let startTime = null
let time = null
const next = () => {
  time = new Date().getTime()
  if (startTime === null) {
    startTime = time
  }
  if (time - startTime >= 4000) {
    startTime = time
    if (currentIndex.value + 1 === newsStore.list.length) {
      currentIndex.value = 0
    } else {
      currentIndex.value += 1
    }
  }

  requestAnimationFrame(next)
}
watchEffect(() => {
  if (newsStore.list.length > 1) {
    requestAnimationFrame(next)
  }
})
newsStore.getList()
</script>

<template>
  <div class="news">
    <ModuleHeaderVue title="新闻播报" @more="jumpMenu('pressReleases', {})" />
    <div v-loading="newsStore.listLoadingStatus">
      <template v-if="!newsStore.listLoadingStatus && newsStore.list.length">
        <div
          v-for="(item, index) in newsStore.list"
          :key="item.id"
          style="width: 100%"
        >
          <div
            v-show="index === currentIndex"
            class="jy-flex-row"
            style="margin-top: 12px; cursor: pointer; width: 100%"
            @click="modalStore.openModal('news', item)"
          >
            <div style="min-width: 119px; height: 84px" class="jy-align-center">
              <img
                :src="item.url"
                style="width: 119px; height: 84px; object-fit: cover"
              />
            </div>
            <div
              style="margin-left: 12px; width: 100%"
              class="jy-flex-col jy-justify-between"
            >
              <div class="content_title">{{ item.title }}</div>
              <div class="content_text" v-html="item.content"></div>
              <div class="jy-flex-row tools jy-justify-between">
                <div class="jy-align-center">
                  <div class="view_icon"></div>
                  {{ item.readNum || 0 }}
                </div>
                <div class="jy-align-center">
                  <div class="time_icon"></div>
                  {{
                    item.createTime.split('-')[1] +
                    '-' +
                    item.createTime.split('-')[2]
                  }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>

      <div v-else class="default jy-flex-col jy-align-center jy-justify-center">
        <img :src="news_default" class="default_img" />
        <div class="default_text">暂无数据</div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.news {
  width: 100%;
  height: 150px;
  background: linear-gradient(90deg, #ffffff 0%, #ffffff 100%);
  border-radius: 4px;
  padding: 16px 20px;

  .content_title {
    font-size: 14px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #1f2329;
  }
  .content_text {
    font-size: 12px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #646a73;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  .tools {
    width: 100%;
    font-size: 12px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #b6babf;
    .view_icon {
      width: 22px;
      height: 22px;
      background: url('@/assets/view.png');
    }
    .time_icon {
      width: 22px;
      height: 22px;
      background: url('@/assets/time.png');
    }
  }
  .default {
    height: 100%;
    .default_img {
      width: 100px;
      height: 80px;
    }
    .default_text {
      font-size: 12px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #c0d0e9;
      margin-top: 2px;
    }
  }
}
</style>
