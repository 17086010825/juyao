<!--
 * @Author: dongyu
 * @Date: 2023-03-01 16:10:23
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-03-28 13:10:20
 * @Description: 选择房源
-->

<script lang="ts" setup>
import { reactive } from 'vue'
import { useList } from '@/hook/useTable/useList'
import { tradeLimitQuerySecondHouses } from '@/api/trade/limit'
import useEnum from '@/hook/useEnum'

const emits = defineEmits(['close', 'complete'])
const listQuery = reactive({
  secondCode: '',
})
const { initEnum, enumMap } = useEnum()
const { total, list, pageQuery, onSearch, onReset, currentChange, sizeChange } =
  useList(tradeLimitQuerySecondHouses, listQuery)
function onClose() {
  emits('close')
}
function onComplete(row) {
  emits('complete', row)
  emits('close')
}
onSearch()
initEnum()
</script>

<template>
  <el-dialog
    width="1100px"
    top="30px"
    title="选择房源"
    :model-value="true"
    :before-close="onClose"
  >
    <TableBox
      :show-setting="false"
      :total="total"
      :current="pageQuery.current"
      :size="pageQuery.size"
      @current-change="currentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox :has-more="false" @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem width-percent="25%">
              <el-input v-model="listQuery.secondCode" placeholder="房源编号" />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default>
        <el-table maxHeight="500px" :data="list" @row-click="onComplete">
          <el-table-column label="房源图" prop="coverUrl">
            <template #default="{ row }">
              <el-image
                :src="row.coverUrl"
                :preview-src-list="[row.coverUrl]"
                preview-teleported
              />
            </template>
          </el-table-column>
          <el-table-column label="小区名称" min-width="120px">
            <template #default="{ row }">
              <div class="village-box">
                <div class="village-box-title">{{ row.villageName }}</div>
                <div class="flex justify-between">
                  <div class="village-box-desc">
                    {{ row.codeVillage }}
                  </div>
                  <div class="mr-20px">{{ row.priceSell }}</div>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="面积/m²" min-width="80px" prop="buildArea" />
          <el-table-column label="户室" min-width="80px" prop="toku">
            <template #default="{ row }">
              {{ row.numBedroom }}室{{ row.numLivingRoom }}厅{{
                row.numKitchen
              }}厨{{ row.numRestRoom }}卫{{ row.numBalcony }}阳台
            </template>
          </el-table-column>
          <el-table-column label="楼层" prop="floor">
            <template #default="{ row }">
              {{ row.floor }}/{{ row.maxFloor }}
            </template>
          </el-table-column>
          <el-table-column
            label="朝向"
            prop="direction"
            :formatter="
              (data) =>
                enumMap['DicEnum.ORIENTATION_TYPE']?.find(
                  (e) => e.code === data.direction,
                )?.label
            "
          />
          <el-table-column
            label="用途"
            prop="purpose"
            :formatter="
              (data) =>
                enumMap['HousePurposeEnum']?.find(
                  (e) => e.code === data.purpose,
                )?.label
            "
          />
        </el-table>
      </template>
    </TableBox>
  </el-dialog>
</template>

<style lang="scss" scoped>
:deep(.show-operation-box) {
  width: 25% !important;
  > div {
    padding: 0 !important;
    display: flex;
    justify-content: flex-end;
  }
}
:deep(.query-item) {
  padding-left: 24px;
  &:nth-of-type(4n + 1) {
    padding-left: 0;
  }
}
.village-box {
  .village-box-title {
    height: 22px;
    font-size: 18px;
    font-family: PingFangSC-Semibold, PingFang SC;
    font-weight: 600;
    color: #1f2329;
    line-height: 22px;
  }
  .village-box-desc {
    margin: 6px 0;
    height: 22px;
    font-size: 14px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #b6babf;
    line-height: 22px;
  }
  .tip {
    flex-shrink: 0;
    width: 60px;
    height: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #ff3947;
    border-radius: 2px;
    font-size: 12px;
    font-family: PingFangSC-Regular, PingFang SC;
    color: #f6f9ff;
  }
  .icon {
    margin-left: 10px;
    padding: 0px 6px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: rgba(244, 77, 3, 0.1);
    border-radius: 2px;
    font-size: 12px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #f44d03;
  }
}
</style>
