<!--
 * @Description:楼盘成交量
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-30 17:58:26
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-14 10:47:38
-->
<script setup lang="ts">
import Table from '@/views/dataStatistics/infoStatistics/newHouse/propertiesSale/component/Table.vue'
import { useIndexStore } from '@/views/dataStatistics/infoStatistics/newHouse/propertiesSale/store/useIndexStore'
const { tabList, state, tabHandel } = useIndexStore()
</script>

<template>
  <div class="Intranet-up">
    <div class="top">
      <span class="title">楼盘成交数量</span>
      <el-popover placement="top-start" :width="500" trigger="hover">
        <template #reference>
          <IconifyIconOffline icon="question-filled" class="icon" />
        </template>
        <div class="hover-title">楼盘成交数量：以楼盘的维度统计成交量</div>
        <div class="hover-title-2">成交单数：该楼盘成交的新房交易数量</div>
        <div class="hover-title-2">同比：（本期数－同期数）÷ 同期数×100%</div>
        <div class="annotate">
          * 注：统计日期选择月份/日期时，计算同比数值；选择年份时不计算数值
        </div>
        <div class="hover-title-2">环比：（本期数－上期数）÷ 上期数×100%</div>
        <div class="annotate">
          * 注：统计日期选择月份/月份时，计算同比数值；选择日期时不计算数值
        </div>
        <div class="count">
          <div class="achiev">公司业绩总额：</div>
          <div>
            <div>该楼盘成交的新房交易公司的应收业绩之和</div>
            <div>应收业绩：应收业绩 = 应收金额 - 退款单 - 成本单</div>
            <div>成本单：审核已通过的成本项目单</div>
          </div>
        </div>
        <div class="hover-title-2">
          门店业绩总额：该楼盘成交的新房交易门店的应收业绩之和
        </div>
        <div class="hover-title-2">
          公司返佣金额：该楼盘成交的新房交易公司的佣金之和
        </div>
        <div class="hover-title-2">
          公司返佣金额：该楼盘成交的新房交易门店的佣金之和
        </div>
      </el-popover>
    </div>
    <Table />
  </div>
</template>

<style lang="scss" scoped>
.top {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  .title {
    font-size: 16px;
    font-weight: bold;
    margin-right: 5px;
  }

  .icon {
    color: rgb(154, 154, 154);
    cursor: pointer;
  }
  .tab-list {
    display: flex;
    margin-left: 20px;
    .tab {
      margin-right: 30px;
      cursor: pointer;
    }
    .actived {
      font-size: 16px;
      color: rgb(15, 64, 245);
      border-bottom: 1px solid rgb(15, 64, 245);
    }
  }
}
.hover-title {
  font-size: 16px;
  font-weight: bold;
  margin-right: 5px;
  margin-bottom: 5px;
}
.hover-title-2 {
  font-weight: bold;
  margin-bottom: 5px;
}
.annotate {
  color: rgb(154, 154, 154);
  margin-bottom: 15px;
  font-size: 12px;
}
.hover-bottom {
  display: flex;
  color: rgb(108, 108, 108);
  font-size: 12px;
  .icon {
    margin-right: 5px;
  }
}
.count {
  display: flex;
  .achiev {
    width: 70px;
  }
}
</style>
