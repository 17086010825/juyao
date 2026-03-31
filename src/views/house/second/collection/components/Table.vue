<!--
 * @Description: 房源收藏table
 * @Date: 2023-02-14 11:17:58
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-31 08:40:35
 * @FilePath: \juyao-business\src\views\house\second\collection\components\Table.vue
-->
<script lang="ts" setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import { delCollectionOfHouses } from '@/api/house/otherApi'
import useJump from '@/hook/useJump'
import { useCollectionStore } from '@/views/house/second/collection/store/useCollectionStore'
import { useDeleteStore } from '@/views/house/second/deleteRecord/store/useDeleteStore'
const { getTag } = useDeleteStore()
const { jumpQuery } = useJump()
const { collState, getList } = useCollectionStore()
const props = defineProps({
  maxHeight: String,
  tableData: Array,
})
const cancelCollection = (row) => {
  ElMessageBox.confirm('是否确认取消收藏?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    delCollectionOfHouses(row.houseSecondFavoriteId, row.version).then(() => {
      ElMessage.success('取消收藏成功')
      getList()
    })
  })
}
</script>
<template>
  <div>
    <el-table :data="tableData" :style="{ height: maxHeight + 'px' }">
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
          <div
            class="village-name"
            @click="jumpQuery('secondHandDetail', { id: row.secondId })"
          >
            {{ row.nameVillage }}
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
        prop="priceSell"
        label="总价/万"
        sortable
        min-width="120"
        show-overflow-tooltip
      />
      <el-table-column
        prop="buildArea"
        label=" 面积/㎡"
        sortable
        min-width="100"
      />
      <el-table-column prop="toku" label="户室" sortable min-width="150" />
      <el-table-column
        prop="priceAverage"
        label="单价 元/㎡"
        sortable
        min-width="160"
      />
      <el-table-column label="朝向" prop="directionName" min-width="110" />
      <el-table-column label="装修" prop="fitUpName" min-width="110" />
      <el-table-column min-width="100" prop="houseStateName" label="房源状态" />

      <el-table-column
        prop="name"
        align="left"
        label="操作"
        min-width="220"
        fixed="right"
      >
        <template #default="{ row }">
          <!-- 只有收费类型是'现金'的才有收费、审核、反审核 -->
          <!-- v-auth="[row.butPcPerm, PERM.flow_reject]" -->
          <el-button link type="primary" @click="cancelCollection(row)"
            >取消收藏</el-button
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

.village-name {
  font-weight: bold;
  cursor: pointer;
}

.tag-box {
  display: flex;

  .delete-tag {
    margin-right: 5px;
  }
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
