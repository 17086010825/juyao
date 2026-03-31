<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-22 10:26:31
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-27 13:53:34
 * @FilePath: \juyao-platform\src\views\rent\shopRent\detail.vue
 * @Description: 门店租赁合同-详情
-->
<script lang="ts" setup>
import { useRoute } from 'vue-router'
import Info from './components/detail/Info.vue'
import Contract from './components/detail/Contract.vue'
import RentingCom from './components/detail/RentingCom.vue'
import AInfo from './components/detail/AInfo.vue'
import BInfo from './components/detail/BInfo.vue'
import * as api from '@/api/shopRent'
import { useDetail } from './hooks'
const { state } = useDetail()
const route = useRoute()
const treeList = ref([])
const bInfo = ref()
// 合同详情
const getDetails = () => {
  api
    .storeLeasingGet(route.query.id)
    .then((res) => {
      if (res.code === 200) {
        state.data = res.data
        state.tableData = res.data.leaseTerm || []
        state.toExamine = res.data.toExamine
      }
    })
    .catch()
}
getDetails()
</script>
<template>
  <div class="detail">
    <main class="main">
      <!-- 门店信息 -->
      <Info :data="state.data" />
      <!-- 合同详情 -->
      <Contract :data="state.data" :to-examine="state.toExamine" @getDetails="getDetails" />
      <!-- 租赁期间 -->
      <RentingCom :data="state.data" :to-examine="state.toExamine" :table-data="state.tableData"
        :contract-id="route.query.id" @getDetails="getDetails" />
    </main>
    <aside class="aside">
      <!-- 甲方信息 -->
      <AInfo :data="state.data" />
      <!-- 乙方信息 -->
      <BInfo ref="bInfo" :data="state.data" :contract-id="route.query.id" :to-examine="state.toExamine"
        @getDetails="getDetails" />
    </aside>
  </div>
</template>
<style lang="scss" scoped>
.detail {
  display: flex;
  background-color: #fff;
  border: 1px solid #dbdee9;

  .main {
    width: 0;
    flex-grow: 1;
    font-size: 14px;
    font-family: PingFangSC-Regular, PingFang SC;

    .main-bar {
      margin-top: 0;
    }

    .table-box {
      padding: 0 16px;
    }

    .aside {}
  }

  .aside {
    min-width: 400px;
    width: 33.3%;
    border-left: 1px solid #dbdee9;
  }
}
</style>
