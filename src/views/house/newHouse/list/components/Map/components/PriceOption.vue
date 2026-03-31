<!--
 * @Author: bowen
 * @Date: 2022-07-28 13:05:55
 * @LastEditors: bowen
 * @LastEditTime: 2022-12-12 09:13:08
 * @Description: 价格筛选项
-->
<script setup lang="ts">
import { useMapStore } from '@/views/house/newHouse/list/store/useMapStore'
const mapStore = useMapStore()

defineProps({
  enums: {
    type: Object as PropType<any>,
    default() {
      return {}
    },
  },
})

const emits = defineEmits(['close'])

const state = reactive({
  active: null,
  min: null,
  max: null,
})

const handleClickInterval = (code) => {
  state.active = code
  if (state.min || state.max) {
    state.min = null
    state.max = null
  }
}

const handleCancel = () => {
  state.active = null
  emits('close')
}

const handleConfirm = () => {
  if (state.active) {
    mapStore.params.totalPriceType = state.active
    mapStore.params.totalPriceSectionVO = {
      min: null,
      max: null,
    }
  } else {
    mapStore.params.totalPriceType = null
    mapStore.params.totalPriceSectionVO = {
      min: state.min,
      max: state.max,
    }
  }
  mapStore.search()
  emits('close')
}

watchEffect(() => {
  if (state.min || state.max) {
    state.active = null
  }
})
</script>
<template>
  <div class="filter">
    <div class="interval-header">
      <div
        v-for="item in enums['HouseNewTotalPriceScreenEnum']"
        :key="item.code"
        class="header-item"
        :class="state.active === item.code ? 'active' : ''"
        @click="handleClickInterval(item.code)"
      >
        {{ item.label }}
      </div>
    </div>
    <div class="interval-content">
      <div class="left">
        <el-input v-model="state.min" v-number class="input-item" placeholder="请输入最低值" />
        <div class="line">-</div>
        <el-input v-model="state.max" v-number class="input-item" placeholder="请输入最高值" />
      </div>
      <div class="unit">万元</div>
    </div>
    <div class="interval-footer">
      <el-button type="primary" @click="handleCancel">取消</el-button>
      <el-button type="default" @click="handleConfirm">确定</el-button>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.filter {
  position: absolute;
  top: 70px;
  background: #fff;
  width: 360px;
  padding: 10px;
  box-shadow: 0 0 8px 0 rgb(0 0 0 / 8%);
  .interval-header {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    grid-gap: 10px;
    padding-bottom: 20px;
    .header-item {
      height: 30px;
      background: #eaebf0;
      color: #646a73;
      display: flex;
      align-items: center;
      justify-content: center;
      &:hover {
        cursor: pointer;
        color: #3370ff;
        background: #dee8ff;
      }
      &.active {
        color: #3370ff;
        background: #dee8ff;
      }
    }
  }
  .interval-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 20px;
    border-bottom: 1px solid #dfe1e6;
    margin-bottom: 10px;
    .line {
      width: 50px;
      text-align: center;
    }
    .left {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .unit {
      min-width: 30px;
      margin-left: 10px;
      color: #000;
      font-size: 14px;
    }
  }
  .interval-footer {
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }
}
</style>
