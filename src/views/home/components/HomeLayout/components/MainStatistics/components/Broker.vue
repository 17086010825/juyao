<!--
 * @Author: bowen
 * @Date: 2023-04-20 13:39:20
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 14:21:08
 * @Description: 经纪人-近日商机
-->
<script setup lang="ts"></script>

<template>
  <div class="list">
    <div v-for="item in 5" class="list_item jy-justify-between">
      <div class="jy-align-center">
        <div class="jy-align-center" style="width: 200px">
          <div class="label">会上树的猪儿</div>
          <div class="tags jy-align-center">
            <div class="tag" style="background: #ffb214">授权电话</div>
            <div class="tag" style="background: #00be4c">已委托</div>
          </div>
        </div>
        <div class="date">04.07 10:00</div>
      </div>
      <div class="jy-align-center">
        <el-link type="primary" class="link">查看客源</el-link>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.list {
  // border-left: 1px solid #e4e7ec;
  // padding-left: 12px;
  .list_item {
    width: 100%;
    height: 35px;
    padding: 0px 6px;
    &:nth-child(odd) {
      background: #eff1f4;
    }
    &:nth-child(even) {
      background: #ffffff;
    }
    .label {
      font-size: 12px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #646a73;
      margin-right: 6px;
    }
    .tags {
      .tag {
        font-size: 12px;
        font-family: PingFangSC-Regular, PingFang SC;
        font-weight: 400;
        color: #ffffff;
        padding: 2px 3px;
        transform: scale(0.7);
        margin: 0;
      }
    }
    .date {
      font-size: 12px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #646a73;
    }
    .link {
      font-size: 12px;
    }
  }
}
</style>
