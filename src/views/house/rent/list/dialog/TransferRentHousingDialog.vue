<!--
 * @Description: 租赁房源 转移房源
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-06 15:13:05
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-17 18:18:13
 * @FilePath: \juyao-business\src\views\house\rent\list\dialog\TransferSecondHousingDialog.vue
-->
<script setup lang="ts">
import { isLoading as loading } from '@/utils/http'
import useJump from '@/hook/useJump'
import useDialog from '@/hook/useDialog'
import useTransferRentHousingDialog from '@/views/house/rent/list/hook/useTransferRentHousingDialog'
import SelectTransferPeopleDialog from '@/views/house/rent/list/dialog/SelectTransferPeopleDialog.vue'

const coverUrl =
  'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg'
const emits = defineEmits(['close', 'submit'])

const { jumpQuery } = useJump()
const { dialog, openDialog, closeDialog, handleDialogSubmit } = useDialog()
const {
  closeTransferSecondHousingDialog,
  enumMap,
  transferDialogState,
  setMaxHeight,
  initEnums,
  getList,
  handleSearch,
  handleReset,
  handleSelect,
  handleCurrentChange,
  handleSizeChange,
  formatHouseTags,
} = useTransferRentHousingDialog()

// 格式化区域检索参数
watch(
  () => transferDialogState.search.area,
  () => {
    const villageCodes = []
    const areaCodes = []
    const regionCodes = []
    transferDialogState.search.area.forEach((v) => {
      if (v.length === 3) {
        villageCodes.push(v[v.length - 1])
      }
      if (v.length === 2) {
        areaCodes.push(v[v.length - 1])
      }
      if (v.length === 1) {
        regionCodes.push(v[v.length - 1])
      }
    })
    // 区域-行政区
    transferDialogState.search.regionCodes = regionCodes

    // 区域-商圈
    transferDialogState.search.areaCodes = areaCodes

    // 区域-小区
    transferDialogState.search.villageCodes = villageCodes
  },
)

// 格式化角色房源检索
watch(
  () => transferDialogState.search.peopleUserIds,
  (nVal) => {
    transferDialogState.search.peopleUserId =
      nVal?.length > 0 ? nVal[nVal.length - 1] : null
  },
)

// 勾选的房源中是否存在私盘
const hasPrivate = computed(() => {
  return transferDialogState.checkedList?.some((v) => v.ifPublic === 1)
})

const init = () => {
  getList()
}

