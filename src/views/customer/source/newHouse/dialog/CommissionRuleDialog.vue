<!--
 * @Description: 选择佣金规则
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-21 08:56:04
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-15 09:27:56
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import useCommissionRuleDialog from '@/views/customer/source/newHouse/hook/useCommissionRuleDialog'
import { isLoading as loading } from '@/utils/http'

const emits = defineEmits(['close', 'submit'])
const { requestRuleList, commissionRuleDialog, closeCommissionRuleDialog } = useCommissionRuleDialog()
const props = defineProps({
  id: {
    type: String,
    required: true,
  },
  // 新房id
  houseId: {
    type: String,
    required: true,
  },
})

const tableRef = ref(null)

const handleSubmit = async () => {
  const checkedList = tableRef.value.getCheckboxRecords()
  console.log('checkedList::::::', checkedList)
  if (checkedList.length === 0) {
    ElMessage.error('请勾选佣金规则!')
    return
  } else if (checkedList.length > 1) {
    ElMessage.error('最多允许选择1条佣金规则!')
    return
  }
  emits('submit', checkedList[0])
}

watch(
  () => commissionRuleDialog.searchType,
  (nVal) => {
    requestRuleList(props.houseId, nVal)
  }
)

const init = () => {
  requestRuleList(props.houseId, commissionRuleDialog.searchType)
}

init()
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      fullscreen
      width="460px"
      title="选择佣金"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeCommissionRuleDialog(emits)
        }
      "
    >
      <TableBox :pagination="false" :show-setting="false" show-toolbar content-padding="0" @ready="setMaxHeight">
        <template #header>
          <el-radio-group v-model="commissionRuleDialog.searchType">
            <el-radio :label="1">全部</el-radio>
            <el-radio :label="2">未到期</el-radio>
            <el-radio :label="3">已到期</el-radio>
          </el-radio-group>
        </template>
        <vxe-table
          ref="tableRef"
          border
          show-overflow
          keep-source
          :data="commissionRuleDialog.tableData"
          :checkbox-config="{ checkField: 'checked' }"
        >
          <vxe-column type="checkbox" width="60" />
          <vxe-column field="platformName" title="合作方" min-width="100" />
          <vxe-column field="platformTypeName" title="平台类型" min-width="120" />
          <vxe-column field="shopCommissionAmount" title="门店佣金" min-width="100" />
          <vxe-column field="commissionTaxPoint" title="税点" min-width="100" />
          <vxe-column field="settlementModeName" title="结佣方式" min-width="100" />
          <vxe-column field="startDate" title="开始时间" min-width="100" />
          <vxe-column field="endDate" title="截止时间" min-width="100" />
          <vxe-column field="remarks" title="备注" min-width="100" />
        </vxe-table>
      </TableBox>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeCommissionRuleDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="handleSubmit">确认选择</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
