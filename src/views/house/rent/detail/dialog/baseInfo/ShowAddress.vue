<!--
 * @Description: 小区坐标
 * @Date: 2023-01-11 10:42:46
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-28 19:57:34
 * @FilePath: \juyao-platform\src\views\house\second\detail\dialog\baseInfo\ShowAddress.vue
-->
<script lang="ts" setup>
import ShowAddressMap from '@/components/BaiduMap/ShowAddressMap.vue'
defineProps({
  lat: String,
  lng: String,
})
const emit = defineEmits(['onCancel'])
const state = reactive({
  visible: true,
})
const onCancel = () => {
  emit('onCancel')
}
</script>
<template>
  <el-dialog v-model="state.visible" title="修改信息" width="600px" :before-close="onCancel">
    <ShowAddressMap :lat="lat" :lng="lng" />
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="onCancel">关闭</el-button>
      </span>
    </template>
  </el-dialog>
</template>