init()
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      width="1260px"
      draggable
      title="房源转移"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeTransferSecondHousingDialog(emits)
        }
      "
    >
      <TableBox
        :total="transferDialogState.total"
        :current="transferDialogState.search.current"
        :size="transferDialogState.search.size"
        content-padding="0"
        :show-toolbar="true"
        :show-setting="false"
        @ready="setMaxHeight"
        @currentChange="handleCurrentChange"
        @sizeChange="handleSizeChange"
      >
        <template #header>
          <QueryBox
            has-add
            add-name="选择转移人"
            add-perm-name="unlimited"
            :add-disabled="transferDialogState.checkedList?.length === 0"
            @add="openDialog('SelectTransferPeopleDialog')"
            @search="handleSearch"
            @reset="handleReset"
          >
            <template #show>
              <QueryItem label="区域选择" label-width="70">
                <AreaSearch
                  v-model="transferDialogState.search.area"
                  multiple
                  input-width="200px"
                />
              </QueryItem>
              <QueryItem label="小区名称" label-width="70">
                <el-input
                  v-model.trim="transferDialogState.search.villageName"
                  placeholder="请输入小区名称"
                />
              </QueryItem>
              <QueryItem label="座栋名称" label-width="70">
                <el-input
                  v-model.trim="transferDialogState.search.tungName"
                  placeholder="栋"
                />
                <el-input
                  v-model.trim="transferDialogState.search.unitName"
                  placeholder="单元"
                />
                <el-input
                  v-model.trim="transferDialogState.search.houseName"
                  placeholder="房号"
                />
              </QueryItem>
              <QueryItem label="房源编号" label-width="70">
                <el-input
                  v-model.trim="transferDialogState.search.codeDeal"
                  placeholder="请输入房源编号"
                />
              </QueryItem>
              <QueryItem label="角色房源" label-width="70">
                <el-select
                  v-model="transferDialogState.search.peopleType"
                  placeholder="请选择"
                  filterable
                  class="jy-mixin-select"
                >
                  <el-option
                    v-for="item in enumMap['LeaseRelatedPeopleEnum']"
                    :key="item.code"
                    :label="item.label"
                    :value="item.code"
                  />
                </el-select>
                <el-input
                  v-model.trim="transferDialogState.search.peopleUserIds"
                  placeholder="请输入"
                />
              </QueryItem>
            </template>
          </QueryBox>
        </template>
        <template #toolbarLeft>
          <div>
            <span>已选择</span>
            <strong class="jy-font-color-red">{{
              transferDialogState.checkedList?.length || 0
            }}</strong>
            <span>条</span>
          </div>
        </template>
        <template #toolbarRight>
          <span class="jy-font-color-red">提示:私盘转移成功后将自动公盘</span>
        </template>
        <el-table
          ref="tableRef"
          border
          row-key="id"
          :data="transferDialogState.tableData"
          :max-height="500"
          @select="handleSelect"
        >
          <el-table-column type="selection" width="50" />
          <el-table-column prop="coverUrl" label="房源图" min-width="130">
            <template #default="{ row }">
              <el-image
                style="width: 130px; height: 80px"
                :src="row.coverUrl || coverUrl"
                fit="contain"
              />
            </template>
          </el-table-column>
          <el-table-column prop="nameVillage" label="小区名称" min-width="260">
            <template #default="{ row }">
              <div>
                <el-button
                  link
                  type="primary"
                  @click="
                    jumpQuery('secondHandDetail', {
                      id: row.id,
                      codeDeal: row.codeDeal,
                    })
                  "
                >
                  <span class="house-title">{{ row.nameVillage }}</span>
                </el-button>
                <div class="house-area-box">
                  <span class="house-area-item">{{ row.area }}</span>
                  <span class="house-area-item jy-padding-l10">{{
                    row.codeDeal
                  }}</span>
                </div>
                <div class="house-tag-box">
                  <span v-if="row.goodHouse" class="jy-bg-red-white"
                    >优质好房</span
                  >
                  <span
                    v-for="(item, i) in formatHouseTags(row.houseTagName)"
                    :key="i"
                    class="jy-bg-white-orange"
                    >{{ item }}</span
                  >
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="priceSell" label="总价(万)" min-width="100" />
          <el-table-column prop="buildArea" label="面积(㎡)" min-width="80" />
          <el-table-column prop="toku" label="户室" min-width="160" />
          <el-table-column
            prop="priceAverage"
            label="单元(元/㎡)"
            min-width="100"
          />
          <el-table-column prop="directionName" label="朝向" min-width="80" />
          <el-table-column prop="fitUpName" label="装修" min-width="80" />
          <el-table-column
            prop="houseStateName"
            label="房源状态"
            min-width="100"
          />
          <el-table-column
            prop="accendantUserName"
            label="维护人"
            min-width="100"
          />
        </el-table>
      </TableBox>
    </el-dialog>

    <!-- 选择房源接收人 -->
    <SelectTransferPeopleDialog
      v-if="dialog[`SelectTransferPeopleDialog`]"
      :second-ids="transferDialogState.checkedList"
      :has-private="hasPrivate"
      @close="closeDialog('SelectTransferPeopleDialog')"
      @submit="handleDialogSubmit('SelectTransferPeopleDialog', emits)"
    />
  </div>
</template>

<style lang="scss" scoped>
:deep(.el-dialog__body) {
  padding-top: 0;
  padding-bottom: 0;
}

.house-title {
  font-weight: bold;
  color: #1f2329;
  font-size: 17px;
}

.house-area-box {
  height: 24px;
  line-height: 22px;

  .house-area-item {
    color: #b6babf;
  }
}

.house-tag-box {
  display: flex;
  gap: 6px;
  height: 24px;
  line-height: 20px;
}
</style>
