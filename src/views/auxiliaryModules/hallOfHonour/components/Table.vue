<!--
 * @Author: bowen
 * @Date: 2023-04-16 08:51:40
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-18 17:40:33
 * @Description: file content
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import * as api from '@/api/auxiliaryModules/hallOfHonour'
import { ElMessage } from 'element-plus'
import SetUpModalVue from '@/views/auxiliaryModules/hallOfHonour/components/SetUpModal/index.vue'
import useMessage from '@/hook/useMessage'
import useDialog from '@/hook/useDialog'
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
const { dialog, openDialog, closeDialog } = useDialog()

const handlePlacement = async (row) => {
  openDialog('SetUpModalVue', {
    title: '投放',
    data: row,
  })
}
const handleCancelPlacement = async (row) => {
  await api.placementHallOfHonour({
    id: row.id,
    flag: 0,
    hour: 0,
  })
  ElMessage.success('取消投放成功!')
  emits('refresh')
}

const handleDelete = async (row) => {
  messageBox(
    '删除',
    () =>
      api.deleteHallOfHonour({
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
    <el-table-column type="index" width="80px" label="序号" />
    <el-table-column prop="title" label="标题" />
    <el-table-column prop="statisticsTime" label="统计时间" />
    <el-table-column prop="isThrow" label="是否投放">
      <template #default="{ row }">
        <div
          :style="
            row.isThrow === 1
              ? { color: 'var(--jy-color-green)' }
              : { color: 'var(--jy-color-red)' }
          "
        >
          {{ row.isThrow === 1 ? '是' : '否' }}
        </div>
      </template>
    </el-table-column>
    <el-table-column prop="throwTime" label="投放时间" />
    <el-table-column prop="createByName" label="创建人" />
    <el-table-column prop="createTime" label="创建时间" />
    <el-table-column label="操作" min-width="140" fixed="right">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link
            v-auth="[row.butPcPerm, PERM.put_in]"
            type="primary"
            @click="handlePlacement(row)"
          >
            首页投放
          </el-link>
          <el-link
            v-auth="[row.butPcPerm, PERM.cancel_put]"
            type="primary"
            @click="handleCancelPlacement(row)"
          >
            取消投放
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
  <SetUpModalVue
    :visible="dialog['SetUpModalVue']"
    :row="dialog.row"
    @close="closeDialog('SetUpModalVue')"
    @refresh="emits('refresh')"
  />
</template>

<style scoped></style>
