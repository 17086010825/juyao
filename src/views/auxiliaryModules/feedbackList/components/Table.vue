<!--
 * @Author: bowen
 * @Date: 2023-04-16 08:51:40
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-18 11:21:11
 * @Description: file content
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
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
const emits = defineEmits(['preview'])
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column prop="content" label="反馈内容" />
    <el-table-column prop="userName" label="反馈用户" />
    <el-table-column prop="createTime" label="反馈时间" />
    <el-table-column prop="flagAccept" label="是否采纳">
      <template #default="{ row }">
        <div
          :style="
            row.flagAccept === 1
              ? { color: 'var(--jy-color-green)' }
              : { color: 'var(--jy-color-red)' }
          "
        >
          {{ row.flagAccept === 1 ? '已采纳' : '未采纳' }}
        </div>
      </template>
    </el-table-column>
    <el-table-column prop="flagReply" label="是否回复">
      <template #default="{ row }">
        <div
          :style="
            row.flagAccept === 1
              ? { color: 'var(--jy-color-green)' }
              : { color: 'var(--jy-color-red)' }
          "
        >
          {{ row.flagAccept === 1 ? '已回复' : '未回复' }}
        </div>
      </template>
    </el-table-column>
    <el-table-column label="操作" min-width="140" fixed="right">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link
            v-auth="[row.butPcPerm, PERM.list_detail]"
            type="primary"
            @click="emits('preview', row)"
          >
            查看详情
          </el-link>
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style scoped></style>
