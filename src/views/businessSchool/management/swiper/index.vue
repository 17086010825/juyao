<!--
 * @Author: bowen
 * @Date: 2022-09-05 09:44:07
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-24 16:24:51
 * @Description: 轮播图管理
-->

<script lang="ts" setup>
import TableBox from '@/components/TableBox/index.vue'
import useEnum from '@/hook/useEnum'
import { PERM } from '@/directives/permission/Perm'

import Modal from './modal.vue'

import { useListStore } from './store/useListStore'
const store = useListStore()
const { enumMap, initEnum } = useEnum()

const showModal = ref(false)

const typeObj = reactive({
  title: '',
  type: 1, // 1：编辑，2：新增
  id: null,
})

store.getData()

// 禁用&&启用
const handleStopOrUse = (row) => {
  store.stopOrUse(row)
}
// 上移下移
const handleMovePosition = (scope, type) => {
  store.movePosition(scope, type)
}
// 编辑 | 新增
const handleEditOrAdd = (row) => {
  console.log('🚀 ~ file: index.vue:31 ~ handleEditOrAdd ~ row:', row)
  if (row.id) {
    typeObj.title = '编辑轮播图'
    typeObj.id = row.id
  } else {
    typeObj.title = '新增轮播图'
    typeObj.id = null
  }
  showModal.value = true
}
// 删除
const handleDeleteRow = (row) => {
  store.deleteRow(row)
}

initEnum()
</script>
<template>
  <div class="swiper-map">
    <div class="add-button">
      <el-button
        type="primary"
        v-auth="[`collegeBanner:save`]"
        @click="handleEditOrAdd"
        >新增轮播图</el-button
      >
    </div>
    <!-- 表格区域 -->
    <TableBox
      v-loading="store.isLoading"
      :showSetting="false"
      :pagination="false"
      :total="store.data.length"
    >
      <el-table :data="store.data">
        <el-table-column label="位置排序" prop="id" type="index" width="130" />
        <el-table-column label="来源" min-width="120" prop="flagZfb">
          <template #default="{ row }">
            {{
              enumMap['CollegeSourceEnum']?.find((i) => i.code === row.flagZfb)
                ?.label
            }}
          </template>
        </el-table-column>
        <el-table-column label="广告名称" min-width="120" prop="photoName" />
        <el-table-column label="广告图片" min-width="120" prop="videoName">
          <template #default="{ row }">
            <el-image
              class="img-css"
              :src="row.photoUrl"
              preview-teleported
              :preview-src-list="[row.photoUrl]"
            />
          </template>
        </el-table-column>

        <el-table-column label="关联课程" min-width="120" prop="photoName" />

        <el-table-column label="展示状态" min-width="120" prop="photoShow">
          <template #default="{ row }">
            <span>{{ row.photoShow == 0 ? '禁用' : '启用' }}</span>
          </template>
        </el-table-column>
        <el-table-column label="创建人" min-width="120" prop="createByName" />
        <el-table-column label="创建时间" min-width="120" prop="createTime" />
        <el-table-column label="操作" width="280" fixed="right">
          <template #default="scope">
            <el-button
              v-auth="[scope.row.butPcPerm, PERM.enable]"
              link
              type="primary"
              @click="handleStopOrUse(scope.row)"
            >
              启用
            </el-button>
            <el-button
              v-auth="[scope.row.butPcPerm, PERM.disable]"
              link
              type="primary"
              @click="handleStopOrUse(scope.row)"
            >
              禁用
            </el-button>
            <el-button link type="primary" @click="handleMovePosition(scope, 1)"
              >上移
            </el-button>
            <el-button link type="primary" @click="handleMovePosition(scope, 2)"
              >下移</el-button
            >
            <el-button
              v-auth="[scope.row.butPcPerm, PERM.edit]"
              link
              type="primary"
              @click="handleEditOrAdd(scope.row)"
              >编辑</el-button
            >
            <el-button
              v-auth="[scope.row.butPcPerm, PERM.delete]"
              link
              type="primary"
              @click="handleDeleteRow(scope.row)"
              >删除</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </TableBox>
    <!-- 新增&&编辑 -->
    <Modal
      :visible="showModal"
      :typeObj="typeObj"
      @cancel="showModal = false"
      @get-list="store.getData()"
    />
  </div>
</template>

<style lang="scss" scoped>
.swiper-map {
  padding: 12px 24px;

  .add-button {
    text-align: right;
    margin-bottom: 20px;
  }

  .btn {
    width: 98px;
    font-size: 14px;
    color: #646a73;
    text-align: center;
    border-right: 1px solid #d0d6df;
    cursor: pointer;
    height: 32px;
    line-height: 32px;

    &:hover {
      color: #3370ff;
    }

    &.readonly {
      cursor: auto;
      width: 122px;
      text-align: left;
      padding-left: 18px;

      &:hover {
        color: #646a73;
      }
    }
  }

  .img-css {
    width: 80px;
  }
}
</style>
