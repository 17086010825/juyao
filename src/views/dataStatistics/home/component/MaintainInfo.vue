<!--
 * @Description: 房源维护信息
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-03 15:07:09
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-06 13:24:04
-->
<script setup lang="ts">
defineProps({
  total: Number, //总数
  info: {
    type: Object,
    default: {},
  },
})
</script>

<template>
  <div class="maintain">
    <div class="title">
      <span class="title-text">房源维护信息</span>
      <span class="total">当前房源维护总量：{{ total }}万</span>
    </div>
    <div class="progress-box">
      <div class="box">
        <el-progress
          type="circle"
          :percentage="info.imgPrecent"
          color="#008CFF"
          :stroke-width="10"
        >
          <template #default="{ percentage }">
            <span class="img">{{ percentage }}%</span>
            <div class="set">{{ info.imgSet }}套</div>
          </template>
        </el-progress>
        <div>图片覆盖率</div>
      </div>
      <div class="box">
        <el-progress
          type="circle"
          :percentage="info.VRPrecent"
          color="#25CBA4"
          :stroke-width="10"
        >
          <template #default="{ percentage }">
            <span class="VR">{{ percentage }}%</span>
            <div class="set">{{ info.VRSet }}套</div>
          </template>
        </el-progress>
        <div>VR覆盖率</div>
      </div>

      <div class="box">
        <el-progress
          type="circle"
          :percentage="info.keyPrecent"
          color="#9013FE"
          :stroke-width="10"
        >
          <template #default="{ percentage }">
            <span class="key">{{ percentage }}%</span>
            <div class="set">{{ info.keySet }}套</div>
          </template>
        </el-progress>
        <div>钥匙覆盖率</div>
      </div>

      <div class="box">
        <el-progress
          type="circle"
          :percentage="info.lookPrecent"
          color="#FF8F00"
          :stroke-width="10"
        >
          <template #default="{ percentage }">
            <span class="look">{{ percentage }}%</span>
            <div class="set">{{ info.lookSet }}套</div>
          </template>
        </el-progress>
        <div>带看覆盖率</div>
      </div>

      <div class="box">
        <el-progress
          type="circle"
          :percentage="info.goodPrecent"
          color="#7ED321"
          :stroke-width="10"
        >
          <template #default="{ percentage }">
            <span class="good">{{ percentage }}%</span>
            <div class="set">{{ info.goodSet }}套</div>
          </template>
        </el-progress>
        <div>优质好房率</div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.maintain {
  .title-text {
    color: #1f2329;
    font-size: 16px;
    font-weight: 600;
    margin-right: 40px;
  }
  .total {
    font-size: 12px;
    font-weight: 400;
    color: #85888c;
  }
  .progress-box {
    display: flex;
    justify-content: space-around;
    margin-top: 20px;
  }
  .VR,
  .look,
  .img,
  .key,
  .look,
  .good {
    font-weight: bold;
  }
  .img {
    color: #008cff;
  }
  .VR {
    color: #25cba4;
  }
  .key {
    color: #9013fe;
  }
  .look {
    color: #ff8f00;
  }
  .good {
    color: #7ed321;
  }
  .set {
    color: #515459;
    margin-top: 8px;
  }
  .box {
    text-align: center;
    margin-top: 20px;
  }
}
:deep(.el-progress path:first-child) {
  stroke: #eee;
}
</style>
