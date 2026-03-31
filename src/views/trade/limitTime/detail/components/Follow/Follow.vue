<!--
 * @Author: bowen
 * @Date: 2023-02-02 16:08:18
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-12 14:35:44
 * @Description: 跟进Tab
-->
<script setup lang="ts">
import { useFollowStore } from '@/views/trade/limitTime/detail/store/useFollowStore'
import { useInfoStore } from '@/views/trade/limitTime/detail/store/useInfoStore'
import NewFollowUpModalVue from '@/views/trade/components/NewFollowUpModal.vue'
import { PERM } from '@/directives/permission/Perm'

const followStore = useFollowStore()
const infoStore = useInfoStore()

const NewFollowUpModal = reactive({
  visible: false,
})

/**
 * @description:当前页发生变化
 * @param {*} current
 * @return {*}
 */
const handleCurrentChange = (current) => {
  followStore.followParams.current = current
  followStore.getFollowInfo()
}

/**
 * @description: 当前页数量发生变化
 * @param {*} size
 * @return {*}
 */
const handleSizeChange = (size) => {
  followStore.followParams.size = size
  followStore.getFollowInfo()
}

const handleModalClosed = () => {
  NewFollowUpModal.visible = false
  followStore.getFollowInfo()
}
followStore.getFollowInfo()
</script>

<template>
  <div style="padding: 24px">
    <TableBox
      :loading="followStore.listLoadingStatus"
      :current="followStore.followParams.current"
      :size="followStore.followParams.size"
      :total="followStore.followTotal"
      show-toolbar
      :show-setting="false"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    >
      <template #toolbarLeft>
        <div style="margin-bottom: 12px">
          <el-button
            v-auth="[followStore.btnPermCodes, PERM.deal_follows_save]"
            type="primary"
            @click="NewFollowUpModal.visible = true"
            >新增跟进</el-button
          >
        </div>
      </template>
      <el-table :data="followStore.followInfo">
        <el-table-column label="序号" type="index" width="100" />
        <el-table-column prop="makerUserName" label="跟进人" />
        <el-table-column prop="makerDeptName" label="所属部门" />
        <el-table-column prop="followTypeName" label="跟进类型" />
        <el-table-column
          prop="followContent"
          label="跟进内容"
          show-overflow-tooltip
        />
        <el-table-column prop="makerDate" label="跟进时间" />
      </el-table>
    </TableBox>

    <NewFollowUpModalVue
      :visible="NewFollowUpModal.visible"
      :store-type="infoStore.primaryInfo.dealType"
      @close="handleModalClosed"
    />
  </div>
</template>

<style lang="scss" scoped></style>
