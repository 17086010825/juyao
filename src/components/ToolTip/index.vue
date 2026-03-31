<!--
 * @Description 超出范围显示省略号
 * @verson: 1.0
 * @Author: 吴东宇
 * @Date: 2022-10-10 07:53:10
 * @LastEditors: 吴东宇
  * @Date: 2022-10-10 07:53:10
-->

<template>
  <div>
    <el-tooltip placement="bottom">
      <template #content>
        <div :style="{ width: (popWidth || 100) + 'px' }">
          {{ content }}
        </div>
      </template>
      <div class="tooltip-wrap" :style="{ width: (width || 100) + 'px', webkitLineClamp: showLine || 1 }">
        {{ content }}
      </div>
    </el-tooltip>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps<{
  //文本内容
  content: string
  //展示的行数
  showLine?: number
  //最大宽度
  width?: number
  //弹窗最大宽度
  popWidth?: number
}>()
</script>

<style lang="scss" scoped>
.tooltip-wrap {
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-box-orient: vertical;
}
</style>
