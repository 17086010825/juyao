<!--
 * @Description: 工种人工配置
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-07 13:38:59
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-10-11 15:12:21
-->
<template>
  <div v-loading="loading" class="main-material">
    <!-- 左侧树 -->
    <div class="menu-wrap">
      <ul class="tree">
        <li class="level-item">
          <div class="name" style="font-weight: 700">工种</div>
          <!-- 0:本级不可以新增; 1:本级可以新增 -->
          <!-- 1-工种; 2-包/不包料; 3:人工栏目单位; 4:人工栏目详情 -->
          <el-link v-if="treeData.treeType === 1" type="primary" @click="editTree('add', { pid: 0, tier: 1 })"
            >新增</el-link
          >
        </li>
        <li
          v-for="item in treeList"
          :key="item.id"
          class="level-item"
          :class="{
            'tree-active': item.id === treeChecked.id,
            'disabled-cursor': !item.flagValid,
          }"
          @click="onTreeClick(item)"
        >
          <div class="name">{{ item.name }}</div>
          <template v-if="treeData.treeType === 1">
            <el-popover popper-class="popper-wrap-auto" placement="bottom-start" trigger="click">
              <el-link type="primary" class="hz-mr16" @click="editTree('edit', item)">修改</el-link>
              <!-- 存在子节点不能删除 -->
              <el-link type="danger" @click="changeTreeStatus(item)">变更状态</el-link>
              <template #reference>
                <el-link class="edit" type="primary" @click.stop>操作</el-link>
              </template>
            </el-popover>
          </template>
        </li>
      </ul>
    </div>

    <!-- 列表数据 -->
    <div class="content">
      <div class="content-tab">
        <el-tabs
          v-model="activeTab"
          type="border-card"
          :class="{
            'include-cursor-disabled': includeUnable,
            'exclude-cursor-disabled': excludeUnable,
          }"
        >
          <el-tab-pane label="包料" name="0" />
          <el-tab-pane label="不包料" name="1" />
        </el-tabs>
      </div>

      <TableBox :current="listQuery.current" :pagination="false">
        <template #header>
          <QueryBox :has-more="false" @search="getList" @reset="onReset">
            <template #show>
              <QueryItem label="搜索名称" width-percent="50%">
                <el-input v-model="listQuery.name" placeholder="请输入名称" />
              </QueryItem>
            </template>
            <template #addBtn>
              <el-button type="success" @click="editWorkerCost('add', { pid: listQuery.pid, tier: 3 })">新增</el-button>
            </template>
          </QueryBox>
        </template>
        <template #default="{ maxHeight }">
          <div id="table-id" ref="tableRef">
            <el-table border :data="tableData" :max-height="maxHeight" :span-method="objectSpanMethod">
              <el-table-column label="序号" width="70" type="index" />
              <el-table-column prop="unit" min-width="100" label="单位" class-name="column-span" />
              <el-table-column prop="name" label="名称" min-width="100" show-overflow-tooltip />
              <el-table-column prop="name" label="参考金额" min-width="120">
                <template #default="{ row }">
                  {{ row.specification || '-' }}
                </template>
              </el-table-column>
              <el-table-column prop="unit" label="备注" min-width="140" align="center" />
              <el-table-column prop="flagValid" min-width="100" label="状态" class-name="column-span">
                <template #default="{ row }">
                  <el-switch
                    active-color="#13ce66"
                    inactive-color="#FF3838"
                    :width="60"
                    :model-value="!!row.flagValid"
                    :active-text="row.flagValid === 1 ? '启用' : '禁用'"
                    @change="changeWorkerStatus(row)"
                  />
                </template>
              </el-table-column>
              <el-table-column fixed="right" align="center" label="操作" min-width="100" class-name="column-span">
                <template #default="{ row }">
                  <div class="hz-btn-text-box">
                    <el-link
                      v-if="validateAuth(row.buttonType, 256)"
                      type="primary"
                      class="hz-mr8"
                      @click="editWorkerCost('edit', row)"
                      >修改</el-link
                    >
                  </div>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </template>
      </TableBox>
    </div>

    <!-- 新增&&修改 工种 -->
    <WorkerTreeDialogVue
      v-if="workerTreeDialog"
      :type="dialogType"
      :data="dialogData"
      @determine=";(workerTreeDialog = false), initTree()"
      @cancel="workerTreeDialog = false"
    />

    <!-- 新增&&修改 人工费配置 -->
    <WorkerCostDialogVue
      v-if="workerCostDialog"
      :type="dialogType"
      :data="dialogData"
      @determine=";(workerCostDialog = false), getList()"
      @cancel="workerCostDialog = false"
    />

    <!--  -->
    <WorkerTreeStatusDialogVue
      v-if="workerTreeStatusDialog"
      :type="dialogType"
      :data="dialogData"
      @determine=";(workerTreeStatusDialog = false), initTree()"
      @cancel="workerTreeStatusDialog = false"
    />
  </div>
