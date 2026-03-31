<!--
 * @Description: 新增主材退料单-选择供应商
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-24 10:25:03
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-01-24 17:57:29
-->
<template>
  <el-dialog v-model="visible" title="选择供应商" :before-close="onCancel" width="500px">
    <div v-loading="loading" class="suppliers-list">
      <div
        v-for="item in suppliersList"
        :key="item.supplierId"
        class="item"
        :class="activeRow.supplierId === item.supplierId ? 'active' : ''"
        @click="handleClick(item)"
      >
        {{ item.supplierName }}
      </div>
    </div>
    <template #footer>
      <div class="plr32">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import * as api from '@/api/renovation'
import { isLoading as loading } from '@/utils/http'

const props = defineProps({
  type: {
    type: String,
    default: '',
  },
  dealType: {
    type: Number,
    required: true,
  },
  dealCode: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['determine', 'cancel'])

const data = reactive({
  visible: true,
  activeRow: {},
  suppliersList: [],
})

const { visible, activeRow, suppliersList } = toRefs(data)

function onCreated() {
  getList()
}
onCreated()

async function getList() {
  const params = { dealType: props.dealType, dealCode: props.dealCode }
  const res = await api.mainRefundSuppliers(params)

  if (res.code === 200) {
    data.suppliersList = res.data || []
  }
}

function handleClick(row) {
  data.activeRow = row
}

function onSubmit() {
  emit('determine', data.activeRow)
}

function onCancel() {
  data.visible = false
  emit('cancel')
}
</script>
<style lang="scss" scoped>
.suppliers-list {
  background: #f6f9ff;
  border: 1px solid #e4e7ec;
  border-bottom: none;
  .item {
    height: 42px;
    line-height: 42px;
    border-bottom: 1px solid #e4e7ec;
    padding: 0 10px;
    &:hover {
      background: #d7deef;
    }
  }
  .active {
    background: #d7deef;
  }
}
</style>
