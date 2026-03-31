<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-05 10:48:33
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-24 16:46:21
 * @FilePath: \juyao-business\src\views\businessSchool\management\video\index.vue
 * @Description: 商学院-视频素材管理
-->
<script lang="ts" setup>
import { videoStore } from './store'
import TableBox from '@/components/TableBox/index.vue'
import QueryBox from '@/components/QueryBox/index.vue'
import QueryItem from '@/components/QueryBox/QueryItem.vue'
import VideoMaterialAdd from './dialog/videoMaterialAdd.vue'
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
import { PERM } from '@/directives/permission/Perm'
const {
  videoState,
  handleTableBoxMounted,
  handleCurrentChange,
  handleSizeChange,
  getList,
  addClick,
  handleSearch,
  handleReset,
  validateAuth,
  videoClick,
  deleteClick,
  deleteMore,
  handleSelectionChange,
} = videoStore()
getList()
const getUrl = (e) => {
  console.log('🚀 ~ file: index.vue:34 ~ getUrl ~ e:', e)
}
</script>
<template>
  <div class="video">
    <!-- 表格区域 -->
    <TableBox
      :total="videoState.total"
      :current="videoState.parameterData.current"
      :size="videoState.parameterData.size"
      :show-setting="false"
      @currentChange="handleCurrentChange"
      @sizeChange="handleSizeChange"
      @ready="handleTableBoxMounted"
    >
      <template #header>
        <QueryBox
          :has-more="false"
          :has-add="true"
          add-perm-name="noPerm"
          @search="handleSearch"
          @reset="handleReset"
          @add="addClick"
        >
          <template #show>
            <QueryItem label="视频名称">
              <el-input
                v-model.trim="videoState.parameterData.videoName"
                placeholder="请输入视频名称"
                clearable
              />
            </QueryItem>
            <QueryItem label="上传人">
              <PeopleSearch
                ref="peopleSearchRef"
                v-model="videoState.searchForm.userIdList"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <el-table
          :style="{ height: maxHeight + 'px' }"
          v-loading="videoState.loading"
          border
          :data="videoState.tableData"
          @selection-change="handleSelectionChange"
        >
          <el-table-column type="selection" width="36" />
          <el-table-column label="序号" prop="id" type="index" width="60" />
          <el-table-column label="课程名称" min-width="120" prop="videoName">
            <template #default="{ row }">
              <span class="class-name">{{ row.videoName || '-' }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="视频时长"
            min-width="120"
            prop="videoDurationName"
          />
          <el-table-column
            label="上传人"
            min-width="120"
            prop="uploadUserName"
          />
          <el-table-column label="上传时间" min-width="120" prop="uploadDate" />
          <el-table-column label="操作" width="280" align="center">
            <template #default="{ row }">
              <div class="btn-text-box">
                <el-button
                  link
                  type="primary"
                  v-auth="[row.butPcPerm, PERM.edit]"
                  @click="videoClick(row, 2)"
                  >编辑</el-button
                >
                <el-button
                  link
                  type="primary"
                  @click="videoClick(row, 4)"
                  v-auth="[row.butPcPerm, PERM.edit]"
                  >更换视频源</el-button
                >
                <el-button
                  link
                  type="primary"
                  @click="videoClick(row, 3)"
                  v-auth="[row.butPcPerm, PERM.preview]"
                  >预览</el-button
                >
                <el-button
                  link
                  type="primary"
                  @click="deleteClick(row)"
                  v-auth="[row.butPcPerm, PERM.delete]"
                  >删除</el-button
                >
              </div>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template #footer>
        <el-row type="flex">
          <div class="btn">已选择{{ videoState.tableDelete.length }}条</div>
          <el-button v-if="videoState.tableDelete.length" @click="deleteMore"
            >批量删除</el-button
          >
        </el-row>
      </template>
    </TableBox>
    <!-- 新增&&编辑 -->
    <VideoMaterialAdd v-if="videoState.addEdit" @refresh="getList" />
  </div>
</template>
<style lang="scss" scoped>
.btn {
  margin-right: 10px;
  line-height: 31px;
}

:deep(.table-footer) {
  display: flex;
  justify-content: space-between;
}
</style>
