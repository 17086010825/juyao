<!--
 * @Author: bowen
 * @Date: 2022-09-26 15:59:51
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-17 16:32:21
 * @Description: 表格组件
-->
<script setup lang="ts">
import DotStatus from '@/components/DotStatus/index.vue'
import { PERM } from '@/directives/permission/Perm'

defineProps({
  data: {
    type: Object,
    required: true,
  },
  maxHeight: {
    type: Number,
    required: true,
  },
  columnList: {
    type: Array as PropType<TableColumnsType[]>,
    required: true,
  },
  enumMap: { type: Object as PropType<any> },
})
const emits = defineEmits([
  'handleDelete',
  'handleDetail',
  'handleSetChannel',
  'handleSetHiddenNumber',
  // 置顶相关
  'handleTop',
  'handleCancelTop',
  // 上架相关
  'handleShow',
  'handleHide',
  // 申请报备
  'handleApplicationFiling',
])
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column
      v-for="item in columnList.filter((v) => v.flagShow === 1)"
      :key="item.fieldName"
      :prop="item.fieldName"
      :label="item.fieldValue"
      :min-width="item.width || 100"
    >
      <template #default="{ row }">
        <template v-if="item.fieldName === 'villageName'">
          <template v-if="row.butPcPerm?.includes(PERM.see_info)">
            <el-button link :type="row.flagOperation !== 0 ? 'danger' : 'primary'" @click="emits('handleDetail', row)">
              <span class="house-title">{{ row[item.fieldName] }}</span>
            </el-button>
          </template>
          <template v-else>{{ row.villageName }}</template>
        </template>
        <template v-else-if="item.fieldName === 'regionName'">
          {{ `${row.regionName} - ${row.areaName}` }}
        </template>
        <template v-else-if="item.fieldName === 'totalPriceMin'">
          {{ `${row.totalPriceMin} - ${row.totalPriceMax}` }}
        </template>
        <template v-else-if="item.fieldName === 'areaMin'">
          {{ `${row.areaMin} - ${row.areaMax}` }}
        </template>
        <template v-else-if="item.fieldName === 'priceMin'">
          {{ `${row.priceMin} - ${row.priceMax}` }}
        </template>
        <template v-else-if="item.fieldName === 'isPadCommission'">
          <DotStatus :status="row.isPadCommission">{{ row.isPadCommission === 0 ? '否' : '是' }}</DotStatus>
        </template>
        <template v-else-if="item.fieldName === 'saleStatus'">
          {{ enumMap['HouseNewSaleStatusEnum']?.find((i) => i.code === row.saleStatus)?.label }}
        </template>
        <template v-else-if="item.fieldName === 'flagExist'">
          {{ enumMap['HouseNewExistingTypeEnum']?.find((i) => i.code === row.flagExist)?.label }}
        </template>
        <template v-else-if="item.fieldName === 'advancePayment'">
          {{ row.advancePayment === 0 ? '否' : '是' }}
        </template>
        <template v-else-if="item.fieldName === 'shelfStatus'">
          {{ row.shelfStatus === 0 ? '下架' : '上架' }}
        </template>
        <template v-else>{{ row[item.fieldName] || '-' }}</template>
      </template>
    </el-table-column>

    <el-table-column label="操作" min-width="140" fixed="right">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link v-auth="[row.butPcPerm, PERM.top]" type="primary" @click="emits('handleTop', row)">置顶</el-link>
          <el-link v-auth="[row.butPcPerm, PERM.cancelTop]" type="primary" @click="emits('handleCancelTop', row)"
            >取消置顶</el-link
          >
          <el-link v-auth="[row.butPcPerm, PERM.task]" type="primary" @click="emits('handleApplicationFiling', row)"
            >申请报备</el-link
          >
          <el-link v-auth="[row.butPcPerm, PERM.setChannel]" type="primary" @click="emits('handleSetChannel', row)"
            >设置渠道</el-link
          >
          <el-link
            v-auth="[row.butPcPerm, PERM.setHiddenNumber]"
            type="primary"
            @click="emits('handleSetHiddenNumber', row)"
            >设置隐号报备</el-link
          >
          <el-link v-auth="[row.butPcPerm, PERM.putShelf]" type="primary" @click="emits('handleShow', row)"
            >上架</el-link
          >
          <el-link v-auth="[row.butPcPerm, PERM.downShelf]" type="primary" @click="emits('handleHide', row)"
            >下架</el-link
          >
          <el-link v-auth="[row.butPcPerm, PERM.delete]" type="primary" @click="emits('handleDelete', row)"
            >删除</el-link
          >
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped></style>
