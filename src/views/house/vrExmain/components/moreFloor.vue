<!--
 * @Description: 多楼层VR
 * @Date: 2023-02-15 19:53:23
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-16 09:55:56
 * @FilePath: \juyao-platform\src\views\house\vrExmain\components\moreFloor.vue
-->
<script lang="ts" setup>
import { useRouter } from 'vue-router'
import TitleBar from '@/components/TitleBar/index.vue'
import { useJump } from '@/hook'
const { jumpQuery } = useJump()
const router = useRouter()
const floorList = reactive([
  {
    floorNum: 1,
    image:
      'https://img0.baidu.com/it/u=1472391233,99561733&fm=253&app=138&size=w931&n=0&f=JPEG&fmt=auto?sec=1676566800&t=a767d479671bb0e3128359efb28cae16',
    planUrl:
      'https://img0.baidu.com/it/u=1472391233,99561733&fm=253&app=138&size=w931&n=0&f=JPEG&fmt=auto?sec=1676566800&t=a767d479671bb0e3128359efb28cae16',
    vrUrl: 'http://139.215.226.91//3911/vr/2022/08/21/FY-20-348287/vtour/tour.html',
  },
  {
    floorNum: 2,
    image:
      'https://img0.baidu.com/it/u=1472391233,99561733&fm=253&app=138&size=w931&n=0&f=JPEG&fmt=auto?sec=1676566800&t=a767d479671bb0e3128359efb28cae16',
    planUrl:
      'https://img0.baidu.com/it/u=2028084904,3939052004&fm=253&app=138&size=w931&n=0&f=JPEG&fmt=auto?sec=1676653200&t=7ddcfef0ac0e67b5239b0eee0589989c',
    vrUrl: 'http://139.215.226.91//3911/vr/2022/08/16/3534_F_1/vtour/tour.html',
  },
])
const toVR = (row) => {
  // views/house/vrExmain/Preview.vue
  router.push({
    path: '/static/VR/examine',
    query: {
      type: 'more',
      floorList: JSON.stringify(floorList as any),
      clickFloor: row.floorNum,
      showFloor: true as any,
    },
  })
  console.log('🚀 ~ file: moreFloor.vue:31 ~ toVR ~ floorList.value', floorList)
}
</script>
<template>
  <div>
    <div v-for="item in floorList" :key="item" class="list">
      <TitleBar class="baseInfoBar">
        <template #title>{{ item.floorNum }}层</template>
      </TitleBar>
      <div class="img-box">
        <img :src="item.image" class="img" alt="" />
        <img :src="item.image" class="img vr" alt="" @click="toVR(item)" />
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.img-box {
  display: flex;
  margin-bottom: 30px;
  .img {
    width: 200px;
    height: 200px;
    margin-right: 20px;
  }
  .vr {
    cursor: pointer;
  }
}
</style>
