<!--
 * @Author: bowen
 * @Date: 2023-02-22 15:31:53
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-26 16:50:51
 * @Description: 查看垫佣
-->
<script setup lang="ts">
import * as api from '@/api/trade/newHouse/detail/index'
import { ElMessage } from 'element-plus'

import { useInfoStore } from '@/views/trade/newHouseTrade/detail/store/useInfoStore'

const infoStore = useInfoStore()

const props = defineProps({
  visible: Boolean,
})
const emits = defineEmits(['close', 'refresh'])

const submitLoading = ref(false)
const active = ref('')
const list = ref([])

watch(
  () => props.visible,
  async (visible) => {
    if (visible) {
      const res = await api.previewAdvanceCheck({ dealId: infoStore.primaryId })
      active.value = res.data[0].id
      list.value = res.data
    }
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    title="申请垫佣记录"
    @close="emits('close')"
  >
    <el-tabs v-model="active" tab-position="left" style="min-height: 200px">
      <el-tab-pane
        v-for="(item, index) in list"
        :key="item.id"
        :label="`第${index + 1}次申请`"
        :name="item.id"
      >
        <el-timeline class="timeline">
          <el-timeline-item
            v-for="(activity, _index) in item.checkStatuss"
            :key="_index"
            type="primary"
            color="#fff"
            size="normal"
            hollow
            :timestamp="activity.checkDate"
          >
            <div>
              <div class="jy-align-baseline">
                <div class="timeline_title">
                  {{ activity.checkStatusName }}
                </div>
                <div class="timeline_name">{{ activity.checkUserName }}</div>
                <div class="timeline_dep">( {{ activity.checkDeptName }})</div>
              </div>
              <div v-if="activity.checkContent" class="timeline_content">
                驳回原因:{{ activity.checkContent }}
              </div>
            </div>
          </el-timeline-item>
        </el-timeline>
        <el-table :data="item.vouchersList">
          <el-table-column prop="code" label="业务项目单据号"></el-table-column>
          <el-table-column prop="price" label="门店佣金(元)"></el-table-column>
        </el-table>
        <div class="jy-align-center" style="margin-left: 6px; margin-top: 6px">
          <div style="">申请垫佣:{{ item.total }}元</div>
          <div style="margin-left: 24px">扣除垫佣费:{{ item.cost }}元</div>
        </div>
      </el-tab-pane>
    </el-tabs>
  </el-dialog>
</template>

<style lang="scss" scoped>
.timeline {
  margin-left: 200px;

  :deep(.el-timeline-item__node--primary) {
    border-color: #3370ff;
  }

  :deep(.el-timeline-item__timestamp) {
    position: absolute;
    left: -145px;
    top: -4px;
    font-size: 14px;
    font-weight: 400;
    color: #3370ff;
  }

  .timeline_title {
    font-size: 14px;
    font-weight: 600;
    color: #3370ff;
  }

  .timeline_name {
    font-size: 14px;
    font-weight: 600;
    color: #1f2329;
    margin-left: 13px;
  }

  .timeline_dep {
    font-size: 12px;
    font-weight: 600;
    color: #989ea6;
    margin-left: 8px;
  }

  .timeline_content {
    font-size: 14px;
    font-weight: 400;
    color: #989ea6;
    margin-top: 8px;
  }
}
</style>
