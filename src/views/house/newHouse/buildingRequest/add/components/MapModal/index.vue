<!--
 * @Author: bowen
 * @Date: 2022-11-11 09:00:42
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-01 08:43:28
 * @Description: 地图搜索地址
-->
<script setup lang="ts">
import BaiduMapVue from '@/components/BaiduMap/BaiduMap.vue'

const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  title: {
    type: String,
    required: true,
    default() {
      return ''
    },
  },
  searchText: {
    type: String,
    default() {
      return ''
    },
  },
})

const emits = defineEmits(['close', 'after-modal-submit', 'submit'])

const BMapGL = (window as any).BMap

// 按钮提交loading
const submitLoading = ref(false)

// modal form ref
const mapRef = ref(null)
const autocompleteRef = ref(null)

const search = ref()

const currentAddress = ref()

const BMAP_STATUS_SUCCESS = 0

const submit = () => {
  emits('submit', currentAddress.value)
}

const querySearchAsync = (queryString: string, cb: (arg: any) => void) => {
  const map = mapRef.value.getBMap()
  const options = {
    onSearchComplete(results) {
      // 判断状态是否正确
      if (local.getStatus() == BMAP_STATUS_SUCCESS) {
        cb(results.Ir)
      }
    },
  }
  const local = new BMapGL.LocalSearch(map, options)
  local.search(queryString)
}

const handleSelect = (item) => {
  const map = mapRef.value.getBMap()
  const point = new BMapGL.Point(item.point.lng, item.point.lat)
  const marker = new BMapGL.Marker(point, {
    enableDragging: true,
  })
  map.setCenter(point)
  map.addOverlay(marker)
  currentAddress.value = item
}

watch(
  () => props.searchText,
  (text) => {
    search.value = text
  }
)
</script>

<template>
  <el-dialog :model-value="visible" :title="title" destroy-on-close @close="emits('close')">
    <el-autocomplete
      ref="autocompleteRef"
      v-model="search"
      :fetch-suggestions="querySearchAsync"
      placeholder="搜索"
      value-key="title"
      @select="handleSelect"
    />
    <div style="height: 400px; margin-top: 24px">
      <BaiduMapVue ref="mapRef" />
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
