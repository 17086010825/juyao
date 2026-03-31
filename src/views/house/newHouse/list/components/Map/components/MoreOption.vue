<!--
 * @Author: bowen
 * @Date: 2022-07-28 13:05:55
 * @LastEditors: bowen
 * @LastEditTime: 2022-12-12 16:34:47
 * @Description: 更多筛选项
-->
<script setup lang="ts">
import type { PropType } from 'vue'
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

const defaultParams = () => ({
  saleStatus: [],
  renovation: null,
  purposeList: [],
  openDateType: [],
})

const state = reactive(defaultParams())

const onReset = () => {
  Object.assign(state, defaultParams())
  for (const key in state) {
    if (Object.prototype.hasOwnProperty.call(state, key)) {
      const value = state[key]
      mapStore.params[key] = value
    }
  }
  mapStore.search()
}
const onCancel = () => {
  emits('close')
}
const onConfirm = () => {
  for (const key in state) {
    if (Object.prototype.hasOwnProperty.call(state, key)) {
      const value = state[key]
      console.log(value)
      if (value && value.length) {
        mapStore.params[key] = value
      }
    }
  }
  mapStore.search()
  emits('close')
}
const handleClick = (name, code) => {
  if (name === 'renovation') {
    state.renovation = code
    return
  }

  if (!state[name].includes(code)) {
    state[name].push(code)
  }
}
</script>
<template>
  <div class="filter">
    <div>销售状态</div>
    <div class="interval-header">
      <div
        v-for="item in enums['HouseNewSaleStatusEnum']"
        :key="item.code"
        class="header-item"
        :class="state.saleStatus.includes(item.code) ? 'active' : ''"
        @click="handleClick('saleStatus', item.code)"
      >
        {{ item.label }}
      </div>
    </div>
    <div>装修情况</div>
    <div class="interval-header">
      <div
        v-for="item in enums['HouseNewRenovationEnum']"
        :key="item.code"
        class="header-item"
        :class="state.renovation === item.code ? 'active' : ''"
        @click="handleClick('renovation', item.code)"
      >
        {{ item.label }}
      </div>
    </div>
    <div>开盘时间</div>
    <div class="interval-header">
      <div
        v-for="item in enums['HouseNewOpenDateEnum']"
        :key="item.code"
        class="header-item"
        :class="state.openDateType.includes(item.code) ? 'active' : ''"
        @click="handleClick('openDateType', item.code)"
      >
        {{ item.label }}
      </div>
    </div>
    <div>选择类型</div>
    <div class="interval-header">
      <div
        v-for="item in enums['HousePurposeEnum']"
        :key="item.code"
        class="header-item"
        :class="state.purposeList.includes(item.code) ? 'active' : ''"
        @click="handleClick('purposeList', item.code)"
      >
        {{ item.label }}
      </div>
    </div>
    <div class="btn-box">
      <el-button @click="onReset">重 置</el-button>
      <el-button @click="onCancel">取 消</el-button>
      <el-button type="primary" @click="onConfirm">确 定</el-button>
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
  left: 50%;
  transform: translateX(-50%);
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
}

.btn-box {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: end;
  -ms-flex-pack: end;
  justify-content: flex-end;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  height: 48px;
  border-top: 1px solid #dfe1e6;
  padding-top: 12px;

  .el-btn {
    min-width: 52px;
    padding: 4px 12px;
    margin-left: 12px;
  }
}
</style>
