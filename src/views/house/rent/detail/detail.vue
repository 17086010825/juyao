<!--
 * @Description: 租赁房源详情
 * @Date: 2023-02-21 14:29:30
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-17 13:33:58
 * @FilePath: \juyao-business\src\views\house\rent\detail\detail.vue
-->
<script lang="ts" setup>
import { useRoute } from 'vue-router'
import BaseInfo from '@/views/house/rent/detail/components/BaseInfo.vue'
import OperateBar from '@/views/house/rent/detail/components/OperateBar.vue'
import VRIndex from '@/views/house/rent/detail/components/VR/VRIndex.vue'
import Follow from '@/views/house/rent/detail/components/Follow.vue'
import Similar from '@/views/house/rent/detail/components/Similar/index.vue'
import Match from '@/views/house/rent/detail/components/Match.vue'
import Journal from '@/views/house/rent/detail/components/Journal.vue'
import useLocation from '@/hook/useLocation'
import { useRentDetailStore } from '@/views/house/rent/detail/store/useRentDetailStore'

const { detailState, queryDetails } = useRentDetailStore()
const route = useRoute()
const { params } = useLocation()
const tabList = ref([])
const activeTab = ref('baseInfo')
watchEffect(() => {
  // 车位，商铺，写字楼没有相似房源
  //  1:住宅 2：别墅 3：公寓 4：商铺 5：写字楼 8：车位
  if ([4, 5, 8].includes(detailState.detailData.purpose)) {
    tabList.value = [
      { name: 'baseInfo', label: '基本信息', component: BaseInfo },
      { name: 'VR', label: 'VR及图片', component: VRIndex },
      { name: 'follow', label: '跟进记录', component: Follow },
      { name: 'match', label: '匹配客户', component: Match },
      { name: 'journal', label: '日志', component: Journal },
    ]
  } else {
    tabList.value = [
      { name: 'baseInfo', label: '基本信息', component: BaseInfo },
      { name: 'VR', label: 'VR及图片', component: VRIndex },
      { name: 'follow', label: '跟进记录', component: Follow },
      { name: 'similar', label: '相似房源', component: Similar },
      { name: 'match', label: '匹配客户', component: Match },
      { name: 'journal', label: '日志', component: Journal },
    ]
  }
})

// 客源did
const houseId = computed(() => {
  return params.id
})

onBeforeMount(() => {
  queryDetails(params.id)
})
</script>
<template>
  <div>
    <!-- 操作按钮 -->
    <OperateBar :detail-data="detailState.detailData" :purpose="detailState.detailData.purpose" />
    <!-- 房屋内容 -->
    <el-tabs v-model="activeTab" type="border-card" class="info-tab">
      <el-tab-pane
        v-for="item in tabList"
        :key="item.name"
        class="min-height-control"
        :name="item.name"
        :label="item.label"
      >
        <component
          :is="item.component"
          v-if="activeTab === item.name"
          :id="route.query.id"
          :code-village="detailState.detailData.codeVillage"
          :code="detailState.detailData.codeDeal"
        />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<style lang="scss" scoped>
@import '@/views/house/second/detail/detail.scss';
</style>
