<!--
 * @Author: bowen
 * @Date: 2022-09-08 13:01:51
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-21 16:50:36
 * @Description: 商学院首页
-->
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import moment from 'moment'
import VideoList from './components/VideoList.vue'
import brokerDefault from '@/assets/brokerDefault.png'
import {
  listNewCourse,
  listHotCourse,
  collegeBannerHomeList,
  collegeModuleEnumList,
  collegeModuleList,
  homePageCourseList,
  homePageList,
} from '@/api/businessSchool'
import useJump from '@/hook/useJump'
const { jumpQuery } = useJump()
const currentNav = ref<any>('')
const currentTag = ref<any>('')
const searchValue = ref('')
const navList = ref([])
const tagList = ref([])
const bannerList = ref([])

// 上新课程列表
const listNew = ref([])
const newTotal = ref(0)
const newCurrent = ref(1)
// 热门课程列表
const listHot = ref([])
const hotTotal = ref(0)
const hotCurrent = ref(1)
// 全部和五个课程列表
const otherList = ref([])
const otherTotal = ref(0)
const otherCurrent = ref(1)
const otherId = ref(null) // 模块Idl
const moduleName = ref('') // 模块名称
const subModuleId = ref(0) // 子模块id
const currentIndex = ref(0)

const showRes = computed(() => {
  if (currentNav.value === '-1') {
    return false
  }
  return !otherList.value.length
})
/**
 * @description:轮播图
 * @return {*}
 */
const getBannerList = async () => {
  const res: any = await collegeBannerHomeList()
  if (res.code === 200) {
    bannerList.value = res.data || [] // 换一批
  }
}

/**
 * @description:获取主模块enum
 * @return {*}
 */
const getNavList = () => {
  return collegeModuleEnumList().then((res) => {
    if (res.code === 200) {
      navList.value = [
        { id: -1, moduleName: '首页' },
        { id: 0, moduleName: '全部课程' },
      ]
        .concat(res.data || [])
        .concat([{ id: -3, moduleName: '我的课程' }])
        .map((e) => ({ ...e, id: e.id.toString() }))

      currentNav.value = navList.value[0].id
    }
  })
}
// 获取list
const getList = (
  { type = 0, moduleType = 0, subModuleId = 0 } = {
    type: 0,
    moduleType: 0,
    subModuleId: 0,
  },
) => {
  console.log('🚀 ~ file: index.vue:93 ~ currentNav.value:', currentNav.value)

  // 上新，热门
  if (currentNav.value === '-1') {
    tagList.value = []
    switch (type) {
      case 0:
        getNewClass()
        getHotClass()
        break
      case 1:
        getNewClass()
        break
      case 2:
        getHotClass()
        break
    }

    // homePageList({
    //   type,
    //   hotSize: 10,
    //   newSize: 10,
    //   newCurrent: 1,
    //   hotCurrent: 1,
    //   courseName: searchValue.value,
    // }).then((res: any) => {
    //   if (res.code === 200) {
    //     switch (type) {
    //       case 0:
    //         listNew.value = res.data.listNew || []
    //         listHot.value = res.data.listHot || []
    //         newTotal.value = res.data.newTotal || 0
    //         hotTotal.value = res.data.hotTotal || 0
    //         break
    //       case 1:
    //         listNew.value = res.data.listNew || []
    //         newTotal.value = res.data.newTotal || 0

    //         break
    //       case 2:
    //         hotTotal.value = res.data.hotTotal || 0
    //         listHot.value = res.data.listHot || []
    //         break
    //     }
    //   }
    // })
  } else {
    // 全部课程 其他五个学堂课程
    homePageCourseList({
      courseName: searchValue.value,
      current: otherCurrent.value,
      moduleType,
      size: 10,
      subModuleId,
    }).then((res: any) => {
      if (res.code === 200) {
        otherList.value = res.data || []
        // tagList.value = res.data.moduleVOList || []
        otherTotal.value = res.data.total
      }
    })
  }
}

