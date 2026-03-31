<!--
 * @Author: bowen
 * @Date: 2023-04-16 08:51:40
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-17 15:28:25
 * @Description: file content
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import * as api from '@/api/auxiliaryModules/pressReleases'
import { ElMessage } from 'element-plus'
import useMessage from '@/hook/useMessage'
defineProps({
  data: {
    type: Object as PropType<any>,
    required: true,
  },
  maxHeight: {
    type: Number,
    required: true,
  },
})
const emits = defineEmits(['edit', 'refresh'])
const { messageBox } = useMessage()

const handlePush = async (row) => {
  await api.pushHome({
    id: row.id,
    isPush: 1,
  })
  ElMessage.success('推荐成功!')
  emits('refresh')
}
const handleCancelPush = async (row) => {
  await api.pushHome({
    id: row.id,
    isPush: 0,
  })
  ElMessage.success('取消推荐成功!')
  emits('refresh')
}

const handleDelete = async (row) => {
  messageBox(
    '删除',
    () =>
      api.deletePressReleases({
        id: row.id,
      }),
    'warning',
  ).then(() => {
    emits('refresh')
  })
}
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column type="index" width="100px" label="序号" />
    <el-table-column prop="title" label="标题" />
    <el-table-column prop="readNum" label="阅读人数" />
    <el-table-column prop="createByName" label="创建人" />
    <el-table-column prop="isPush" label="首页推荐">
      <template #default="{ row }">
        <div
          :style="
            row.isPush === 1
              ? { color: 'var(--jy-color-green)' }
              : { color: 'var(--jy-color-red)' }
          "
        >
          {{ row.isPush === 1 ? '推荐中' : '未推荐' }}
        </div>
      </template>
    </el-table-column>
    <el-table-column prop="createTime" label="创建时间" />
    <el-table-column label="操作" min-width="140" fixed="right">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link
            v-auth="[row.butPcPerm, PERM.home_push]"
            type="primary"
            @click="handlePush(row)"
          >
            首页推荐
          </el-link>
          <el-link
            v-auth="[row.butPcPerm, PERM.cancel_push]"
            type="primary"
            @click="handleCancelPush(row)"
          >
            取消推荐
          </el-link>
          <el-link
            v-auth="[row.butPcPerm, PERM.edit]"
            type="primary"
            @click="emits('edit', row)"
          >
            编辑
          </el-link>
          <el-link
            v-auth="[row.butPcPerm, PERM.delete]"
            type="primary"
            @click="handleDelete(row)"
          >
            删除
          </el-link>
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style scoped></style>
