<!--
 * @Author: bowen
 * @Date: 2022-09-07 16:49:03
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-16 08:25:20
 * @Description: 课程统计-人员学习详情
-->
<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useTable } from './hooks/index'
import { isLoading as loading } from '@/utils/http'
const route = useRoute()
const { data, total, getData } = useTable(route.query.id)

onMounted(() => {
  getData()
})
</script>

<template>
  <div>
    <div class="class-details-top">
      <div class="class-info">
        <div class="class-img">
          <el-image :src="data.coverUrl" />
        </div>
        <div>
          <p>{{ data.courseName }}</p>
          <p>{{ data.subModuleName }} / {{ data.moduleName }}</p>
          <p>
            共 {{ data.pitch }} 节/
            {{ data.lengthTime }}
          </p>
        </div>
      </div>
    </div>
    <TableBox :total="total" :show-setting="false">
      <template #default="{maxHeight}">
        <el-table :style="{ height: maxHeight + 'px' }"  v-loading="loading" :data="data.courseLearningList" width="100%">
          <el-table-column label="序号" prop="id" type="index" width="60" />
          <el-table-column label="姓名" min-width="120" prop="userName" />
          <el-table-column label="战区" min-width="120" prop="depName" />
          <el-table-column label="门店" min-width="120" prop="departName" />
          <el-table-column label="岗位" min-width="120" prop="roleName" />
          <el-table-column label="状态" min-width="120" prop="tenureStatus">
            <template #default="{ row }">
              <span>{{ row.tenureStatus === 1 ? '在职' : '离职' }}</span>
            </template>
          </el-table-column>
          <el-table-column label="完成度" min-width="120" prop="progress" align="center" />
        </el-table>
      </template>
      
    </TableBox>
  </div>
</template>

<style lang="scss" scoped>
.class-details-top {
  background-color: #fff;

  .class-info {
    display: flex;
    padding: 24px;
    margin-bottom: 24px;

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

:deep() {
  .el-image {
    width: 285px;
    height: 178px;
  }
}
</style>
