<!--
 * @Description: vr审核table
 * @Date: 2023-02-14 11:17:58
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-31 09:20:02
 * @FilePath: \juyao-platform\src\views\house\vrExmain\components\Table.vue
-->
<script lang="ts" setup>
import { PERM } from '@/directives/permission/Perm'
import { ElMessage } from 'element-plus'
import useJump from '@/hook/useJump'

import { useVRExmainStore } from '@/views/house/vrExmain/store/useVRExmainStore'
const { examine, preview, hideClick, deleteClick, initEnum, enumMap } =
  useVRExmainStore()

const { jumpQuery } = useJump()
const props = defineProps({
  maxHeight: String,
  tableData: Array,
})
initEnum()
</script>
<template>
  <div>
    <el-table :data="tableData" :style="{ height: maxHeight + 'px' }">
      <el-table-column prop="houseType" label="业务类型" min-width="100">
        <template #default="{ row }">
          {{
            enumMap['VrHouseTypeEnum']?.find((i) => i.code === row.houseType)
              .label
          }}
        </template>
      </el-table-column>
      <el-table-column prop="houseName" label="小区名称" min-width="120" />
      <el-table-column
        prop="regionAndAreaName"
        label="行政区"
        min-width="140"
      />
      <el-table-column prop="houseCode" label="房源编号" min-width="150">
        <template #default="{ row }">
          <span @click="jumpQuery('secondHandDetail', { id: row.houseId })">{{
            row.houseCode
          }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="uploaduserInfo" label="上传人" min-width="150" />
      <el-table-column prop="vrUploadTime" label="上传时间" min-width="180" />
      <el-table-column label="是否重复" prop="flagRepeat" min-width="100">
        <template #default="{ row }">
          {{ row.flagRepeat ? '是' : '否' }}
        </template>
      </el-table-column>
      <el-table-column min-width="120" prop="checkUserInfo" label="审核人" />
      <el-table-column min-width="180" prop="checkTime" label="审核时间" />
      <el-table-column min-width="100" prop="checkStatus" label="审核状态">
        <template #default="scope">
          <dot-status :status="scope.row.checkStatus">
            {{
              enumMap['CheckStatusEnum']?.find(
                (i) => i.code === scope.row.checkStatus,
              )?.label
            }}
          </dot-status>
        </template>
      </el-table-column>
      <el-table-column
        min-width="100"
        prop="rejectReason"
        label="驳回原因"
        show-overflow-tooltip
      />

      <el-table-column
        prop="name"
        align="left"
        label="操作"
        min-width="220"
        fixed="right"
      >
        <template #default="{ row }">
          <el-button
            v-auth="[row.butPcPerm, PERM.goCheckFlowAdopt]"
            link
            type="primary"
            @click="examine(row)"
            >审核</el-button
          >
          <el-button
            v-auth="[row.butPcPerm, PERM.preview]"
            link
            type="primary"
            @click="preview(row)"
            >预览</el-button
          >
          <el-button
            v-auth="[row.butPcPerm, PERM.hide]"
            link
            type="primary"
            @click="hideClick('hide', row)"
            >隐藏</el-button
          >
          <el-button
            v-auth="[row.butPcPerm, PERM.show]"
            link
            type="primary"
            @click="hideClick('show', row)"
            >取消隐藏</el-button
          >
          <el-button
            v-auth="[row.butPcPerm, PERM.delete]"
            link
            type="primary"
            @click="deleteClick(row)"
            >删除</el-button
          >
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>
<style lang="scss" scoped>
.manage-card {
  position: fixed;
  top: 96px;
  right: 13px;
}
</style>
