<!--
 * @Author: bowen
 * @Date: 2022-10-17 08:49:38
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-01 09:17:14
 * @Description: 详情
-->
<script setup lang="ts">
import { useRoute } from 'vue-router'

import HeaderVue from './components/Header/Header.vue'

import TitleBar from '@/components/TitleBar/index.vue'

import { useBuildRequestDetailStore } from './store/useBuildRequestDetailStore'

import useEnum from '@/hook/useEnum'

const route = useRoute()
const buildRequestDetailStore = useBuildRequestDetailStore()

const { enumMap, initEnum } = useEnum()

/**
 * @description:格式化 枚举列表 返回label
 * @param {*} enumName
 * @param {*} key
 * @return {*}
 */
const formatEnum2string = (enumName: string, key: string) => {
  const list = enumMap.value[enumName]
  const dataList = (key || '').split(',')
  const arr = []
  if (list?.length && dataList?.length) {
    list.forEach((item) => {
      dataList.forEach((element) => {
        if (String(item.code) === String(element)) {
          arr.push(item.label)
        }
      })
    })
  }
  return arr.toString()
}

const renovation = computed(() => {
  return formatEnum2string('HouseNewRenovationEnum', buildRequestDetailStore.data.renovation)
})

const purpose = computed(() => {
  return formatEnum2string('HousePurposeEnum', buildRequestDetailStore.data.purpose)
})

const houseType = computed(() => {
  return formatEnum2string('HouseTypeEnum', buildRequestDetailStore.data.houseType)
})

initEnum()

onMounted(() => {
  buildRequestDetailStore.id = route.query.id as string
  buildRequestDetailStore.getData()
})
</script>

<template>
  <div>
    <HeaderVue :data="buildRequestDetailStore.data" />
    <TitleBar class="baseInfoBar">
      <template #title>基本信息</template>
    </TitleBar>
    <el-descriptions>
      <el-descriptions-item label="户室：">{{ buildRequestDetailStore.data.room }}</el-descriptions-item>
      <el-descriptions-item label="总价区间："
        >{{ buildRequestDetailStore.data.totalPriceMin }}-{{
          buildRequestDetailStore.data.totalPriceMax
        }}万</el-descriptions-item
      >
      <el-descriptions-item label="建筑面积："
        >{{ buildRequestDetailStore.data.areaMin }}-{{ buildRequestDetailStore.data.areaMax }}m²</el-descriptions-item
      >
      <el-descriptions-item label="装修：">
        {{ renovation }}
      </el-descriptions-item>
      <el-descriptions-item label="用途：">
        {{ purpose }}
      </el-descriptions-item>
      <el-descriptions-item label="类型：">{{ houseType }}</el-descriptions-item>
    </el-descriptions>
  </div>
</template>

<style lang="scss" scoped>
.baseInfoBar {
  margin: 0 -24px 20px;
}
:deep(.el-descriptions) {
  background: var(--el-bg-color);
  margin: 0 -24px;
  padding: 24px;
  margin-top: -20px;
}
</style>
