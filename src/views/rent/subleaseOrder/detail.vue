<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-26 09:51:45
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-26 13:37:04
 * @FilePath: \juyao-platform\src\views\rent\SubleaseOrder\detail.vue
 * @Description: 门店分租详情
-->
<script lang="ts" setup>
import { useRoute } from 'vue-router'
import Info from './components/detail/Info.vue'
import Contract from './components/detail/Contract.vue'
import RentingCom from './components/detail/RentingCom.vue'
import AInfo from './components/detail/AInfo.vue'
import BInfo from './components/detail/BInfo.vue'
import { useSubuleaseStore } from './store/detail'
const route = useRoute()
const { getDetails, SubuState } = useSubuleaseStore()
getDetails()
</script>
<template>
  <div class="detail">
    <main class="main">
      <!-- 门店信息 -->
      <Info :data="SubuState.data" />
      <!-- 合同详情 -->
      <Contract :data="SubuState.data" :to-examine="SubuState.toExamine" @getDetails="getDetails" />
      <!-- 租赁期间 -->
      <RentingCom
        :data="SubuState.data"
        :to-examine="SubuState.toExamine"
        :table-data="SubuState.tableData"
        :store-id="route.query.storeId"
        :contract-id="route.query.id"
        @getDetails="getDetails"
      />
    </main>
    <aside class="aside">
      <!-- 甲方信息 -->
      <AInfo :data="SubuState.data" />
      <!-- 乙方信息 -->
      <BInfo
        :data="SubuState.data"
        :contract-id="route.query.id"
        :to-examine="SubuState.toExamine"
        :b-info="SubuState.BInfo"
        @getDetails="getDetails"
      />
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
    .aside {
    }
  }
  .aside {
    min-width: 400px;
    width: 33.3%;
    border-left: 1px solid #dbdee9;
  }
}
</style>
