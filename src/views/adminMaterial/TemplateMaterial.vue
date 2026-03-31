<!--
 * @Description: 主材/轻辅物料管理模板
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-05 10:32:05
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-09-08 16:27:07
-->
<template>
  <div v-loading="loading" class="main-material" :class="isFolded ? 'is-folded' : ''">
    <div ref="menuWrap" class="menu-wrap" :style="{ height: leftMaxHeight + 'px' }">
      <!-- 主材类别(一级菜单) -->
      <ul class="tree-level-1">
        <li class="level-item">
          <div class="name" style="font-weight: 700">{{ pageType ? '主材' : '轻辅' }}类别</div>
          <el-link
            v-if="firstLevelData.treeType === 1"
            type="primary"
            @click="onEditTree('firstAdd', { pid: pageType ? 1 : 2, tier: 2 })"
          >
            新增
          </el-link>
        </li>
        <li
          v-for="item in firstLevelList"
          :key="item.id"
          :class="item.id === firstLevelChecked.id ? 'first-tree-active' : ''"
          class="level-item"
          @click="onFirstLevelClick(item)"
        >
          <div class="name">{{ item.name }}</div>
          <template v-if="firstLevelData.treeType === 1">
            <el-popover popper-class="popper-wrap-auto" placement="bottom-start" trigger="click">
              <el-link type="primary" class="hz-mr16" @click="onEditTree('firstEdit', item)"> 修改 </el-link>
              <!-- 存在子节点不能删除 -->
              <el-link type="danger" @click="onDeleteTree('firstDelete', item)"> 删除 </el-link>
              <template #reference>
                <el-link class="edit" type="primary" @click.stop> 操作 </el-link>
              </template>
            </el-popover>
          </template>
        </li>
      </ul>

      <!-- 二级菜单 -->
      <ul v-if="firstLevelChecked.name" class="tree-level-2">
        <li class="level-item">
          <div class="hz-font-weight">{{ firstLevelChecked.name }}</div>
          <el-link
            v-if="secondLevelData.treeType === 1"
            type="primary"
            @click="onEditTree('secondAdd', { pid: firstLevelChecked.id, tier: 3 })"
          >
            新增
          </el-link>
        </li>
        <li
          v-for="item in secondLevelList"
          :key="item.id"
          class="level-item"
          :class="item.id === secondLevelChecked.id ? 'second-tree-active' : ''"
          @click="onSecondLevelClick(item)"
        >
          <div class="name">{{ item.name }}</div>
          <template v-if="secondLevelData.treeType === 1">
            <el-popover popper-class="popper-wrap-auto" placement="bottom-start" trigger="click">
              <el-link type="primary" class="hz-mr16" @click="onEditTree('secondEdit', item)"> 修改 </el-link>
              <el-link type="danger" @click="onDeleteTree('secondDelete', item)"> 删除 </el-link>
              <template #reference>
                <el-link class="edit" type="primary" @click.stop> 操作 </el-link>
              </template>
            </el-popover>
          </template>
        </li>
      </ul>
    </div>
    <!-- 主材/轻辅数据 -->
    <div class="content-wrap">
      <div class="fold-bar" @click="isFolded = !isFolded">
        <i class="fold-icon" :class="isFolded ? 'el-icon-caret-right' : 'el-icon-caret-left'" />
      </div>
      <div class="right-list">
        <TableBox
          :total="total"
          :size="listQuery.size"
          :current="listQuery.current"
          :has-header="false"
          @current-change="pageChange"
          @size-change="sizeChange"
        >
          <template #header>
            <QueryBox class="search-form" :has-more="false" @search="getList" @reset="onReset">
              <template #show>
                <QueryItem label="搜索类型" width-percent="50%">
                  <MultipleSelect
                    ref="multipleSelectRef"
                    :form="listQuery"
                    :enums="searchEnum"
                    @type-change="
                      (data) => {
                        listQuery[data.key] = data.value
                      }
                    "
                  />
                </QueryItem>
              </template>
              <template #addBtn>
                <el-button
                  :disabled="!secondLevelChecked.id"
                  type="success"
                  @click="onEditGoods('add', { pid: secondLevelChecked.id, tier: 4 })"
                >
                  新增
                </el-button>
              </template>
            </QueryBox>
          </template>
          <template #default="{ maxHeight }">
            <div id="table-id">
              <el-table :data="tableData" :max-height="maxHeight">
                <el-table-column label="序号" width="70" type="index" />
                <el-table-column prop="code" min-width="140" label="编码" />
                <el-table-column prop="name" label="名称" min-width="100" show-overflow-tooltip />
                <el-table-column prop="name" label="规格" min-width="80">
                  <template #default="{ row }">
                    {{ row.specification || '-' }}
                  </template>
                </el-table-column>
                <el-table-column prop="name" label="图片" min-width="60">
                  <template #default="{ row }">
                    <div class="demo-image__preview">
                      <el-image
                        v-if="row.urlContent"
                        :preview-teleported="true"
                        style="height: 32px"
                        :src="row.urlContent"
                        :preview-src-list="[row.urlContent]"
                        :lazy="true"
                      >
                        <template #error>
                          <div class="image-error" />
                        </template>
                      </el-image>
                      <div v-else>-</div>
                    </div>
                  </template>
                </el-table-column>
                <el-table-column prop="unit" label="单位" min-width="80" />
                <el-table-column prop="price" label="单价" min-width="80" align="right">
                  <template #default="scope">
                    {{ toFixedTwo(scope.row.price) }}
                  </template>
                </el-table-column>
                <el-table-column prop="supplierName" label="供应商" min-width="100" />
                <el-table-column prop="brand" label="品牌" min-width="100" />
                <el-table-column v-if="props.pageType" prop="styleName" label="风格" min-width="100" />
                <el-table-column prop="phone" label="电话" min-width="120" />
                <el-table-column prop="site" label="地址" min-width="100" show-overflow-tooltip />
                <el-table-column prop="flagValid" min-width="80" label="是否启用">
                  <template #default="{ row }">
                    <DotStatus :options="{ 0: 'fail', 1: 'complete' }" :status="row.flagValid">
                      {{ row.flagValid ? '是' : '否' }}
                    </DotStatus>
                  </template>
                </el-table-column>

                <el-table-column
                  v-if="!props.pageType"
                  prop="upTypeName"
                  min-width="100"
                  label="有无上楼费"
                  align="center"
                />
                <el-table-column v-if="!props.pageType" prop="upElevator" min-width="80" label="电梯费用" align="right">
                  <template #default="scope">
                    {{ toFixedTwo(scope.row.upElevator) }}
                  </template>
                </el-table-column>
                <el-table-column v-if="!props.pageType" prop="upStairs" min-width="80" label="楼梯费用" align="right">
                  <template #default="scope">
                    {{ toFixedTwo(scope.row.upStairs) }}
                  </template>
                </el-table-column>

                <el-table-column fixed="right" align="center" label="操作" min-width="140">
                  <template #default="{ row }">
                    <div class="hz-btn-text-box">
                      <el-link
                        v-if="validateAuth(row.buttonType, 256)"
                        type="primary"
                        class="hz-mr8"
                        @click="onEditGoods('edit', row)"
                      >
                        修改
                      </el-link>
                      <el-link
                        v-if="validateAuth(row.buttonType, 512)"
                        type="danger"
                        class="hz-mr8"
                        @click="onRevoke(row)"
                      >
                        撤销修改
                      </el-link>
                    </div>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </template>
        </TableBox>
      </div>
    </div>

    <!-- 新增&&修改主材类别 -->
    <EditMaterialDialogVue
      v-if="editMaterialDialog"
      :type="dialogType"
      :data="dialogData"
      @determine="editTreeDetermine"
      @cancel="editMaterialDialog = false"
    />

    <!-- 新增&&修改主材信息 -->
    <EditGoodsDialogVue
      v-if="editGoodsDialog"
      goods-type="material"
      :type="dialogType"
      :data="dialogData"
      @determine=";(editGoodsDialog = false), getList()"
      @cancel="editGoodsDialog = false"
    />
  </div>
