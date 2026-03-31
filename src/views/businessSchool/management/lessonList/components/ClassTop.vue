<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-07 16:11:49
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-08 10:09:56
 * @FilePath: \juyao-platform\src\views\businessSchool\management\lessonList\components\classTp.vue
 * @Description: 课程详情顶部
-->
<script lang="ts" setup>
import { reactive } from 'vue'
import { collegeModuleEnumList, collegeModuleList } from '@/api/businessSchool'
const props = defineProps({
  classDetailsInfo: {
    type: Object,
    default: () => {
      return {}
    },
  },
})

const state = reactive({
  classify: '',
  classifyA: '',
})

// 获取模块列表&&获取职位列表
const getModuleOptions = () => {
  collegeModuleEnumList().then((res: any) => {
    if (res.code === 200) {
      res.data.forEach((i: any) => {
        if (i.code === props.classDetailsInfo.classify) {
          state.classify = i.value
        }
      })
    }
  })
  console.log(props.classDetailsInfo.classify, 'zhe ')
  // 获取子模块
  collegeModuleList({ moduleType: props.classDetailsInfo.classify }).then((res: any) => {
    res.data.forEach((j: any) => {
      if (j.id === props.classDetailsInfo.classifyA) {
        state.classifyA = j.subModuleName
      }
    })
  })
}
getModuleOptions()
</script>
<template>
  <div class="class-details-top">
    <div class="class-info">
      <div class="class-img">
        <el-image :src="classDetailsInfo.taskUrl" />
      </div>
      <div>
        <p>{{ classDetailsInfo.courseName }}</p>
        <p>{{ state.classify }} / {{ state.classifyA }}</p>
        <p>共 {{ classDetailsInfo.pitch }} 节/ {{ classDetailsInfo.lengthTime }}</p>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.class-details-top {
  .class-info {
    display: flex;
    padding: 20px;
    border-bottom: 1px solid rgb(187, 187, 187);
    margin-bottom: 20px;
    p {
      margin: 0 0 10px 0;
      font-size: 18px;
      &:first-child {
        font-size: 20px;
        font-weight: bold;
      }
    }
    .class-img {
      margin-right: 20px;
    }
  }
}
:deep(.el-image) {
  width: 285px;
  height: 178px;
}
</style>
