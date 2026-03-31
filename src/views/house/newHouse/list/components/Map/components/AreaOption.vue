<!--
 * @Author: bowen
 * @Date: 2022-07-28 13:05:55
 * @LastEditors: bowen
 * @LastEditTime: 2022-12-12 09:11:39
 * @Description: 面积筛选
-->
<script setup lang="ts">
import { useMapStore } from '@/views/house/newHouse/list/store/useMapStore'
const mapStore = useMapStore()
const emits = defineEmits(['change', 'close'])
const arr = reactive({
  min: [0, 50, 60, 70, 80, 100, 120, 140] as unknown as number[],
  max: [70, 90, 110, 130, 150, 170, 190, ''] as unknown as number[],
  unit: 'm²',
})
const state = reactive({
  visible: false,
  min: null as unknown as number,
  max: null as unknown as number,
})
const active = reactive({
  min: null as unknown as number,
  max: null as unknown as number,
})
const input = reactive({
  min: null as unknown as number,
  max: null as unknown as number,
})
// 初始值点击
const itemClick = (key: any, value: number, index: number) => {
  if (key === 'min') {
    state.min = value
    active.min = index
  } else {
    state.max = value
    active.max = index
  }
}
const onReset = () => {
  input.min = null as unknown as number
  input.max = null as unknown as number
  state.min = null as unknown as number
  state.max = null as unknown as number
  active.min = null as unknown as number
  active.max = null as unknown as number
  mapStore.params.areaSectionVO = input
  mapStore.search()
}
const onCancel = () => {
  emits('close')
}
const onConfirm = () => {
  input.min = state.min
  input.max = state.max

  mapStore.params.areaSectionVO = input
  mapStore.search()
  emits('close')
}

// 手动变更input.min
const minChange = (val: string) => {
  // 如果输入的数字 不是初始值数组中的数字 清除active
  const index = arr.min.indexOf(Number(val))
  if (index === -1) {
    active.min = null as unknown as number
  } else {
    active.min = index
  }
}
// 手动变更input.max
const maxChange = (val: string) => {
  // 如果输入的数字 不是初始值数组中的数字 清除active
  const index = arr.max.indexOf(Number(val))
  if (index === -1) {
    active.max = null as unknown as number
  } else {
    active.max = index
  }
}
</script>
<template>
  <div class="filter">
    <div class="jy-flex-row jy-justify-between">
      <el-input v-model="state.min" class="input-item" size="small" placeholder="不限" @change="minChange" />
      <div class="line">-</div>
      <el-input v-model="state.max" class="input-item" size="small" placeholder="不限" @change="maxChange" />
    </div>
    <div class="content-box jy-flex-row jy-justify-between">
      <div class="item-box">
        <div
          v-for="(item, index) in arr.min"
          :key="`left${index}`"
          class="item"
          :class="index === active.min ? 'active' : ''"
          @click="itemClick('min', item, index)"
        >
          {{ item ? item + arr.unit : 0 }}
        </div>
      </div>
      <div class="item-box">
        <div
          v-for="(item, index) in arr.max"
          :key="`right${index}`"
          class="item"
          :class="index === active.max ? 'active' : ''"
          @click="itemClick('max', item, index)"
        >
          {{ item ? item + arr.unit : '不限' }}
        </div>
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
}

.input-item {
  width: 80px;
}

.content-box {
  margin-top: 6px;
}

.item-box {
  flex: 1;

  .item {
    padding-left: 16px;
    height: 36px;
    line-height: 36px;
    font-size: 14px;
    color: #646a73;
    cursor: pointer;
    margin-bottom: 1px;

    &:hover {
      color: #1f2329;
      background: #e1eaff;
    }
  }

  .active {
    color: #1f2329;
    background: #e1eaff;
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
