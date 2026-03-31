<!--
 * @Description: Do not edit
 * @Date: 2023-03-02 08:18:24
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-08 15:46:14
 * @FilePath: \juyao-business\src\views\house\second\deleteRecord\index.vue
-->
<!-- 二手房源删除记录 -->
<script lang="ts" setup>
import coverUrl from '@/assets/emptyImg.png'
import { useDeleteStore } from '@/views/house/rent/deleteRecord/store/useDeleteStore'
const { deleteState, page, handleCurrentChange, sizeChange, searchParams, onSearch, onReset, getList, getTag } =
  useDeleteStore()

getList()
</script>
<template>
  <TableBox :show-setting="false" :loading="deleteState.loading" :total="deleteState.total" :current="page.current"
    :size="page.size" @currentChange="handleCurrentChange" @size-change="sizeChange">
    <template #header>
      <QueryBox :has-more="false" :has-add="false" @search="onSearch" @reset="onReset">
        <template #show>
          <QueryItem label="小区名称">
            <el-input v-model.trim="searchParams.villageName" placeholder="请输入小区名称" />
          </QueryItem>
          <QueryItem label="房源编号">
            <el-input v-model="searchParams.codeDeal" placeholder="请输入" />
          </QueryItem>
          <QueryItem label="删除时间">
            <el-date-picker v-model="searchParams.deleteDateList" type="daterange" range-separator="至"
              start-placeholder="开始时间" end-placeholder="结束时间" value-format="YYYY-MM-DD " />
          </QueryItem>
          <QueryItem label="维护人">
            <PeopleSearch ref="peopleSearchRef" v-model="searchParams.userId" />
          </QueryItem>
          <QueryItem label="删除人">
            <PeopleSearch ref="peopleSearchRef" v-model="searchParams.deleteId" />
          </QueryItem>
        </template>
      </QueryBox>
    </template>
    <template #default="{ maxHeight }">
      <el-table :data="deleteState.tableData" :style="{ height: maxHeight + 'px' }">
        <el-table-column fixed label="房源图" prop="nameVillage" min-width="120">
          <template #default="{ row }">
            <el-image style="width: 130px; height: 80px" :src="row.coverUrl || coverUrl" fit="contain" />
            <!-- <img :src="row.coverUrl" alt="" /> -->
          </template>
        </el-table-column>
        <el-table-column label="小区名称" min-width="250">
          <template #default="{ row }">
            <div class="village-name">{{ row.nameVillage || '-' }}</div>
            <div>
              <span>{{ row.regionName }}-{{ row.areaName }}</span>
              <span style="marginLeft:10px">{{ row.codeDeal }}</span>
            </div>
            <div class="tag-box">
              <el-tag class="delete-tag ml-2" v-for="tag in getTag(row.houseTagName)" :key="tag" type="danger">
                {{ tag }}
              </el-tag>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="座栋号" min-width="150" prop="fullName" />
        <el-table-column label="面积/㎡" min-width="160" prop="buildArea" />
        <el-table-column label="户室" prop="num" align="right" min-width="100" />
        <el-table-column label="朝向" prop="directionName" min-width="100" />
        <el-table-column label="装修" prop="fitUpName" min-width="100" />
        <el-table-column min-width="150" label="维护人" prop="accendantUserName" />
        <el-table-column label="删除人" prop="deleteUserName" min-width="150" />
        <el-table-column label="删除时间" prop="delateTime" min-width="180" />
      </el-table>
      <div class="bottom-text">注：为您保留了一年内的删除记录，超过一年的记录无法查看</div>
    </template>
  </TableBox>
</template>
<style lang="scss" scoped>
.village-name {
  font-weight: bold;
}

.tag-box {
  display: flex;

  .delete-tag {
    margin-right: 5px;
  }
}

.bottom-text {
  padding: 10px 20px;
}
</style>
