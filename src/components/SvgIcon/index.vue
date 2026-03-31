<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-12-25 09:38:12
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-10 13:39:02
 * @FilePath: \juyao-platform\src\components\SvgIcon\BillsConfig.vue
 * @Description: svg图标
-->
<script lang="ts" setup>
import { computed } from 'vue'
const props = defineProps({
  prefix: {
    type: String,
    default: 'icon',
  },
  name: {
    type: String,
    required: true,
  },
  color: {
    type: String,
    default: '#fff',
  },
  size: {
    type: String,
    default: '1em',
  },
})

const symbolId = computed(() => `#${props.prefix}-${props.name}`)
</script>
<template>
  <svg aria-hidden="true" class="svg-icon" :width="props.size" :height="props.size" :style="{ color: color }">
    <use :xlink:href="symbolId" :fill="props.color" />
  </svg>
</template>
<style lang="scss" scoped>
.svg-icon {
  width: 100%;
  height: 100%;
  vertical-align: -0.22em;
  fill: currentColor;
  overflow: hidden;
}
</style>
