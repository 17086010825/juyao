<!--
 * @Author: bowen
 * @Date: 2022-11-17 14:03:09
 * @LastEditors: bowen
 * @LastEditTime: 2022-12-12 09:36:10
 * @Description: 控制栏
-->
<script setup lang="ts">
import RegionOption from './RegionOption.vue'
import PriceOption from './PriceOption.vue'
import AreaOption from './AreaOption.vue'
import LayoutOption from './LayoutOption.vue'
import MoreOption from './MoreOption.vue'
import useEnum from '@/hook/useEnum'
const { enumMap, initEnum } = useEnum()

const menuList = reactive([
  {
    id: 0,
    label: '区域',
    value: '',
  },
  {
    id: 1,
    label: '价格',
    value: '',
  },
  {
    id: 2,
    label: '户型',
    value: '',
  },
  {
    id: 3,
    label: '面积',
    value: '',
  },
  {
    id: 4,
    label: '更多',
    value: '',
  },
])
const active = ref(null)

const handleChange = (id) => {
  if (active.value === id) {
    active.value = null
    return
  }
  active.value = id
}

const handleClose = () => {
  active.value = null
}

initEnum()
</script>

<template>
  <div class="control jy-justify-evenly jy-align-center">
    <div
      v-for="item in menuList"
      :key="item.id"
      class="text-box"
      :class="active === item.id ? 'active' : ''"
      @click="handleChange(item.id)"
    >
      {{ item.label }}
      <i class="el-icon-caret-bottom" />
    </div>
    <RegionOption v-show="active === 0" :enums="enumMap" @close="handleClose" />
    <PriceOption v-show="active === 1" :enums="enumMap" @close="handleClose" />
    <LayoutOption v-show="active === 2" :enums="enumMap" @close="handleClose" />
    <AreaOption v-show="active === 3" @close="handleClose" />
    <MoreOption v-show="active === 4" :enums="enumMap" @close="handleClose" />
  </div>
</template>

<style lang="scss" scoped>
.control {
  position: relative;
  width: 100%;
  height: 60px;
  background-color: #fff;
  box-shadow: 0 0 8px 0 rgb(0 0 0 / 8%);
  border-radius: 4px;
  z-index: 30;

  .text-box {
    position: relative;
    font-size: 14px;
    height: 32px;
    line-height: 32px;
    border-radius: 2px;
    background: #ffffff;
    color: #000;
    margin-bottom: 0;
    cursor: pointer;
    user-select: none;
  }

  .active {
    color: #009688;
    font-weight: bold;
  }
}
</style>
