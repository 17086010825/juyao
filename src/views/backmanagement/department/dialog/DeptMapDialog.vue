<!--
 * @Description: 选择部门所在经纬度
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-09 14:17:32
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-09 16:04:07
-->
<script setup lang="ts">
import BaiduPositionMap from '@/components/BaiduMap/BaiduPositionMap.vue'
import { useDepartmentStore } from '@/views/backmanagement/department/store/departmentStore'
import { isLoading as loading } from '@/utils/http'

type PointType = {
  lng: number
  lat: number
}
const emits = defineEmits(['change'])
const { closeMapDialog } = useDepartmentStore()

const props = defineProps({
  id: {
    type: String,
    default: null,
  },
  lng: {
    type: Number,
    default: null,
  },
  lat: {
    type: Number,
    default: null,
  },
})

const submitForm = () => {
  closeMapDialog()
  emits('change', { lng, lat })
}

const handleMarkerChange = (point: PointType) => {
  lng.value = point.lng
  lat.value = point.lat
}
const lng = ref(null)
const lat = ref(null)

onMounted(() => {
  lng.value = props.lng
  lat.value = props.lat
})
</script>

<template>
  <el-dialog
    :model-value="true"
    draggable
    width="960px"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    title="部门位置"
    :before-close="closeMapDialog"
  >
    <div class="dept-map-wrap">
      <BaiduPositionMap :lng="lng" :lat="lat" @change="handleMarkerChange" />
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="closeMapDialog">取消</el-button>
        <el-button :loading="loading" type="primary" @click="submitForm">确定</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.dept-map-wrap {
  height: 600px;
}
</style>