</template>

<script lang="ts" setup>
import WorkerTreeDialogVue from './dialog/WorkerTreeStatusDialog.vue'
import WorkerCostDialogVue from './dialog/WorkerCostDialog.vue'
import WorkerTreeStatusDialogVue from './dialog/WorkerTreeDialog.vue'
import { isLoading as loading } from '@/utils/http'
import { useScopeConfigure } from './hooks/useScopeConfigure'

const {
  state,
  treeList,
  includeUnable,
  excludeUnable,

  getList,
  initTree,
  onTreeClick,
  editTree,
  changeTreeStatus,
  editWorkerCost,
  changeWorkerStatus,
  objectSpanMethod,
  onReset,
  pageChange,
  sizeChange,
  validateAuth,
} = useScopeConfigure()

const {
  isFolded,
  listQuery,
  tableData,
  total,
  treeData,
  treeChecked,
  wrapId,
  unWrapId,
  activeTab,
  searchEnum,
  workerCostDialog,
  workerTreeDialog,
  workerTreeStatusDialog,
  dialogType,
  dialogData,
} = toRefs(state)

watch(
  () => state.listQuery.pid,
  (val) => {
    if (val) {
      getList()
    }
  }
)
watch(
  () => state.activeTab,
  (val) => {
    if (val) {
      const subordinateList = state.treeChecked.subordinateList || []
      state.listQuery.pid = (subordinateList[val] || {}).id
    }
  }
)
</script>

<style scoped lang="scss">
.main-material {
  display: grid;
  grid-template-columns: 260px 1fr;
  grid-gap: 10px;
  .menu-wrap {
    height: 100%;
    border: 1px solid #d0d6df;
    box-shadow: 0 -2px 8px 2px rgba(31, 35, 41, 0.39);
    .tree {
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
        &.tree-active {
          background-color: #fff;
        }
      }
      .disabled-cursor {
        color: #c0c4cc;
        cursor: not-allowed !important;
      }
    }
  }
  .content {
    .content-tab {
      margin-bottom: 10px;
    }
  }
}

:deep() {
  .query-box {
    margin-bottom: 0 !important;
  }
  .table-box {
    .footer {
      padding-right: 40px;
      justify-content: flex-end;
      line-height: 24px;
    }
  }
  .image-error {
    width: 32px;
    height: 32px;
    background: url(~@/assets/url.png) center center;
  }
  .include-cursor-disabled .el-tabs__item:first-child {
    color: #c0c4cc !important;
    cursor: not-allowed !important;
  }
  .exclude-cursor-disabled .el-tabs__item:last-child {
    color: #c0c4cc !important;
    cursor: not-allowed !important;
  }
  .el-switch__label.is-active {
    margin-left: 0;
    position: relative;
    left: -50px;
    color: #fff;
  }
  .el-switch__label--right {
    margin-left: 0;
    position: relative;
    left: -36px;
    color: #fff;
  }
  .column-span {
    text-align: center !important;
    vertical-align: middle !important;
  }
}
</style>
