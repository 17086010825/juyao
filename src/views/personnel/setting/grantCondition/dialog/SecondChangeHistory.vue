<!--
 * @Description: 二手交易变更记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-29 16:17:23
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-18 10:29:09
-->
<script setup lang="ts">
import useChangeHistory from '@/views/personnel/setting/grantCondition/hook/useChangeHistory'
import { isLoading as loading } from '@/utils/http'

const emits = defineEmits(['close'])
const props = defineProps({
  // 交易类型 1：一手交易 2：二手交易 3：租赁交易 4：金融交易 7：非房产交易
  dealType: {
    type: Number as PropType<1 | 2 | 3 | 4 | 7>,
    required: true,
  },
})

const { init, historyState, handleCurrentChange, closeDialog } =
  useChangeHistory(props)
onMounted(() => {
  init()
})
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="960px"
      title="二手交易变更记录"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeDialog(emits)
        }
      "
    >
      <div v-if="historyState.list?.length > 0">
        <el-timeline v-for="item in historyState.list" :key="item">
          <el-timeline-item type="primary" size="large" :hollow="true">
            <div class="header">
              <div class="header-title">{{ item.makeUserName }}</div>
              <div class="header-des">
                <span class="des-label">{{ item.makeUserDeptName }}</span>
                <span class="des-label">{{ item.makeTime }}</span>
              </div>
            </div>
            <div class="content">
              <div class="content-left">
                <div class="content-title">中介类</div>
                <div class="content-des">
                  <el-descriptions class="des-table" :column="2" border>
                    <el-descriptions-item width="120px">
                      <template #label>
                        <div class="cell-item">办件进度</div>
                      </template>
                      <div class="descriptions-item-value">
                        一次性付款：{{
                          item.zjOnceName
                            ? `流程完结或${item.zjOnceName}`
                            : '流程完结'
                        }}
                      </div>
                      <div class="descriptions-item-value">
                        按揭贷款：{{
                          item.zjMortgageName
                            ? `流程完结或${item.zjMortgageName}`
                            : '流程完结'
                        }}
                      </div>
                      <div class="descriptions-item-value">
                        公积金贷款：{{
                          item.zjFundName
                            ? `流程完结或${item.zjFundName}`
                            : '流程完结'
                        }}
                      </div>
                      <div class="descriptions-item-value">
                        混合贷款：{{
                          item.zjMixName
                            ? `流程完结或${item.zjMixName}`
                            : '流程完结'
                        }}
                      </div>
                    </el-descriptions-item>
                  </el-descriptions>
                  <el-descriptions class="des-table" :column="2" border>
                    <el-descriptions-item width="120px">
                      <template #label>
                        <div class="cell-item">有无欠款</div>
                      </template>
                      <div class="descriptions-item-value">
                        {{ item.zjDebt === 1 ? '有欠款' : '不限' }}
                      </div>
                    </el-descriptions-item>
                  </el-descriptions>
                  <el-descriptions class="des-table" :column="2" border>
                    <el-descriptions-item width="120px">
                      <template #label>
                        <div class="cell-item">交接单</div>
                      </template>
                      <div class="descriptions-item-value">
                        {{ item.zjReceipt === 1 ? '有交接单' : '不限' }}
                      </div>
                    </el-descriptions-item>
                  </el-descriptions>
                </div>
              </div>
              <div class="content-right">
                <div class="content-title">金融类</div>
                <div class="content-des">
                  <el-descriptions class="des-table" :column="2" border>
                    <el-descriptions-item width="120px">
                      <template #label>
                        <div class="cell-item">办件进度</div>
                      </template>
                      <div class="descriptions-item-value">
                        一次性付款：{{
                          item.jrOnceName
                            ? `流程完结或${item.jrOnceName}`
                            : '流程完结'
                        }}
                      </div>
                      <div class="descriptions-item-value">
                        按揭贷款：{{
                          item.jrMortgageName
                            ? `流程完结或${item.jrMortgageName}`
                            : '流程完结'
                        }}
                      </div>
                      <div class="descriptions-item-value">
                        公积金贷款：{{
                          item.jrFundName ? `流程完结或${item.jrFundName}` : ''
                        }}
                      </div>
                      <div class="descriptions-item-value">
                        混合贷款：流程完结或{{ item.jrMixName || '-' }}
                      </div>
                    </el-descriptions-item>
                  </el-descriptions>
                  <el-descriptions class="des-table" :column="2" border>
                    <el-descriptions-item width="120px">
                      <template #label>
                        <div class="cell-item">有无欠款</div>
                      </template>
                      <div class="descriptions-item-value">
                        {{ item.jrDebt === 1 ? '有欠款' : '不限' }}
                      </div>
                    </el-descriptions-item>
                  </el-descriptions>
                  <el-descriptions class="des-table" :column="2" border>
                    <el-descriptions-item width="120px">
                      <template #label>
                        <div class="cell-item">交接单</div>
                      </template>
                      <div class="descriptions-item-value">
                        {{ item.jrReceipt === 1 ? '有交接单' : '不限' }}
                      </div>
                    </el-descriptions-item>
                  </el-descriptions>
                </div>
              </div>
            </div>
          </el-timeline-item>
        </el-timeline>
      </div>
      <el-empty v-else description="暂无变更记录" />
      <el-pagination
        v-model:currentPage="historyState.search.current"
        class="pagination"
        layout="total, prev, pager, next, "
        :background="true"
        :page-size="2"
        :total="historyState.total"
        @current-change="handleCurrentChange"
      />
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.header {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 20px;
  font-weight: bold;
  padding-bottom: 15px;
  .header-des {
    color: #9e9e9e;
    .des-label {
      padding-right: 10px;
    }
  }
}
.content {
  display: flex;
  justify-content: space-between;
  .content-left {
    flex: 1;
  }
  .content-right {
    flex: 1;
  }
  .content-title {
    padding-bottom: 10px;
  }
}
.pagination {
  display: flex;
  justify-content: flex-end;
}
</style>
