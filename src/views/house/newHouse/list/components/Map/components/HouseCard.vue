<!--
 * @Author: bowen
 * @Date: 2022-12-11 13:18:40
 * @LastEditors: bowen
 * @LastEditTime: 2022-12-11 16:02:16
 * @Description: file content
-->
<script setup lang="ts">
defineProps({
  data: {
    type: Object,
    default() {
      return {}
    },
  },
})
</script>

<template>
  <div class="bmap_house_list_card jy-flex-row">
    <img :src="data.houseCover" class="bmap_house_list_card_img" />
    <div class="bmap_house_list_card_info">
      <div class="bmap_house_list_card_info_title jy-flex-row">
        <div>{{ data.villageName }}</div>

        <el-tag
          v-if="data.flagExistName"
          effect="plain"
          style="margin-left: 6px"
          :type="data.flagExist === 2 ? 'warning' : 'success'"
          >{{ data.flagExistName }}</el-tag
        >
      </div>
      <div class="bmap_house_list_card_sub">
        {{ data.purpose }}
      </div>
      <div>
        <el-tag v-for="tag in data.feature.split(',')" :key="tag" type="info" style="margin-right: 6px">{{
          tag
        }}</el-tag>
      </div>

      <div class="jy-flex-row jy-align-baseline bmap_house_list_card_price">
        <div class="bmap_house_list_card_totalPrice">{{ data.totalPriceSection }}</div>
        <div class="bmap_house_list_card_unitPrice">{{ data.priceSection }}</div>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.bmap_house_list_card,
.bmap_house_card {
  cursor: pointer;
  padding: 12px 16px;
  .bmap_house_list_card_img {
    width: 105px;
    height: 80px;
    border-radius: 2px;
  }
  .bmap_house_list_card_info {
    font-size: 16px;
    color: #222;
    min-width: 210px;
    margin-left: 16px;

    .bmap_house_list_card_info_title {
      width: 210px;
    }

    .bmap_house_list_card_sub {
      font-size: 11px;
      // margin-top: 8px;
    }

    .bmap_house_list_card_tag {
      padding: 3px;
      margin-right: 9px;
      border-radius: 2px;
      background-color: #edf0f3;
      font-family: PingFangSC-Regular;
      font-size: 11px;
      color: #849aae;
      letter-spacing: 0;
      line-height: 11px;
      display: inline-block;
    }

    .bmap_house_list_card_price {
      margin-top: 4px;

      .bmap_house_list_card_totalPrice {
        font-family: PingFangSC-Semibold;
        font-size: 16px;
        color: #fe615a;
        letter-spacing: 0;
        line-height: 16px;
        margin-right: 7px;
      }

      .bmap_house_list_card_unitPrice {
        font-family: PingFangSC-Regular;
        font-size: 11px;
        color: #999;
        letter-spacing: 0;
        line-height: 11px;
      }
    }
  }
}
</style>
