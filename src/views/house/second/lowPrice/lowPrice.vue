<!--
 * @Description: 降价房通知
 * @Date: 2023-01-28 13:34:00
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-08 18:09:15
 * @FilePath: \juyao-platform\src\views\house\second\lowPrice\lowPrice.vue
-->
<script lang="ts" setup>
import { useLowPriceStore } from '@/views/house/second/lowPrice/store/useLowPriceStore'

const { lowState, getList, sizeChange, handleCurrentChange } = useLowPriceStore()
const emit = defineEmits(['onCancel'])

const onCancel = () => {
  emit('onCancel')
}

getList()
</script>
<template>
  <el-dialog v-model="lowState.visible" title="降价房通知" width="1200px" :before-close="onCancel">
    <el-radio-group v-model="lowState.listQuery.status">
      <el-radio :label="1">今日降价</el-radio>
      <el-radio :label="2">近15日降价</el-radio>
    </el-radio-group>
    <TableBox
      :loading="lowState.loading"
      :show-setting="false"
      :total="lowState.total"
      :current="lowState.listQuery.current"
      @currentChange="handleCurrentChange"
      @sizeChange="sizeChange"
    >
      <template #default="{ maxHeight }">
        <el-table :style="{ height: maxHeight + 'px' }" border :data="lowState.tableData">
          <el-table-column prop="coverUrl" min-width="180" show-overflow-tooltip="" label="房源图">
            <template #default="{ row }">
              <ImageViewer :img-list="[{ url: row.coverUrl }]" width="158" height="160" />
            </template>
          </el-table-column>
          <el-table-column prop="areaName" min-width="180" show-overflow-tooltip="" label="小区名称" />
          <el-table-column prop="price" min-width="180" show-overflow-tooltip="" label="降价/万" />
          <el-table-column prop="buildArea" min-width="180" show-overflow-tooltip="" label="面积/㎡" />
          <el-table-column prop="room" min-width="180" show-overflow-tooltip="" label="户室" />
          <el-table-column prop="fitUp" min-width="180" show-overflow-tooltip="" label="装修" />
          <el-table-column prop="houseAddress" min-width="180" show-overflow-tooltip="" label="楼层" />
        </el-table>
      </template>
    </TableBox>
  </el-dialog>
</template>
<style lang="scss" scoped>
:deep(.el-table__cell) {
  position: static !important;
}
</style>
