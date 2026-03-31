<!--
 * @Author: bowen
 * @Date: 2023-04-18 20:33:13
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-19 15:57:39
 * @Description: 通知公告模块
-->
<script setup lang="ts">
import ModuleHeaderVue from '@/views/home/components/ModuleHeader.vue'
import notice_default from '@/assets/notice_default.png'
import { useListStore } from '@/views/auxiliaryModules/notice/list/store/useListStore'
import useJump from '@/hook/useJump'
import { useModalStore } from '@/views/home/store/useModalStore'
const listStore = useListStore()
const { jumpMenu } = useJump()
const modalStore = useModalStore()
listStore.getList()
</script>

<template>
  <div class="notice">
    <ModuleHeaderVue title="通知公告" @more="jumpMenu('noticeList', {})" />
    <div v-loading="listStore.listLoadingStatus">
      <el-scrollbar
        v-if="!listStore.listLoadingStatus && listStore.list.length"
        class="list"
      >
        <div
          v-for="item in listStore.list"
          :key="item.id"
          class="item jy-align-center jy-justify-between"
          @click="modalStore.openModal('notice', item)"
        >
          <div class="jy-align-center">
            <div class="list_item_tag jy-align-center jy-justify-center">
              {{ item.typeName }}
            </div>
            <div class="list_item_title">{{ item.title }}</div>
          </div>
          <div class="sub">
            {{ item.noticeDeptName }}-{{ item.noticeUserName }}&nbsp;
            {{ item.noticeDate }}
          </div>
        </div>
      </el-scrollbar>
      <div v-else class="default jy-flex-col jy-align-center jy-justify-center">
        <img :src="notice_default" class="default_img" />
        <div class="default_text">暂无数据</div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.notice {
  width: 100%;
  height: 330px;
  background: #ffffff;
  border-radius: 4px;
  padding: 16px 20px;

  .list {
    border-top: 1px solid rgba(216, 222, 230, 0.5);
    margin-top: 16px;
    height: 250px;
    .item {
      width: 100%;
      height: 47px;
      border-bottom: 1px solid rgba(216, 222, 230, 0.5);
      padding: 0 24px;
      cursor: pointer;
      .list_item_tag {
        width: 68px;
        height: 25px;
        background: #51b0fe;
        border-radius: 2px;
        color: #fff;

        font-size: 12px;
      }

      .list_item_title {
        font-size: 14px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #1f2329;
        margin-left: 12px;
      }

      .sub {
        font-size: 14px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #646a73;
      }
    }
  }

  .default {
    height: 100%;
    .default_img {
      width: 140px;
      height: 120px;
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
