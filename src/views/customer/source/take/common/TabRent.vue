<!--
 * @Description: 带看记录-租房
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-29 08:16:28
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 14:00:48
-->
<script setup lang="ts">
import { shortcuts } from '@/utils/utils'
import useJump from '@/hook/useJump'
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'
import useTakeTabRent from '@/views/customer/source/take/hook/useTakeTabRent'
import WriteRentEvaluateDialog from '@/views/customer/source/take/dialog/WriteRentEvaluateDialog.vue'
import WriteRentFeedbackDialog from '@/views/customer/source/take/dialog/WriteRentFeedbackDialog.vue'
import ImageViewerDialog from '@/dialog/ImageViewerDialog.vue'

// 从客源详情页跳转进入此页面的参数
const props = defineProps({
  // 需求id
  demandId: {
    type: String,
    default: null,
  },
})

const { jumpQuery } = useJump()
const { dialog, openDialog, closeDialog, handleDialogSubmit } = useDialog()

const {
  enumMap,
  takeState,
  columnList,
  initEnums,
  initColumns,
  handleCurrentChange,
  handleSizeChange,
  handleSearch,
  handleReset,
  handleDelete,
  getList,
  setMaxHeight,
  requestColumnsChange,
} = useTakeTabRent()

const handleSubmitWriteEvaluate = () => {
  closeDialog('writeRentEvaluateDialog')
  getList()
}

const handleSubmitWriteFeedback = () => {
  closeDialog('writeRentFeedbackDialog')
  getList()
}

watch(
  () => takeState.search.createByLists,
  (nVal) => {
    takeState.search.createByList =
      nVal?.length > 0 ? nVal.map((v) => v[v.length - 1]) : []
  },
)

onMounted(() => {
  takeState.search.demandId = props.demandId || null
  initEnums()
  initColumns()
  getList()
})
</script>

<template>
  <div class="take-tab-rent">
    <TableBox
      :total="takeState.total"
      :current="takeState.search.current"
      :size="takeState.search.size"
      :columns="columnList"
      content-padding="0"
      @ready="setMaxHeight"
      @currentChange="handleCurrentChange"
      @sizeChange="handleSizeChange"
      @columnsChange="requestColumnsChange"
      @refreshColumn="initColumns"
    >
      <template #header>
        <QueryBox @search="handleSearch" @reset="handleReset">
          <template #show>
            <QueryItem label="客源">
              <el-input
                v-model="takeState.search.guestInfo"
                placeholder="姓名和电话模糊查询"
              />
            </QueryItem>
            <QueryItem label="小区名称">
              <el-input
                v-model="takeState.search.villageName"
                placeholder="小区名称模糊搜索"
              />
            </QueryItem>
            <QueryItem label="带看经纪人">
              <PeopleSearch
                ref="peopleSearchRef"
                v-model="takeState.search.createByLists"
                multiple
              />
            </QueryItem>
            <QueryItem label="房主确认">
              <el-select
                v-model="takeState.search.landlordConfirm"
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option label="否" :value="0" />
                <el-option label="是" :value="1" />
              </el-select>
            </QueryItem>
            <QueryItem label="客户确认">
              <el-select
                v-model="takeState.search.guestConfirm"
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option label="否" :value="0" />
                <el-option label="是" :value="1" />
              </el-select>
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="房评">
              <el-select
                v-model="takeState.search.isHaveComment"
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option label="否" :value="0" />
                <el-option label="是" :value="1" />
              </el-select>
            </QueryItem>
            <QueryItem label="带看时间">
              <el-date-picker
                v-model="takeState.search.lookTime"
                type="daterange"
                unlink-panels
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                :shortcuts="shortcuts"
                size="default"
                format="YYYY/MM/DD"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <el-table
        ref="tableRef"
        border
        row-key="id"
        :data="takeState.tableData"
        :max-height="takeState.maxHeight"
      >
        <el-table-column type="selection" width="50" />
        <el-table-column
          v-for="item in columnList.filter((v) => v.flagShow === 1)"
          :key="item.fieldName"
          :prop="item.fieldName"
          :label="item.fieldValue"
          :min-width="item.width || 100"
        >
          <!-- 客源 -->
          <template v-if="item.fieldName === 'guestName'" #default="{ row }">
            <template v-if="row.butPcPerm?.includes(PERM.guest_detail)">
              <el-button
                link
                type="primary"
                @click="jumpQuery('customerDetail', { id: row.id })"
                >{{ row[item.fieldName] }}</el-button
              >
            </template>
            <template v-else>{{ row[item.fieldName] }}</template>
          </template>
          <!-- 小区：租赁二手详情 -->
          <template
            v-else-if="item.fieldName === 'villageName'"
            #default="{ row }"
          >
            <template v-if="row.butPcPerm?.includes(PERM.link_house_detail)">
              <el-button
                link
                type="primary"
                @click="jumpQuery('rentDetail', { id: row.id })"
                >{{ row[item.fieldName] }}</el-button
              >
            </template>
            <template v-else>{{ row[item.fieldName] }}</template>
          </template>
          <!-- 带看反馈 -->
          <template v-if="item.fieldName === 'lookRemark'" #default="{ row }">
            <div>{{ row[item.fieldName] }}</div>
            <div
              v-if="row.lookUrl"
              v-auth="[row.butPcPerm, PERM.take_img]"
              class="image-tip"
              @click="
                openDialog('ImageViewerDialog', {
                  url: row.lookUrl,
                })
              "
            >
              图
            </div>
          </template>
          <template v-else #default="{ row }">{{
            row[item.fieldName] || '-'
          }}</template>
        </el-table-column>
        <el-table-column
          label="操作"
          min-width="200"
          align="center"
          fixed="right"
        >
          <template #default="{ row }">
            <el-button
              v-auth="[row.butPcPerm, PERM.write_comment]"
              link
              type="primary"
              @click="openDialog('writeRentEvaluateDialog', row)"
              >写房评</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.write_feedback]"
              link
              type="primary"
              @click="openDialog('writeRentFeedbackDialog', row)"
              >填反馈</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.delete]"
              link
              type="primary"
              @click="handleDelete(row)"
              >删除</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </TableBox>

    <!-- 写房评 :guest-id="dialog.row?.guestId" -->
    <WriteRentEvaluateDialog
      v-if="dialog['writeRentEvaluateDialog']"
      :look-id="dialog.row?.id"
      :version="dialog.row?.version"
      :house-id="dialog.row?.houseId"
      :guest-id="dialog.row?.guestId"
      @close="closeDialog('writeRentEvaluateDialog')"
      @submit="handleSubmitWriteEvaluate"
    />

    <!-- 填反馈 -->
    <WriteRentFeedbackDialog
      v-if="dialog['writeRentFeedbackDialog']"
      :look-id="dialog.row?.id"
      :version="dialog.row?.version"
      :house-id="dialog.row?.houseId"
      @close="closeDialog('writeRentFeedbackDialog')"
      @submit="handleSubmitWriteFeedback"
    />

    <!-- 预览图片 -->
    <ImageViewerDialog
      v-if="dialog['ImageViewerDialog']"
      :imgList="[{ url: dialog.row.url }]"
      @close="closeDialog('ImageViewerDialog')"
    />
  </div>
</template>

<style lang="scss" scoped>
.image-tip {
  color: #409eff;
  &:hover {
    cursor: pointer;
  }
}
.take-tab-rent {
}
</style>
