<!--
 * @Description: 查看VR
 * @Date: 2023-01-14 16:08:21
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-21 14:45:58
 * @FilePath: \juyao-platform\src\views\house\second\detail\components\VR\Preview.vue
-->
<script lang="ts" setup>
import { useRoute } from 'vue-router'
const route = useRoute()
const state = reactive({
  loading: false,
  floorActived: 0,
  showFloor: false,
  floorList: [],
  checkStatus: '',
  clickFloor: 0,
  url: '',
})
const type = computed(() => {
  return route.query.type
})
// 单层vr预览
if (type.value === 'single') {
  state.url = route.query.url
}

// 多层vr预览
if (type.value === 'more') {
  // 是否展示多层
  state.showFloor = route.query.showFloor
    ? (route.query.showFloor as any)
    : false
  // 多层楼层信息
  state.floorList = route.query.floorList ? (route.query.floorList as any) : []
  // 多层楼层索引
  state.clickFloor = route.query.clickFloor
    ? (route.query.clickFloor as any)
    : 0
  // 接受父级楼层层数
  state.floorActived = state.clickFloor
  // 获取楼层vr
  state.url = state.floorList[state.clickFloor].vrUrl
}

// 楼层选择
const floorClick = (index) => {
  state.floorActived = index
  state.url = state.floorList[index].vrUrl
}
</script>
<template>
  <div class="container">
    <div v-if="state.showFloor" class="floor">
      <div
        v-for="(item, index) in state.floorList"
        :key="index"
        :class="
          state.floorActived === index ? 'floor-item-actived' : 'floor-item'
        "
        @click="floorClick(index)"
      >
        {{ item.floorNum }} 层
        <span v-if="state.floorActived === index">√</span>
      </div>
    </div>

    <iframe id="vr_preview" class="vr-wrap" :src="state.url" />
  </div>
</template>
<style lang="scss" scoped>
.container {
  position: relative;
  .floor {
    position: absolute;
    left: 0;
    top: 50%;
    margin-top: -80px;
    .floor-item {
      cursor: pointer;
      color: #fff;
      width: 100px;
      text-align: center;
      padding: 20px 0;
      background: #000000;
      opacity: 0.6;
      span {
        margin-left: 5px;
      }
    }
    .floor-item-actived {
      cursor: pointer;
      color: #fff;
      width: 100px;
      text-align: center;
      padding: 20px 0;
      background: #000000;
      opacity: 0.8;
      span {
        margin-left: 5px;
      }
    }
  }
}
.vr-wrap {
  width: 100vw;
  height: calc(100vh - 98px);
  border: none;
}
:deep(button) {
  position: absolute;
  right: 20px;
  top: 20px;
}
</style>