</template>

<script lang="ts" setup>
import { toFixedTwo } from '@/utils/utils'
import { isLoading as loading } from '@/utils/http'
import { useMaterialAdmin } from './hooks/useMaterialAdmin'
import { useUI } from './hooks/useUI'

import { DotStatus } from '@hz_org/hz-library'
import MultipleSelect from '@/views/adminMaterial/dialog/MultipleSelect.vue'
import EditMaterialDialogVue from '@/views/adminMaterial/dialog/EditMaterialDialog.vue'
import EditGoodsDialogVue from '@/views/adminMaterial/dialog/EditGoodsDialog.vue'

const props = defineProps({
  // 页面类型 主材true/轻辅false
  pageType: {
    type: Boolean,
    default: true,
  },
})

const menuWrap = ref()
const multipleSelectRef = ref()
const onReset = () => {
  reset()
  multipleSelectRef.value?.clear()
}
const {
  state,
  firstLevelList,
  secondLevelList,
  // methods
  getList,
  onFirstLevelClick,
  onSecondLevelClick,
  onEditTree,
  editTreeDetermine,
  onEditGoods,
  onDeleteTree,
  onRevoke,
  onReset: reset,
  pageChange,
  sizeChange,
  validateAuth,
  initialize,
} = useMaterialAdmin(props.pageType)
const { state: UIState } = useUI(menuWrap)

