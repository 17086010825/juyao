<!--
 * @Description: 查看详情
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-11 15:26:25
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-25 13:43:22
-->
<script setup lang="ts">
import useEnum from '@/hook/useEnum'
import useDialog from '@/views/dataStatistics/infoStatistics/achievement/secondHouse/hooks/useDialog'
const { state, getList, onReset, onSearch } = useDialog()
const { initEnum, enumMap } = useEnum()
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
initEnum()
</script>

<template>
  <el-dialog
    v-model="state.visible"
    :title="title"
    width="1000"
    :before-close="onCancel"
  >
    <span class="tip"> 二手房买卖费业绩 </span>
    <el-tabs v-model="state.projectType" class="demo-tabs">
      <el-tab-pane
        v-for="item in enumMap['ProjectTypeEnum']"
        :label="item.label"
        :name="item.code"
      >
        <TableBox
          :show-setting="false"
          :pagination="false"
        >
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
                    v-model="state.listQuery.name"
                    placeholder="请输入姓名(支持模糊搜索)"
                  />
                </QueryItem>
                <QueryItem label="">
                  <el-input
                    v-model="state.listQuery.dept"
                    placeholder="请输入部门名称(支持模糊搜索)"
                  />
                </QueryItem>
                <QueryItem label="">
                  <el-input
                    v-model="state.listQuery.code"
                    placeholder="请输入交易编号"
                  />
                </QueryItem>
                <QueryItem label="">
                  <el-input
                    v-model="state.listQuery.code"
                    placeholder="请输入业务项目单"
                  />
                </QueryItem>
              </template>
            </QueryBox>
          </template>

          <template #default="{ maxHeight }">
            <el-table
              :data="state.tableData"
              :style="{ height: maxHeight + 'px' }"
            >
              <el-table-column label="序号" type="index" min-width="60" />
              <el-table-column
                prop="dealCode"
                label="交易编号"
                min-width="100"
              />
              <el-table-column
                prop="dealVoucherBusinessCode"
                label="业务项目单"
                min-width="100"
              />
              <el-table-column prop="userName" label="姓名" min-width="100" />
              <el-table-column
                prop="deptName"
                label="所属部门"
                min-width="100"
              />
              <el-table-column
                v-if="state.projectType === 1"
                prop="rate"
                label="中介费率"
                min-width="100"
              />
              <el-table-column
                v-if="state.projectType === 2"
                prop="rate"
                label="金融费率"
                min-width="100"
              />
            </el-table>
          </template>
        </TableBox>
      </el-tab-pane>
    </el-tabs>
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
