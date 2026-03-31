<!--
 * @Description: 查看详情
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-11 15:26:25
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-25 16:28:54
-->
<script setup lang="ts">
import useDialog from '@/views/dataStatistics/tenantSource/key/hooks/useDialog'
const { state, getList, onReset, onSearch, tabList } = useDialog()
const props = defineProps({
  title: String,
  detailInfo: {
    //该行信息，dateList,dateType,id
    type: Object,
    default: {},
  },
  type: String, //dialog类型
})

watchEffect(() => {
  state.detailInfo = props.detailInfo
})
const emit = defineEmits(['onCancel'])

const onCancel = () => {
  emit('onCancel')
}
getList()
</script>

<template>
  <el-dialog
    v-model="state.visible"
    :title="title"
    width="1000"
    :before-close="onCancel"
  >
    <span class="tip"> 收钥匙量 </span>
    <TableBox :show-setting="false" :pagination="false">
      <template #header>
        <QueryBox
          :has-more="false"
          :has-add="false"
          @search="onSearch"
          @reset="onReset"
        >
          <template #show>
            <QueryItem label="">
              <el-input
                v-model="state.listQuery.userName"
                placeholder="请输入姓名(支持模糊搜索)"
              />
            </QueryItem>
            <QueryItem label="">
              <el-input
                v-model="state.listQuery.code"
                placeholder="请输入编号"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>

      <template #default="{ maxHeight }">
        <el-table :data="state.tableData" :style="{ height: maxHeight + 'px' }">
          <el-table-column label="序号" type="index" min-width="60" />
          <el-table-column prop="userName" label="姓名" min-width="100" />
          <!-- TODO：点击房源编号需校验是否有数据权限 -->
          <el-table-column prop="houseCode" label="房源编号" min-width="100" />
          <el-table-column
            prop="keyTakeTime"
            label="创建时间"
            min-width="160"
          />
        </el-table>
      </template>
    </TableBox>
  </el-dialog>
</template>

<style lang="scss" scoped>
.tip {
  color: rgba(154, 154, 154, 1);
  margin-left: 10px;
  position: absolute;
  top: 46px;
}
:deep(.el-tabs__nav) {
  float: none;
  text-align: center;
}
:deep(.el-tabs__nav-wrap::after) {
  height: 0;
}
</style>