const {
  tableData,
  total,
  listQuery,
  firstLevelData,
  secondLevelData,
  firstLevelChecked,
  secondLevelChecked,
  editGoodsDialog,
  editMaterialDialog,
  dialogType,
  dialogData,
} = toRefs(state)

const { leftMaxHeight, searchEnum, isFolded } = toRefs(UIState)

// 监听pid刷新列表 （暂时不知道为什么加这个 迁移过来的）
watch(
  () => state.listQuery.pid,
  (val) => {
    if (val) {
      getList()
    }
  }
)

onMounted(() => {
  initialize()
})
</script>

<style scoped lang="scss">
.main-material {
  display: grid;
  grid-template-columns: 30% 70%;
  grid-gap: 10px;
  .menu-wrap {
    overflow-y: auto;
    border: 1px solid #d0d6df;
    display: grid;
    grid-template-columns: 1fr 1fr;
    box-shadow: 0 -2px 8px 2px rgba(31, 35, 41, 0.39);

    .tree-level-1,
    .tree-level-2 {
      margin: 0;
      padding: 0;
      background-color: #e4ecfc;
      border-right: 1px solid #d0d6df;
      .level-item {
        list-style: none;
        display: flex;
        justify-content: space-between;
        padding: 0 20px;
        height: 50px;
        line-height: 50px;
        color: #191d26;
        font-family: PingFangSC-Regular, PingFang SC;
        font-size: 14px;
        border-bottom: 1px solid rgba(216, 222, 230, 0.83);
        cursor: pointer;
        &.first-tree-active {
          background-color: #fff;
        }
        &.second-tree-active {
          background-color: #e4ecfc;
        }
      }
    }
    .tree-level-2 {
      background-color: #fff;
    }
  }
}

.content-wrap {
  display: flex;
  background: #fff;
  z-index: 1;
  box-shadow: -2px 2px 6px #ccc;
}
.fold-bar {
  width: 16px;
  height: 100%;
  background: #e4ecfc;
  display: flex;
  justify-content: center;
  align-items: center;
  border-left: 1px solid #c0c4cc;
  border-top: 1px solid #ccc;
  border-bottom: 1px solid #ccc;
  &:hover {
    cursor: pointer;
  }
  .fold-icon {
    color: #2e65e6;
  }
}
.is-folded {
  grid-gap: 0px;
  grid-template-columns: 0 100%;
}
.right-list {
  width: 100%;
}
.demo-image__preview {
  height: 32px;
}

:deep(.table-box) {
  .footer {
    padding-right: 20px;
    justify-content: flex-end;
    line-height: 24px;
  }
}
.image-error {
  width: 32px;
  height: 32px;
  background: url(~@/assets/url.png) center center;
}
</style>
