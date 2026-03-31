<!--
 * @Description: 地图找小区
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-08 20:33:14
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-17 15:58:38
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { isLoading as loading } from '@/utils/http'
import BaiduMapVue from '@/components/BaiduMap/BaiduMap.vue'
type PointType = {
  lng: number
  lat: number
  address: string
}

const emits = defineEmits(['close', 'submit'])
const villageState = reactive({
  // 经度
  lng: null,
  // 纬度
  lat: null,
  // 地址
  address: null,
})

const handleMarkerChange = (point: PointType) => {
  villageState.lng = point.lng
  villageState.lat = point.lat
  villageState.address = point.address
}

const closeFindVillageMapDialog = () => {
  emits('close')
}

const submitForm = () => {
  if (!villageState.lng || !villageState.lat) {
    return ElMessage.error('请选择小区地址!')
  }
  emits('submit', villageState)
}
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="960px"
      title="地图找小区"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="closeFindVillageMapDialog"
    >
      <div class="dept-map-wrap">
        <BaiduPositionMap
          :lng="villageState.lng"
          :lat="villageState.lat"
          :address="villageState.address"
          @change="handleMarkerChange"
        />
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeFindVillageMapDialog">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm">保存</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.dept-map-wrap {
  height: 600px;
}
</style>