// 获取上新课程
const getNewClass = () => {
  listNewCourse().then((res) => {
    listNew.value = res.data || []
    newTotal.value = res.total
  })
}
// 获取热门课程
const getHotClass = () => {
  listHotCourse().then((res) => {
    listHot.value = res.data || []
    hotTotal.value = res.data
  })
}

/**
 * @description: 搜索
 * @return {*}
 */
const onSearch = () => {
  if ('-1' === currentNav.value) {
    tabChange({ id: 0 }, 1, searchValue.value)
    return
  }

  homePageCourseList({
    courseName: searchValue.value,
    current: otherCurrent.value,
    moduleType: currentNav.value,
    size: 10,
    subModuleId: subModuleId.value,
  }).then((res: any) => {
    if (res.code === 200) {
      otherList.value = res.data.pageVOList || []
      tagList.value = res.data.moduleVOList || []
      otherTotal.value = res.data.total
    }
  })
}

/**
 * @description: 换一批
 * @param {*} type
 * @return {*}
 */
const onChange = (type) => {
  if (type) {
    hotCurrent.value = hotCurrent.value === 1 ? 2 : 1
    if (listHot.value.length <= 5) {
      hotCurrent.value = 1
    }
  } else {
    newCurrent.value = newCurrent.value === 1 ? 2 : 1
    if (listNew.value.length <= 5) {
      newCurrent.value = 1
    }
  }
}

// 分页器 change
const pageChange = (page) => {
  otherCurrent.value = page
  getList({ moduleType: currentNav.value })
}
// 主模块切换前的狗子
const beforeTabChange = (nav) => {
  // 我的课程
  if (nav === '-3') {
    // jumpSXYDetail('myCourses', {})
    return false
  }
}
// 主模块切换
const tabChange = (data, i, value = '') => {
  console.log('🚀 ~ file: index.vue:230 ~ tabChange ~ data, i:', data, i)
  searchValue.value = value
  // 我的课程
  if (data.id === '-3') {
    jumpQuery('myCourses', {})
    return false
  }
  currentNav.value = data.id
  currentIndex.value = i
  otherCurrent.value = 1
  currentTag.value = 0
  moduleName.value = (
    navList.value.find((e) => e.id === currentNav.value) || {}
  ).moduleName
  // 获取子模块tab
  data.children ? (tagList.value = data.children) : (tagList.value = [])
  getList({ moduleType: currentNav.value })
}
// 子模块切换
const tagChange = (item) => {
  searchValue.value = ''
  otherCurrent.value = 1
  currentTag.value = item.id
  subModuleId.value = item.id
  getList({ moduleType: currentNav.value, subModuleId: item.id })
}
// 进入课程页
const toVideo = (item) => {
  jumpQuery('course', {
    courseId: item.id,
  })
}

onMounted(async () => {
  getBannerList()
  await getNavList()
  getList()
})
</script>

