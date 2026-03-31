<script lang="ts" setup>
import useEnum from '@/hook/useEnum'
import useJump from '@/hook/useJump'
import { PERM } from '@/directives/permission/Perm'
import { useDeleteStore } from '@/views/house/second/deleteRecord/store/useDeleteStore'
import { useCollectionStore } from '@/views/house/rent/collection/store/useCollectionStore'

const { jumpQuery } = useJump()
const {
  collState,
  page,
  handleCurrentChange,
  sizeChange,
  onSearch,
  onReset,
  getList,
  cancelCollection,
} = useCollectionStore()
const { getTag } = useDeleteStore()

const { initEnum, enumMap } = useEnum()

initEnum()
getList()
</script>
<template>
  <TableBox
    :loading="collState.loading"
    :total="collState.total"
    :current="page.current"
    :size="page.size"
    @currentChange="handleCurrentChange"
    @sizeChange="sizeChange"
  >
    <template #header>
      <QueryBox
        :has-more="true"
        :has-add="false"
        @search="onSearch"
        @reset="onReset"
      >
        <template #show>
          <QueryItem label="区域选择">
            <AreaSearch
              v-model="collState.listQuery.expectAreaCodes"
              input-width="200px"
              multiple
            />
          </QueryItem>
          <QueryItem label="小区名称">
            <el-input
              v-model="collState.listQuery.villageName"
              placeholder="请输入小区名称"
            />
          </QueryItem>
          <QueryItem label="房源编号">
            <el-input
              v-model="collState.listQuery.codeDeal"
              placeholder="请输入房源编号"
            />
          </QueryItem>
          <QueryItem label="房源状态">
            <el-select
              v-model="collState.listQuery.houseStateTypes"
              style="width: 100%"
              multiple
              placeholder="请选择房源状态"
            >
              <el-option
                v-for="item in enumMap['HouseStateEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
        </template>
      </QueryBox>
    </template>

    <template #default="{ maxHeight }">
      <el-table
        :data="collState.tableData"
        :style="{ height: maxHeight + 'px' }"
      >
        <el-table-column
          prop="coverUrl"
          label="房源图"
          min-width="150"
          fixed="left"
        >
          <template #default="{ row }">
            <div class="house-img">
              <!-- v-if="row.goodHouse" -->
              <div class="good-house">优质好房</div>
              <el-image
                :preview-teleported="true"
                style="width: 100px; height: 100px"
                :src="row.coverUrl"
                :preview-src-list="[row.coverUrl]"
                fit="cover"
              />
            </div>
            <!-- goodHouse -->
          </template>
        </el-table-column>
        <el-table-column
          prop="nameVillage"
          label="小区名称"
          min-width="250"
          fixed="left"
        >
          <template #default="{ row }">
            <div class="village-name">
              <template v-if="row.butPcPerm?.includes(PERM.link_house_detail)">
                <el-button
                  link
                  type="primary"
                  @click="jumpQuery('rentDetail', { id: row.id })"
                >
                  <span class="house-title">{{ row.nameVillage }}</span>
                </el-button>
              </template>
              <template v-else>{{ row.nameVillage }}</template>
            </div>
            <div>
              <span>{{ row.area }}</span>
              <span style="marginleft: 10px">{{ row.codeDeal }}</span>
            </div>
            <div class="tag-box">
              <el-tag
                class="delete-tag ml-2"
                v-for="tag in getTag(row.houseTagName)"
                :key="tag"
                type="danger"
              >
                {{ tag }}
              </el-tag>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          prop="monthRent"
          label="月租金/元"
          sortable
          min-width="120"
        />
        <el-table-column
          prop="buildArea"
          label=" 面积/㎡"
          sortable
          min-width="100"
        />
        <el-table-column prop="toku" label="户室" sortable min-width="150" />
        <el-table-column
          prop="payPeriodName"
          label="付款周期"
          sortable
          min-width="160"
        />
        <el-table-column label="朝向" prop="directionName" min-width="110" />
        <el-table-column label="装修" prop="fitUpName" min-width="110" />
        <el-table-column
          min-width="100"
          prop="houseStateName"
          label="房源状态"
        />

        <el-table-column
          prop="name"
          align="left"
          label="操作"
          min-width="220"
          fixed="right"
        >
          <template #default="{ row }">
            <el-button link type="primary" @click="cancelCollection(row)"
              >取消收藏</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </template>
  </TableBox>
</template>
<style lang="scss" scoped>
.house-title {
  font-weight: bold;
  color: #1f2329;
  font-size: 17px;
}
.house-img {
  position: relative;

  .good-house {
    padding: 2px;
    background: red;
    width: 62px;
    color: #fff;
    position: absolute;
    z-index: 99;
  }
}
</style>
