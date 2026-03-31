<!--
 * @Author: bowen
 * @Date: 2023-04-18 20:33:13
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 17:41:38
 * @Description: 荣誉殿堂模块
-->
<script setup lang="ts">
import TabsVue from '@/views/home/components/HomeLayout/components/HallOfHonour/components/Tabs.vue'
import ModuleHeaderVue from '@/views/home/components/ModuleHeader.vue'
import useJump from '@/hook/useJump'
import hallOfHonour_default from '@/assets/hallOfHonour_default.png'
import No1 from '@/assets/No1.png'
import No2 from '@/assets/No2.png'
import No3 from '@/assets/No3.png'

const { jumpQuery } = useJump()
const listLoading = ref(false)
const handleChange = (id) => {
  listLoading.value = true
  setTimeout(() => {
    listLoading.value = false
  }, 1000)
}
</script>

<template>
  <div class="hallOfHonour">
    <ModuleHeaderVue
      title="荣誉殿堂"
      @more="jumpQuery('hallOfHonourPage', {})"
    />
    <div v-if="true">
      <TabsVue @change="handleChange" />
      <div v-loading="listLoading" class="list">
        <div class="update_time">2023.04.01 10:00:00更新</div>
        <div class="header_rank jy-align-start jy-justify-evenly">
          <div class="jy-flex-col jy-align-center jy-justify-center">
            <img :src="No3" />
            <div class="header_rank_name">东师大街东南A店东南A店</div>
            <div class="jy-align-center header_rank_sub">
              <div>东北战区</div>
              <div style="margin-left: 6px">495万</div>
            </div>
          </div>
          <div class="jy-flex-col jy-align-center jy-justify-center">
            <img :src="No1" />
            <div class="header_rank_No1_name">东师大街东南A店东南A店</div>
            <div class="jy-align-center header_rank_No1_sub">
              <div>东北战区</div>
              <div style="margin-left: 6px">495万</div>
            </div>
          </div>
          <div class="jy-flex-col jy-align-center jy-justify-center">
            <img :src="No2" />
            <div class="header_rank_name">东师大街东南A店东南A店</div>
            <div class="jy-align-center header_rank_sub">
              <div>东北战区</div>
              <div style="margin-left: 6px">495万</div>
            </div>
          </div>
        </div>
        <div
          v-for="item in 7"
          class="list_item jy-justify-between jy-align-center"
        >
          <div class="jy-align-center">
            <div class="rank">{{ item + 3 }}</div>
            <div class="name">张三三</div>
            <div class="dept">宽城区-吉盛B店</div>
          </div>
          <div class="amount">40.5万</div>
        </div>
      </div>
    </div>
    <div v-else class="default jy-flex-col jy-align-center jy-justify-center">
      <img :src="hallOfHonour_default" class="default_img" />
      <div class="default_text">暂无数据</div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.hallOfHonour {
  width: 100%;
  height: 100%;
  background: #fff;
  border-radius: 4px;
  padding: 16px 20px;

  .title {
    font-size: 14px;
    font-family: PingFangSC-Semibold, PingFang SC;
    font-weight: 600;
    color: #646a73;
  }
  .arrow {
    width: 14px;
    height: 14px;
  }

  .list {
    .update_time {
      font-size: 12px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #b6babf;
      white-space: nowrap;
      margin-top: 6px;
    }
    .header_rank {
      margin-top: 9px;
      padding-bottom: 11px;
      border-bottom: 1px solid #d8dee6;
      .header_rank_No1_name {
        width: 120px;
        font-size: 14px;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        color: #646a73;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .header_rank_No1_sub {
        font-size: 12px;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        color: #646a73;
        margin-top: 6px;
      }
      .header_rank_name {
        width: 100px;
        font-size: 12px;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        color: #646a73;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .header_rank_sub {
        font-size: 12px;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        color: #646a73;
        margin-top: 6px;
        // 浏览器限制最小px为12 只能用缩放实现
        transform: scale(0.8);
      }
    }
    .list_item {
      height: 46px;
      border-bottom: 1px solid #d8dee6;
      padding: 0 16px;
      .rank {
        width: 20px;
        font-size: 14px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #1f2329;
        margin-right: 25px;
      }
      .name {
        width: 45px;
        font-size: 14px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #1f2329;
        margin-right: 25px;
      }
      .dept {
        font-size: 14px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #646a73;
      }
      .amount {
        font-size: 14px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #1f2329;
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
