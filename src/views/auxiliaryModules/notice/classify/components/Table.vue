<!--
 * @Author: bowen
 * @Date: 2023-04-16 08:51:40
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-17 20:16:52
 * @Description: file content
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import * as api from '@/api/auxiliaryModules/notice'
import { ElMessage } from 'element-plus'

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

const handleEnable = async (row) => {
  await api.noticeClassifyEnableDisable({
    id: row.id,
    status: 1,
  })
  ElMessage.success('修改成功!')
  emits('refresh')
}
const handleDisable = async (row) => {
  await api.noticeClassifyEnableDisable({
    id: row.id,
    status: 0,
  })
  ElMessage.success('修改成功!')
  emits('refresh')
}
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column type="index" width="100px" label="序号" />

    <el-table-column prop="typeName" label="分类名称" />
    <el-table-column prop="status" label="状态">
      <template #default="{ row }">
        <div
          :style="
            row.status === 1
              ? { color: 'var(--jy-color-green)' }
              : { color: 'var(--jy-color-red)' }
          "
        >
          {{ row.status === 1 ? '启用' : '禁用' }}
        </div>
      </template>
    </el-table-column>
    <el-table-column prop="imageUrl" label="背景图片">
      <template #default="{ row }">
        <el-image
          :src="row.imageUrl"
          fit="cover"
          :preview-src-list="[row.imageUrl]"
          style="width: 50px; height: 50px"
          preview-teleported
        />
      </template>
    </el-table-column>

    <el-table-column label="操作" min-width="140" fixed="right">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link
            v-auth="[row.butPcPerm, PERM.enable]"
            type="primary"
            @click="handleEnable(row)"
          >
            启用
          </el-link>
          <el-link
            v-auth="[row.butPcPerm, PERM.disable]"
            type="primary"
            @click="handleDisable(row)"
          >
            禁用
          </el-link>
          <el-link
            v-auth="[row.butPcPerm, PERM.edit]"
            type="primary"
            @click="emits('edit', row)"
          >
            编辑
          </el-link>
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style scoped></style>
