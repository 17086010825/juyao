<!--
 * @Author: bowen
 * @Date: 2022-11-04 11:30:40
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-30 08:49:31
 * @Description: file content
-->
<template>
  <div class="filter-courses">
    <!--      上新课程-->
    <VideoList
      v-if="moduleType === '-1'"
      pic-height="100px"
      title="上新课程"
      :data="data.listNew"
      :size="1000000000"
      :has-pagination="false"
      :has-change-videos="false"
    />
    <!--      热门课程-->
    <VideoList
      v-if="moduleType === '-1'"
      pic-height="100px"
      title="热门课程"
      :data="data.listHot"
      :size="1000000000"
      :has-pagination="false"
      :has-change-videos="false"
    />
    <!--      全部课程  五个学堂课程-->
    <VideoList
      v-if="moduleType !== '-1'"
      pic-height="100px"
      :title="data.moduleName"
      :data="data.otherList"
      :size="100000000"
      :has-pagination="false"
      :has-change-videos="false"
    />
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import VideoList from './components/VideoList.vue'
import { homePageCourseList, homePageList } from '@/api/businessSchool'

const data = reactive({
  size: 1000000,
  listNew: [],
  listHot: [],
  otherList: [],
  searchValue: '',
  moduleName: '',
  moduleType: '',
})

const route = useRoute()
const getList = ({ type = 0, moduleType, subModuleId }) => {
  // 上新，热门
  if (moduleType === '-1') {
    homePageList({
      type,
      hotSize: data.size,
      newSize: data.size,
      newCurrent: 1,
      hotCurrent: 1,
      courseName: data.searchValue,
    }).then((res) => {
      // if (res.code === 200) {
      data.listNew = res.data.listNew || []
      data.listHot = res.data.listHot || []
      // }
    })
  } else {
    // 全部课程 其他五个学堂课程
    homePageCourseList({
      courseName: data.searchValue,
      current: 1,
      moduleType,
      size: data.size,
      subModuleId,
    }).then((res) => {
      // if (res.code === 200) {
      data.otherList = res.data.pageVOList || []
      // }
    })
  }
}
const { moduleName, moduleType, searchValue, subModuleId } = route.query
data.searchValue = searchValue as string
data.moduleType = moduleType as string
route.query.moduleName = (moduleName as string)
  .split(',')
  .map((e: any) => String.fromCharCode(e))
  .join('')
getList({ moduleType, subModuleId })
</script>

<style lang="scss" scoped></style>
