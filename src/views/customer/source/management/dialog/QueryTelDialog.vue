<!--
 * @Description: 查看客户电话
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-23 11:16:36
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-05 16:24:38
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import useQueryTelDialog from '@/views/customer/source/management/hook/newDetail/useQueryTelDialog'
import { useDetailStore } from '@/views/customer/source/management/store/useDetailStore'

const { detailState } = useDetailStore()

const { telList, requestCustomerTel, closeQueryTelDialog, handleQueryRealTel } = useQueryTelDialog()
const emits = defineEmits(['close'])
const props = defineProps({
  // 客源id
  guestId: {
    type: String,
    required: true,
  },
})

const init = () => {
  requestCustomerTel(props.guestId)
}

const handleTip = () => {
  alert('隐号通话功能暂未开发')
}

init()

// 按钮权限
const butPerm = computed(() => {
  return detailState.guestInfo?.butPcPerm || []
})
</script>

<template>
  <div class="query-tel-dialog">
    <el-dialog :model-value="true" draggable width="400px" title="查看电话" :close-on-click-modal="false"
      :close-on-press-escape="false" :before-close="
        () => {
          closeQueryTelDialog(emits)
        }
      ">
      <div class="content">
        <div v-for="(item, index) in telList" :key="index" class="content-item">
          <span>{{ item.guestTel }}</span>
          <span>{{ item.guestRelationTypeName }}</span>
          <el-button v-auth="[butPerm, PERM.see_id_card]" type="primary" link
            @click="handleQueryRealTel(item.id)">查看</el-button>
          <el-button v-auth="[butPerm, PERM.hidden_call]" type="primary" link @click="handleTip">通话</el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.query-tel-dialog {
  .content {
    padding: 0 20px;

    .content-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding-bottom: 10px;
    }
  }

  :deep(.el-dialog__body) {
    padding-top: 0;
  }

  :deep(.content-item .el-button+.el-button) {
    margin-left: 0;
  }
}
</style>
