<!--
 * @Author: bowen
 * @Date: 2022-10-14 15:43:45
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-18 09:13:23
 * @Description: file content
-->
<script setup lang="ts">
const props = defineProps({
  opt: {
    type: Boolean,
    default: true,
  },
  data: {
    type: Array as PropType<any>,
    default() {
      return []
    },
  },
  total: {
    type: Number,
  },
  selected: {
    type: Array as PropType<any>,
    default() {
      return []
    },
  },
  hideEditBtn: Boolean,
})

const emits = defineEmits(['handleDelete', 'handleSelectionRows'])

const tableRef = ref(null)

const handleSelectionChange = (val) => {
  emits('handleSelectionRows', val)
}

// 赋值选中项
watchEffect(() => {
  if (props.data.length && props.selected.length) {
    props.selected.forEach((item) => {
      props.data.forEach((element: any) => {
        if (element.id === item.id) {
          tableRef.value.toggleRowSelection(element, true)
        }
      })
    })
  }
})
</script>

<template>
  <el-table ref="tableRef" :data="data" @selection-change="handleSelectionChange">
    <el-table-column v-if="!opt" type="selection" width="55" />
    <el-table-column prop="villageName" label="楼盘名称" />
    <el-table-column prop="areaName" label="所在片区" />
    <el-table-column prop="priceMin" label="价格区间">
      <template #default="{ row }">{{ row.priceMin }}-{{ row.priceMax }} </template>
    </el-table-column>
    <el-table-column prop="totalPriceMin" label="总价区间">
      <template #default="{ row }">{{ row.totalPriceMin }}-{{ row.totalPriceMax }} </template>
    </el-table-column>
    <el-table-column label="面积区间" prop="areaMin">
      <template #default="{ row }">{{ row.areaMin }}-{{ row.areaMax }} </template>
    </el-table-column>
    <el-table-column label="户型" prop="room" />
    <el-table-column label="销售状态" prop="saleStatus" />
    <el-table-column v-if="!hideEditBtn && opt" label="操作">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link type="primary" @click="emits('handleDelete', row)">删除</el-link>
        </div>
      </template>
    </el-table-column>
  </el-table>
  <div v-if="total" class="pagination">
    <el-pagination layout="prev, pager, next" :page-count="total" />
  </div>
</template>

<style lang="scss" scoped>
.pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 24px;
}
</style>
