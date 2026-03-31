<!--
 * @Description:
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-05-31 13:47:39
 * @LastEditors: zengxianghui
 * @LastEditTime: 2021-10-11 11:14:09
-->
<template>
  <el-select v-model="supplierId" filterable clearable placeholder="请选择" :disabled="disabled">
    <el-option v-if="isAll" value="" label="全部" />
    <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value" />
  </el-select>
</template>

<script setup lang="ts">
import * as api from '@/api/inAndOutManagement'

const props = defineProps({
  value: {
    type: [Number, String],
    default: '',
  },
  isAll: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['change'])

const data = reactive({
  supplierId: '' as any,
  options: [],
})

const { supplierId, options } = toRefs(data)

watch(
  () => props.value,
  (val) => {
    data.supplierId = val
    onChange(val)
  },
  {
    immediate: true,
  }
)

watch(
  () => data.supplierId,
  (val) => {
    onChange(val)
  }
)

onBeforeMount(() => {
  getSupplierList()
})

async function getSupplierList() {
  const response = await api.querySupplierDict()
  const options = (response.data || []).map((item) => ({
    value: item.id,
    label: item.supplierName,
  }))
  data.options = options
}

function onChange(val) {
  emit('change', val)
}
</script>
