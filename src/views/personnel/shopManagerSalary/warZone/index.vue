<!--
 * @Author: bowen
 * @Date: 2023-04-21 09:26:09
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-23 17:54:45
 * @Description: 战区清单
-->
<script setup lang="ts">
import TableVue from '@/views/personnel/shopManagerSalary/warZone/components/Table.vue'
import useMessage from '@/hook/useMessage'
import { useInfoStore } from '@/views/personnel/shopManagerSalary/warZone/store/useInfoStore'

const infoStore = useInfoStore()
const { messageDiyBox } = useMessage()

/**
 * @description:搜索
 * @return {*}
 */
const onSearch = () => {
  infoStore.getList()
}
/**
 * @description: 重置
 * @return {*}
 */
const onReset = () => {
  infoStore.listParamsReset()
  infoStore.getList()
}

/**
 * @description:当前页发生变化
 * @param {*} current
 * @return {*}
 */
const handleCurrentChange = (current) => {
  infoStore.listParams.current = current
  infoStore.getList()
}

/**
 * @description: 当前页数量发生变化
 * @param {*} size
 * @return {*}
 */
const handleSizeChange = (size) => {
  infoStore.listParams.size = size
  infoStore.getList()
}

/**
 * @description: 新增
 * @return {*}
 */
const handleAdd = () => {}
</script>
<template>
  <div>
    <TableBox
      :loading="infoStore.listLoadingStatus"
      :current="infoStore.listParams.current"
      :size="infoStore.listParams.size"
      :total="infoStore.listTotal"
      :show-setting="false"
      show-toolbar
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    >
      <template #header>
        <QueryBox :has-more="false" @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem label="清单月份">
              <el-date-picker
                type="month"
                value-format="yyyyMM"
                style="width: 100%"
                placeholder="请选择月份"
              />
            </QueryItem>
            <QueryItem label="门店名称">
              <el-input placeholder="请选择门店名称" />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #toolbarRight>
        <div class="jy-table-operator-box">
          <el-button
            type="danger"
            :loading="transferLoading"
            @click="onTransfer"
          >
            <IconifyIconOffline icon="switch" class="btn_icon" />转移战区
          </el-button>
          <el-button type="danger" :loading="copyLoading" @click="onCopy">
            <IconifyIconOffline icon="documentCopy" class="btn_icon" />
            复制清单
          </el-button>
          <el-button
            type="primary"
            :loading="currentlaoding"
            @click="onExport('current')"
          >
            <IconifyIconOffline icon="download" class="btn_icon" />导出当前战区
          </el-button>
          <el-button
            type="primary"
            :loading="allLaoding"
            @click="onExport('all')"
          >
            <IconifyIconOffline icon="download" class="btn_icon" />
            导出全部战区
          </el-button>
        </div>
      </template>
      <template #default="{ maxHeight }">
        <el-row>
          <el-col
            :span="6"
            style="padding-right: 6px; border-right: 1px solid #eee"
          >
            <div class="menu-card">
              <div
                class="jy-justify-between jy-align-center"
                style="width: 100%; height: 41.5px; padding-left: 6px"
              >
                <el-input placeholder="战区名称" clearable />
                <el-button type="primary" style="margin-left: 8px"
                  >查询</el-button
                >
              </div>
              <el-scrollbar :style="{ height: maxHeight - 41.5 + 'px' }">
                <el-collapse accordion>
                  <el-collapse-item
                    v-for="(item, index) in 3"
                    :key="index"
                    title="Consistency"
                    class="card-container"
                    :name="index"
                  >
                    <div slot="title" class="card-bar">
                      <div class="card-title">123</div>
                      <div class="jy-table-operator-box">
                        <el-link class="hz-mr8" type="primary">提点</el-link>
                        <el-link class="hz-mr8" type="primary">删除</el-link>
                        <el-link class="hz-mr8" type="danger">补录</el-link>
                      </div>
                    </div>
                    <div class="card-content">
                      <div>创建时间：{{}}</div>
                      <div>总监姓名：{{}}</div>
                      <template v-if="item.perfBound">
                        <div>
                          提点规则：<strong
                            >{{ item.perfLt }}% ≤ {{ item.perfBound }}万 ≤
                            {{ item.perfGe }}%</strong
                          >
                        </div>
                      </template>
                      <template v-else>
                        <div>提点规则：--</div>
                      </template>
                    </div>
                  </el-collapse-item>
                </el-collapse>
              </el-scrollbar>
            </div>
          </el-col>
          <el-col :span="18" style="padding-left: 6px">
            <TableVue
              :max-height="maxHeight"
              :data="infoStore.list"
              @refresh="infoStore.getList()"
            />
          </el-col>
        </el-row>
      </template>
    </TableBox>
  </div>
</template>
<style lang="scss" scoped>
.menu-card {
  background: #fff;
  height: 100%;
  &::before {
    content: '';
    position: absolute;
    background-color: var(--el-border-color-lighter);
    z-index: 3;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 1px;
  }

  .card-container {
    :deep(.el-collapse-item__header) {
      padding-left: 12px;
    }
    .card-bar {
      display: flex;
      justify-content: space-between;
      width: 100%;
      padding: 0 12px;
      .card-title {
        color: #1f2329;
        font-weight: 600;
      }
    }
    .card-content {
      color: #646a73;
      padding: 0 12px;
    }
  }
}
.btn_icon {
  margin-right: 6px;
}
</style>
