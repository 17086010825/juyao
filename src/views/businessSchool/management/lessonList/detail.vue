<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-07 14:05:11
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-08 11:26:38
 * @FilePath: \juyao-platform\src\views\businessSchool\management\lessonList\detail.vue
 * @Description: 课程详情
-->
<script lang="ts" setup>
import Editor from '@/components/Editor/Editor.vue'
import ClassTop from './components/classTop.vue'
import { manDetailStore } from './store/detail'
const { manDetailState, handleClick, getMsg, convertChinese, getList } = manDetailStore()
getList()
</script>
<template>
  <div class="class-details">
    <ClassTop v-if="manDetailState.flag" :class-details-info="manDetailState.classDetailsInfo" />
    <el-tabs v-model="manDetailState.activeName" @tab-click="handleClick">
      <el-tab-pane label="目录" name="0">
        <div v-for="(item, index) in manDetailState.catalogueList" :key="index" class="catalogue">
          <span>第{{ convertChinese(index + 1) }}节</span>
          <span>{{ item.courseDetailName }}</span>
          <span>{{ item.voidStrTime }}</span>
        </div>
      </el-tab-pane>
      <el-tab-pane label="课程介绍" name="1">
        <!-- PDF预览 -->
        <Editor ref="editor" :editor-value="manDetailState.giving" :can-use="false" @getMsg="getMsg" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<style lang="scss" scoped>
.class-details {
  .catalogue {
    margin-bottom: 15px;
    span {
      &:first-child,
      &:nth-child(2) {
        margin-right: 20px;
        font-size: 16px;
        font-weight: bold;
      }
      &:nth-child(2) {
        margin-right: 30px;
      }
    }
  }
}
:deep(.el-image) {
  width: 285px;
  height: 178px;
}
:deep(.el-tabs) {
  padding-left: 30px;
}
:deep(.el-tabs__nav-wrap::after) {
  background: transparent;
}
:deep(.el-tabs__item) {
  font-size: 18px !important;
}
</style>
