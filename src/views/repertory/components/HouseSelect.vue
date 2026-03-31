<!--
 * @Description: 
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2023-03-01 16:07:57
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-12 10:19:31
-->
<template>
  <el-select v-model="houseId" filterable clearable placeholder="请选择">
    <el-option v-if="isAll" value="" label="全部" />
    <el-option
      v-for="item in options"
      :key="item.value"
      :label="item.label"
      :value="item.value"
    />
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
})

const emit = defineEmits(['change'])

const data = reactive<any>({
  houseId: '',
  options: [],
})
const { houseId, options } = toRefs(data)

watch(
  () => props.value,
  (val) => {
    data.houseId = val
    onChange(val)
  },
  {
    immediate: true,
  },
)

watch(
  () => data.houseId,
  (val) => {
    onChange(val)
  },
)

onBeforeMount(() => {
  getHouseList()
})

async function getHouseList() {
  const response = await api.requesStoreHouseType()
  if (response.code === 200) {
    const options = (response.data || []).map((item) => ({
      value: item.id,
      label: item.houseName,
    }))
    data.options = options
  }
}

function onChange(val) {
  emit('change', val)
}
</script>
