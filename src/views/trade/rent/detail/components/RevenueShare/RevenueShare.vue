<!--
 * @Author: bowen
 * @Date: 2023-03-01 16:10:23
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-13 15:16:01
 * @Description: 分成管理
-->
<script setup lang="ts">
import editIcon from '@/assets/edit1.png'
import SetDividedIntoModalVue from '@/views/trade/rent/detail/components/RevenueShare/components/SetDividedIntoModal.vue'
import { useRevenueShareStore } from '@/views/trade/rent/detail/store/useRevenueShareStore'
import { PERM } from '@/directives/permission/Perm'

const revenueShareStore = useRevenueShareStore()

const projectHeaderStatusList = ref([])
const SetDividedIntoModal = reactive({
  visible: false,
  title: '',
  data: {},
})

revenueShareStore.getList()
</script>

<template>
  <div style="padding: 24px">
    <template v-if="revenueShareStore.list.length">
      <div
        v-for="item in revenueShareStore.list"
        :key="item.businessVoucherId"
        class="card"
      >
        <div class="card_header jy-align-center jy-justify-between">
          <div class="jy-align-center">
            <div class="card_header_title">
              业务项目单 | {{ item.businessVoucherCode }}
            </div>
            <div class="card_header_amount">
              总业绩：{{ item.totalAchievement }}元
            </div>
            <div class="card_header_amount">
              中介类：{{ item.intermediaryAchievement }}元
            </div>
            <div class="card_header_amount">
              金融类：{{ item.financeAchievement }}元
            </div>
          </div>

          <div
            class="card_header_right jy-align-center"
            style="margin-right: 29px"
          >
            <div>
              <div v-auth="[item.butPcPerm, PERM.set_share]">
                <el-button
                  v-for="btn in item.details || []"
                  :key="btn.id"
                  plain
                  @click="
                    () => {
                      SetDividedIntoModal.visible = true
                      SetDividedIntoModal.title = `设置${btn.projectTypeName}分成`
                      SetDividedIntoModal.data = btn
                    }
                  "
                >
                  {{ `设置${btn.projectTypeName}分成` }}
                </el-button>
              </div>
            </div>

            <div
              v-if="item.details.length"
              class="card_header_right jy-align-center"
              style="margin-left: 29px"
              @click="
                () => {
                  projectHeaderStatusList.includes(item.businessVoucherId)
                    ? projectHeaderStatusList.splice(
                        projectHeaderStatusList.findIndex(
                          (i) => i === item.businessVoucherId,
                        ),
                        1,
                      )
                    : projectHeaderStatusList.push(item.businessVoucherId)
                }
              "
            >
              <el-link
                type="primary"
                style="margin-right: 9px; user-select: none"
              >
                {{
                  projectHeaderStatusList.includes(item.businessVoucherId)
                    ? '收起'
                    : '展开'
                }}
              </el-link>
            </div>
          </div>
        </div>
        <Transition name="detail">
          <el-row
            v-show="projectHeaderStatusList.includes(item.businessVoucherId)"
            :gutter="24"
            class="card_content"
          >
            <el-col
              v-for="data in item.details"
              :key="item.id"
              :span="item.details.length > 1 ? 12 : 24"
            >
              <div class="jy-justify-between card_content_header">
                <div class="card_content_title">
                  {{ data.projectTypeName }}分成
                </div>
                <div
                  v-auth="[item.butPcPerm, PERM.update_share]"
                  class="card_content_edit jy-align-center"
                >
                  <img :src="editIcon" />
                  <el-link
                    type="primary"
                    @click="
                      () => {
                        SetDividedIntoModal.title = `设置${data.projectTypeName}分成`
                        SetDividedIntoModal.data = data
                        SetDividedIntoModal.visible = true
                      }
                    "
                    >修改分成</el-link
                  >
                </div>
              </div>
              <el-table :data="data.details || []" show-summary border>
                <el-table-column prop="shareUserName" label="分成人">
                  <template #default="{ row }">
                    {{ row.shareDeptName + '-' + row.shareUserName }}
                  </template>
                </el-table-column>
                <el-table-column prop="shareReasonName" label="分成理由" />
                <el-table-column prop="shareProportion" label="应用比例(%)">
                  <!-- <template #default="{ row }">
                  {{
                    String(row.shareProportion)?.includes('%')
                      ? row.shareProportion
                      : row.shareProportion + '%' ?? ''
                  }}
                </template> -->
                </el-table-column>
                <el-table-column prop="performance" label="业绩(元)">
                  <!-- <template #default="{ row }">
                  {{
                    String(row.performance)?.includes('元')
                      ? row.performance
                      : row.performance + '元' ?? ''
                  }}
                </template> -->
                </el-table-column>
              </el-table>
            </el-col>
          </el-row>
        </Transition>
      </div>
    </template>
    <div v-else>无数据</div>
    <SetDividedIntoModalVue
      :visible="SetDividedIntoModal.visible"
      :title="SetDividedIntoModal.title"
      :data="SetDividedIntoModal.data"
      @close="SetDividedIntoModal.visible = false"
      @complete="revenueShareStore.getList()"
    />
  </div>
</template>

<style lang="scss" scoped>
.card {
  width: 100%;
  min-width: 450px;
  // height: 382px;
  background: #ffffff;
  border-radius: 5px;
  border: 1px solid #dbdee9;
  margin-bottom: 24px;
  .card_header {
    width: 100%;
    height: 58px;
    margin-top: 22px;
    background: linear-gradient(270deg, #ffffff 0%, #e2ebff 100%);
    margin-bottom: 22px;
    .card_header_title {
      font-size: 16px;
      font-weight: 600;
      margin-left: 16px;
      color: #3370ff;
    }
    .card_header_amount {
      font-size: 14px;
      font-weight: 400;
      color: #1f2329;
      margin-left: 32px;
    }
  }
  .card_content {
    padding: 0 24px;
    margin-bottom: 24px;
    .card_content_header {
      border-top: 1px solid #e5e7eb;
      border-left: 1px solid #e5e7eb;
      border-right: 1px solid #e5e7eb;
      padding: 14px 18px;
    }
  }
  .card_content_title {
    font-size: 16px;
    font-weight: 600;
    color: #1f2329;
  }
}
:deep(.el-table__footer-wrapper) {
  .el-table__cell {
    background: rgba(51, 112, 255, 0.07);
    border-color: rgba(51, 112, 255, 0.37);
    border-top-width: 1px;
    z-index: 9;
    &:nth-child(1) {
      border-left-width: 1px;
    }
  }
}
@keyframes show {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
.detail-enter-active {
  animation: show 1s;
}
.detail-leave-active {
  animation: show 0.5s reverse;
}
</style>
