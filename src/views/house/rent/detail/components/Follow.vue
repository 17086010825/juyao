<!--
 * @Description: 跟进记录
 * @Date: 2023-02-23 10:03:09
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-17 08:32:41
 * @FilePath: \juyao-business\src\views\house\rent\detail\components\Follow.vue
-->
<script lang="ts" setup>
import { detailFollowPage, editFollowUp } from '@/api/house/rent/detail'
import { PERM } from '@/directives/permission/Perm'
import FollowDialog from '@/views/house/rent/detail/dialog/FollowDialog.vue'
import Audio from '@/views/house/second/detail/components/follow/Audio.vue'
const props = defineProps({
  id: String, //房源id
})
const state = reactive({
  loading: false,
  total: 0,
  tableData: [],
  followId: '',
  listQuery: {
    current: 1,
    type: 0,
    size: 20,
    id: props.id,
  },
})
const followDialog = ref(false)
//获取跟进列表
const getList = async () => {
  const res = await detailFollowPage(state.listQuery)
  state.tableData = res.data || []
  state.total = res.total
}
const handleCurrentChange = (current) => {
  state.listQuery.current = current
  getList()
}
const sizeChange = (size) => {
  state.listQuery.current = 1
  state.listQuery.size = size
  getList()
}
// 跟进
const followClick = (e) => {
  state.listQuery.type = e
  getList()
}
// 编辑
const editClick = (id) => {
  state.followId = id
  followDialog.value = true
}

getList()
</script>
<template>
  <div class="follow">
    <div class="tab-box">
      <span :class="['tab-title', state.listQuery.type === 0 ? 'active' : '']" @click="followClick(0)">全部跟进</span>
      <span :class="['tab-title', state.listQuery.type === 1 ? 'active' : '']" @click="followClick(1)">我的跟进</span>
    </div>
    <TableBox
      :show-setting="false"
      :loading="state.loading"
      :total="state.total"
      :current="state.listQuery.current"
      :size="state.listQuery.size"
      @currentChange="handleCurrentChange"
      @sizeChange="sizeChange"
    >
      <template #tableHeader />
      <template #default="{ maxHeight }">
        <el-table :style="{ height: maxHeight + 'px' }" border :data="state.tableData">
          <el-table-column prop="followTime" min-width="160" label="跟进时间" />
          <el-table-column prop="followWayName" min-width="130" show-overflow-tooltip label="跟进方式" />
          <el-table-column prop="followUserName" min-width="180" show-overflow-tooltip label="跟进人" />
          <el-table-column prop="followResultName" min-width="180" label="跟进结果" />
          <el-table-column prop="describeDetails" show-overflow-tooltip min-width="100" label="跟进详情" />
        </el-table>
      </template>
    </TableBox>
    <!-- 编辑跟进人 -->
    <FollowDialog
      v-if="followDialog"
      :id="id"
      :follow-id="state.followId"
      @on-cancel="followDialog = false"
      @refresh="getList"
    />
  </div>
</template>
<style lang="scss" setup>
.tab-box {
  margin-bottom: 10px;

  .tab-title {
    margin-right: 10px;
    font-size: 16px;
    cursor: pointer;
  }
}

.active {
  color: rgba(0, 143, 255, 1);
}
</style>
