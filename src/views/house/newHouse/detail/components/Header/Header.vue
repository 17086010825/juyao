<!--
 * @Author: bowen
 * @Date: 2022-10-11 16:52:49
 * @LastEditors: bowen
 * @LastEditTime: 2022-12-21 16:24:33
 * @Description: 头部房源信息
-->
<script setup lang="ts">
import useEnum from '../../../hooks/useEnum'
import { useInfoStore } from '../../store/useInfoStore'
import EditFeaturedModalVue from './components/EditFeaturedModal/index.vue'

const infoStore = useInfoStore()
const { shelfStatusEnum } = useEnum()

const editFeaturedInfo = reactive({
  visible: false,
  title: '编辑特色信息',
})

const featured = computed(() =>
  infoStore.houseInfo.itemList
    .map((item) => item.name)
    .toString()
    .replace(/,/g, ' | '),
)
</script>

<template>
  <div class="header">
    <div class="left">
      <img :src="infoStore.houseInfo.houseCover" class="img" alt="" />
      <div class="info">
        <div class="title">
          <div style="margin-right: 6px">
            {{ infoStore.houseInfo.villageName }}
          </div>
          <el-tag>{{
            shelfStatusEnum[infoStore.houseInfo.shelfStatus]
          }}</el-tag>
        </div>
        <div class="jy-flex-center">
          <el-tag
            v-for="item in featured.split('|')"
            :key="item"
            type="info"
            style="margin-right: 6px"
            >{{ item }}</el-tag
          >
          <el-link
            v-auth="['houseNewsInfo:feature:save']"
            type="primary"
            @click="editFeaturedInfo.visible = true"
            >修改特色</el-link
          >
        </div>
        <div>【地址】：{{ infoStore.houseInfo.address }}</div>
        <div>【售楼处】：{{ infoStore.houseInfo.salesAddress }}</div>
      </div>
    </div>

    <div class="right">
      <div class="price">
        {{ infoStore.houseInfo.priceMin }}-{{ infoStore.houseInfo.priceMax }}
      </div>
      <div class="unit">元/m²</div>
    </div>
  </div>
  <EditFeaturedModalVue
    :visible="editFeaturedInfo.visible"
    :title="editFeaturedInfo.title"
    @close="editFeaturedInfo.visible = false"
    @after-modal-submit="
      () => {
        infoStore.getHouseInfo()
        editFeaturedInfo.visible = false
      }
    "
  />
</template>

<style lang="scss" scoped>
.header {
  display: flex;
  justify-content: space-between;
  margin: -12px -24px 0;
  padding: 24px;
  background-color: var(--el-bg-color);
  .left {
    display: flex;
    .img {
      width: 150px;
      height: 100px;
    }
    .info {
      margin-left: 12px;
      .title {
        display: flex;
        align-items: center;
        margin-left: 6px;
        font-size: 20px;
        font-weight: 600;
        .tag {
          margin-left: 6px;
        }
      }
    }
  }
  .right {
    display: flex;
    align-items: baseline;
    .price {
      font-weight: 600;
      font-size: 28px;
      color: #ff5e21;
    }
    .unit {
      margin-left: 6px;
      font-size: 12px;
      color: #ff5e21;
    }
  }
}
</style>
