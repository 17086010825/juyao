<!--
 * @Author: bowen
 * @Date: 2023-04-19 13:39:57
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-25 13:07:35
 * @Description: 荣誉殿堂查看更多
-->
<script setup lang="ts">
import { useModalStore } from '@/views/home/store/useModalStore'

const modalStore = useModalStore()
</script>

<template>
  <el-dialog
    :model-value="modalStore.getModal('hallOfHonourDetail')"
    width="900px"
    @close="modalStore.closeModal('hallOfHonourDetail')"
  >
    <template #header>
      <div class="jy-align-end">
        <div class="title">第一季度</div>
        <div class="sub">经纪人业绩排行</div>
        <div class="time">2023.04.01 10:00:00更新</div>
      </div>
    </template>
    <div class="myInfo jy-justify-between">
      <div class="jy-align-center">
        <div class="avatar">
          <img
            src="http://139.215.226.91/3911/userPhoto/2023/03/30/1698177858399735_images.jpg"
          />
        </div>
        <div class="name">李思思 1532</div>
      </div>
      <div class="jy-align-center">
        <div class="rank">当前排行：132</div>
        <div class="rank" style="margin-left: 24px">未上榜，继续加油！</div>
      </div>
    </div>
    <div v-for="item in 7" class="list_item jy-justify-between jy-align-center">
      <div class="jy-align-center">
        <div class="rank">{{ item + 3 }}</div>
        <div class="name">张三三</div>
        <div class="dept">宽城区-吉盛B店</div>
      </div>
      <div class="amount">40.5万</div>
    </div>
  </el-dialog>
</template>

<style scoped lang="scss">
.title {
  font-size: 24px;
  font-family: PingFangSC-Semibold, PingFang SC;
  font-weight: 600;
  color: #1f2329;
}
.sub {
  margin-left: 22px;
  font-size: 14px;
  font-family: PingFangSC-Medium, PingFang SC;
  font-weight: 500;
  color: #1f2329;
}
.time {
  font-size: 14px;
  font-family: PingFangSC-Regular, PingFang SC;
  font-weight: 400;
  color: #85888c;
  margin-left: 22px;
}
.myInfo {
  width: 832px;
  height: 68px;
  background: #eef4ff;
  border-radius: 5px;
  border: 1px solid #e4e6ec;
  margin: 0 auto;
  padding: 0 35px 0 25px;
  .avatar {
    width: 46px;
    height: 46px;
    border-radius: 180px;
    overflow: hidden;
  }
  .name {
    margin-left: 24px;
    font-size: 14px;
    font-family: PingFangSC-Semibold, PingFang SC;
    font-weight: 600;
    color: #1f2329;
  }
  .rank {
    font-size: 14px;
    font-family: PingFangSC-Semibold, PingFang SC;
    font-weight: 600;
    color: #3370ff;
  }
}
.list_item {
  height: 48px;
  width: 832px;
  border-bottom: 1px solid #d8dee6;
  margin: 0 auto;
  padding: 0 12px;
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
</style>
