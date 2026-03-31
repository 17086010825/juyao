<!--
 * @Author: bowen
 * @Date: 2022-07-28 13:05:55
 * @LastEditors: bowen
 * @LastEditTime: 2022-12-12 08:51:47
 * @Description: 户室筛选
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
  active: [],
})

const handleClick = (code) => {
  if (!state.active.includes(code)) {
    state.active.push(code)
  }
}

const handleClose = () => {
  state.active = []
  emits('close')
}

const handleSubmit = () => {
  mapStore.params.roomCodes = state.active
  mapStore.search()
  emits('close')
}
</script>
<template>
  <div class="filter">
    <div class="interval-header">
      <div
        v-for="item in enums['HouseNewHouseTypeEnum']"
        :key="item.code"
        class="header-item"
        :class="state.active.includes(item.code) ? 'active' : ''"
        @click="handleClick(item.code)"
      >
        {{ item.label }}
      </div>
    </div>
    <div class="interval-footer">
      <el-button type="primary" @click="handleClose">取消</el-button>
      <el-button type="default" @click="handleSubmit">确定</el-button>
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
  .interval-footer {
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }
}
</style>
