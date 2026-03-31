<!--
 * @Author: bowen
 * @Date: 2023-04-18 20:15:31
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-24 21:56:46
 * @Description: 任务模块
-->
<script setup lang="ts">
import arrow_right_icon from '@/assets/arrow_right.png'
</script>

<template>
  <div class="mission jy-align-center">
    <div class="mission_bg"></div>
    <div class="jy-align-center jy-justify-between" style="width: 100%">
      <div class="jy-align-baseline mission_text">
        您有
        <div class="mission_num">5</div>
        个待完成的房源验真任务！
      </div>
      <el-button
        color="#598AFF"
        round
        style="color: #fff; cursor: pointer; z-index: 10"
      >
        <div class="btn_text">去做任务</div>
        <img :src="arrow_right_icon" class="arrow" />
      </el-button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.mission {
  position: relative;
  width: 100%;
  height: 60px;
  border-radius: 4px;
  background-color: #fff;
  padding: 0 24px;
  .mission_bg {
    position: absolute;
    top: 0;
    right: 0;
    background: url('@/assets/mission_bg.png');
    height: 100%;
    width: 100%;
    background-repeat: no-repeat;
    background-position: right;
  }
  .mission_text {
    width: 228px;
    font-size: 14px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #252525;
    white-space: nowrap;
  }
  .mission_num {
    font-size: 24px;
    color: #f39700;
  }
  .btn_text {
    font-size: 14px;
    margin-left: 8px;
    margin-right: 4px;
  }
  .arrow {
    width: 14px;
    height: 14px;
  }
}
</style>
