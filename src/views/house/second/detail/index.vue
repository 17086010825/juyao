<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-12-25 09:04:03
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-07 15:02:14
 * @FilePath: \juyao-business\src\views\house\second\detail\index.vue
 * @Description: 二手房详情
-->
<script lang="ts" setup>
import { useRoute } from 'vue-router'
import OperateBar from './components/OperateBar.vue'
import BaseInfo from './components/BaseInfo.vue'
import VRIndex from './components/VR/VRIndex.vue'
import Follow from './components/follow/index.vue'
import Similar from './components/similar/index.vue'
import Match from './components/Match.vue'
import Journal from './components/Journal.vue'
import { useSecondDetailStore } from '@/views/house/second/detail/store/useSecondDetailStore'
const { detailState, queryDetails } = useSecondDetailStore()

const route = useRoute()

const tabList = reactive([
  { name: 'baseInfo', label: '基本信息', component: BaseInfo },
  { name: 'VR', label: 'VR及图片', component: VRIndex },
  { name: 'follow', label: '跟进记录', component: Follow },
  { name: 'similar', label: '相似房源', component: Similar },
  { name: 'match', label: '匹配客户', component: Match },
  { name: 'journal', label: '日志', component: Journal },
])
const activeTab = ref('baseInfo')
const goFollowTab = () => {
  activeTab.value = 'follow'
}

onBeforeMount(async () => {
  await queryDetails(route.query.id)
})
</script>
<template>
  <div>
    <!-- 操作按钮 -->
    <OperateBar :detail-data="detailState.detailData" :code="detailState.detailData.codeDeal"
      :purpose="detailState.detailData.purpose" />
    <!-- 房屋内容 -->
    <el-tabs v-model="activeTab" type="border-card" class="info-tab">
      <el-tab-pane v-for="item in tabList" :key="item.name" class="min-height-control" :name="item.name"
        :label="item.label">
        <component :is="item.component" v-if="activeTab === item.name" :id="route.query.id"
          :code-village="detailState.detailData.codeVillage" :code="detailState.detailData.codeDeal"
          @goFollowTab="goFollowTab" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<style lang="scss" scoped>
@import '@/views/house/second/detail/detail.scss';

#pane-similar {
  min-height: calc(100vh - 327px);
}
</style>