<template>
  <div>
    <div class="college-home">
      <!--    轮播图-->
      <section class="banner">
        <el-carousel style="height: 290px" trigger="click" autoplay>
          <el-carousel-item v-for="item in bannerList" :key="item.id">
            <div class="banner-pic">
              <!--            -->
              <el-image
                @click="toVideo(item)"
                fit="fill"
                style="height: 290px"
                :src="item.photoUrl"
                alt
              />
            </div>
          </el-carousel-item>
        </el-carousel>
        <div class="search-box">
          <el-input
            v-model.trim="searchValue"
            placeholder="搜索"
            prefix-icon="el-icon-search"
            @keyup.enter="onSearch"
          />
        </div>
        <nav class="navbar">
          <div class="navbar-tabs">
            <div
              v-for="(item, i) in navList"
              :key="i"
              class="navbar-tab-item"
              :class="{
                active: i === currentIndex,
              }"
              @click="tabChange(item, i)"
            >
              {{ item.moduleName }}
            </div>
          </div>
        </nav>
      </section>

      <section class="tags">
        <el-tag
          v-for="(item, i) in tagList"
          :key="i"
          :type="currentTag === item.id ? 'primary' : 'info'"
          class="tag-item"
          effect="plain"
          :class="{
            active: item.id === currentTag,
          }"
          @click="tagChange(item)"
          >{{ item.moduleName }}</el-tag
        >
      </section>
      <section ref="classRef" class="main">
        <!--      上新课程-->
        <VideoList
          v-if="currentNav === '-1'"
          title="上新课程"
          :data="newCurrent === 1 ? listNew.slice(0, 5) : listNew.slice(5, 10)"
          :total="newTotal"
          :size="5"
          :has-pagination="false"
          :has-change-videos="true"
          @change-videos="onChange(0)"
          @page-change="pageChange"
        />
        <!--      热门课程-->
        <VideoList
          v-if="currentNav === '-1'"
          title="热门课程"
          :data="hotCurrent === 1 ? listHot.slice(0, 5) : listHot.slice(5, 10)"
          :total="hotTotal"
          :size="5"
          :has-pagination="false"
          :has-change-videos="true"
          @change-videos="onChange(1)"
          @page-change="pageChange"
        />
        <!--      全部课程  五个学堂课程-->
        <VideoList
          v-if="currentNav !== '-1' && otherList.length"
          :title="moduleName"
          :data="otherList"
          :total="otherTotal"
          :size="10"
          :has-pagination="otherList.length > 0"
          :has-change-videos="false"
          @page-change="pageChange"
        />
        <!-- 搜索结果为空 -->
        <div v-if="showRes" class="searchResult">
          <div class="brokerDefault">
            <img :src="brokerDefault" width="150" height="140" />
            <div>抱歉，没有找到您所需的课程~</div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped lang="scss">
.college-home {
  width: 1230px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  position: relative;
  .banner {
    border-radius: 10px;
    overflow: hidden;
    height: 290px;
    position: relative;
    background-color: rgb(232, 232, 232);

    .banner-pic {
      display: grid;
      justify-content: center;
    }

    .search-box {
      position: absolute;
      width: 360px;
      bottom: 70px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 10;
      padding: 6px 7px;
      background-color: rgba(246, 246, 246, 100);
      border-radius: 4px;
    }

    .navbar {
      position: absolute;
      width: 100%;
      height: 58px;
      background: rgba(0, 0, 0, 0.5);
      border-radius: 1px 1px 10px 10px;
      color: #aeaeae;
      bottom: 0;
      left: 0;
      z-index: 100;

      .navbar-tabs {
        width: 100%;
        display: flex;

        .navbar-tab-item {
          line-height: 58px;
          flex-grow: 1;
          text-align: center;
          font-size: 15px;
          font-family: PingFangSC-Medium, PingFang SC;
          font-weight: 500;
          cursor: pointer;
          &.active {
            color: #fff;
          }
        }
      }
    }
  }

  .tags {
    // padding: 0 30px;

    .tag-item {
      cursor: pointer;
      margin: 18px 12px 18px 0;
      padding: 5px 11px;
      width: auto;
      height: auto;
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
      color: #1f2329;
      border-radius: 4px;
      background-color: #d9d9d9;
      &.active {
        border: 1px solid #979797;
        font-size: 14px;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        background: #ffffff;
      }
    }
  }

  .main {
    height: 0;
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    .searchResult {
      text-align: center;
      padding-top: 128px;
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
      color: #85888c;
    }
  }
}

@media screen and (min-width: 1441px) {
  .college-home {
    width: 923px !important;
  }
}
:deep(.el-carousel__container) {
  height: 290px;
}

:deep(.el-tabs__item.is-active) {
  color: #fff;
}
.brokerDefault {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
</style>
