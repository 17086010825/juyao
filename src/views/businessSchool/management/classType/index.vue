<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-06 10:19:56
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-13 09:06:47
 * @FilePath: \juyao-platform\src\views\businessSchool\management\classType\BillsConfig.vue
 * @Description: 课程分类
-->
<script lang="ts" setup>
import { PERM } from '@/directives/permission/Perm'
import { videoStore } from '../video/store'
import TypeAdd from './dialog/TypeAdd.vue'
import { typeStore } from './store/index'
const { typeState, tabClick, addNewOnSet, getList, deleteModule } = typeStore()
getList()
</script>
<template>
  <div class="moduleManagement">
    <TableBox show-toolbar :pagination="false" :show-setting="false">
      <template #toolbarRight>
        <el-button
          class="add"
          size="default"
          type="primary"
          v-auth="[`collegeModule:save`]"
          @click="addNewOnSet(null)"
          >创建类别</el-button
        >
      </template>
      <el-table :data="typeState.tableData" row-key="id">
        <el-table-column prop="moduleName" label="类别名称" align="center" />
        <el-table-column
          prop="moduleDescription"
          label="类别描述"
          align="center"
        />
        <el-table-column prop="createTime" label="创建时间" align="center" />
        <el-table-column prop="createByName" label="创建人" align="center" />
        <el-table-column label="操作" align="center">
          <template #default="scope">
            <div class="btn-text-box">
              <el-button
                link
                type="primary"
                @click="addNewOnSet(scope.row, 'children')"
                >新增下级</el-button
              >
              <el-button
                v-auth="[scope.row.butPcPerm, PERM.edit]"
                link
                type="primary"
                @click="addNewOnSet(scope.row)"
                >修改</el-button
              >
              <el-button
                v-auth="[scope.row.butPcPerm, PERM.delete]"
                link
                type="primary"
                style="margin-left: 15px"
                @click="deleteModule(scope.row)"
                >删除</el-button
              >
            </div>
          </template>
        </el-table-column>
      </el-table>
    </TableBox>
    <!-- 新增&&修改 -->
    <TypeAdd v-if="typeState.addEdit" />
  </div>
</template>
<style lang="scss" scoped>
.moduleManagement {
  padding: 20px;

  .content {
    display: flex;
    width: 100%;

    .tab-box {
      width: 130px;

      .el-tabs__nav-wrap {
        height: calc(100vh - 202px);
      }
    }

    .table-box {
      width: calc(100% - 130px);

      .add {
        margin: 10px 0;
        float: right;
      }
    }
  }

  :deep(.tab-box) {
    width: 130px;
  }

  :deep(.el-tabs__nav-wrap) {
    height: calc(100vh - 92px);
  }
}
</style>
