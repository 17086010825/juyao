<!--
 * @Description:新房报备-楼盘卡片信息
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-14 16:31:49
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-27 15:11:46
-->
<script setup lang="ts">
import type * as CustomerType from '@/views/customer/source/management/types'

const props = defineProps({
  max: {
    type: Number,
    default: 999,
  },
  list: {
    type: Array as PropType<CustomerType.ReportHouseList[]>,
    default: () => [],
  },
})

const emits = defineEmits(['delete', 'change', 'query'])
</script>

<template>
  <div class="report-building-card">
    <div v-for="item in list" :key="item.id" class="card-item">
      <el-image
        style="width: 140px; height: 105px"
        :src="item.url"
        fit="contain"
      />
      <div class="title">{{ item.title || '-' }}</div>
      <div class="des">居室: {{ item.room || '-' }}室</div>
      <div class="des">建面: {{ item.areaMin }}-{{ item.areaMax }}㎡</div>
      <div class="num">{{ item.priceMin }}-{{ item.priceMax }}元/㎡</div>
      <div class="rule">
        <el-button type="primary" link @click="emits('query', item)"
          >查看规则</el-button
        >
      </div>
      <IconifyIconOffline
        v-if="list.length < max"
        class="close-icon"
        icon="close-circle-line"
        @click="emits('delete', item)"
      />
    </div>
    <div v-if="list.length < max" class="add-new" @click="emits('change')">
      <div class="add-new-center">
        <IconifyIconOffline class="plus-icon" icon="plus" />
        <div class="word-des">选择楼盘</div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.report-building-card {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  .card-item {
    position: relative;
    padding: 16px;
    background: #f0f1f2;
    width: 170px;
    .title {
      font-size: 14px;
      font-weight: 600;
      color: #252525;
    }
    .des {
      color: #b6babf;
      line-height: 22px;
      .des-info {
        padding-right: 10px;
      }
    }
    .num {
      color: #fc3d4b;
      font-weight: bold;
      font-size: 15px;
      line-height: 28px;
    }
    .rule {
      line-height: 24px;
    }
    .close-icon {
      position: absolute;
      top: -12px;
      right: -10px;
      font-size: 1.5rem;
      &:hover {
        cursor: pointer;
      }
    }
  }
  .add-new {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 16px;
    background: #f0f1f2;
    width: 165px;
    min-height: 276px;
    &:hover {
      cursor: pointer;
    }
    .add-new-center {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 10px;
      color: #b6babf;
      .plus-icon {
        font-size: 2rem;
      }
      .word-des {
        font-size: 1rem;
      }
    }
  }
}
</style>
