<!--
 * @Description 条件弹窗
 * @verson: 1.0
 * @Author: 吴东宇
 * @Date: 2022-10-10 07:53:10
 * @LastEditors: 吴东宇
  * @Date: 2022-10-10 07:53:10
-->
<script lang="ts" setup>
import ConditionSettingDialog from '@/views/backmanagement/config/process/components/ConditionSettingDialog.vue'
import ConditionDeptSettingDialog from '@/views/backmanagement/config/process/components/ConditionDeptSettingDialog.vue'
import ExamineCard from './common/ExamineCard.vue'

import { useDialogStore } from '@/views/backmanagement/config/process/store/dialogStore'
import { useExamine } from '@/views/backmanagement/config/process/store/examineStore'
import { useCondition } from '@/views/backmanagement/config/process/hook/useCondition'
import { storeToRefs } from 'pinia'
import { commonDepartmentTreeAll } from '@/api/common'

const { dialogStore, getDialogData } = useDialogStore()
const { configItemChildType, nodes, currentConditionIndex } = storeToRefs(
  useExamine(),
)
const {
  initNodes,
  setConditionApprover,
  delConditionApprover,
  addConditionApprover,
} = useExamine()
const {
  init,
  openConditionDialog,
  conditionFloorData,
  conditionDeptData,
  conditionPerData,
  setFloor,
  setDept,
  setPer,
  onDel,
  onSave,
} = useCondition()
init()

const treeData = ref([])
onMounted(() => {
  commonDepartmentTreeAll().then((res) => {
    treeData.value = res.data
  })
})
</script>

<template>
  <div>
    <el-dialog v-model="dialogStore[2].visible" width="700px" title="条件">
      <el-row class="mb-20px">
        <el-col>
          <div>{{ '所选楼盘' }}</div>
          <div class="card-item" @click="getDialogData(3).visible = true">
            {{ conditionFloorData?.contentIdsName ?? '未设置' }}
          </div>
        </el-col>
        <el-col>
          <div>{{ '申请人' }}</div>
          <div class="card-item" @click="getDialogData(4).visible = true">
            {{ conditionPerData?.contentIdsName ?? '未设置' }}
          </div>
        </el-col>
        <el-col>
          <div>{{ '申请人部门' }}</div>
          <div class="card-item" @click="getDialogData(5).visible = true">
            {{ conditionDeptData?.contentIdsName ?? '未设置' }}
          </div>
        </el-col>
      </el-row>

      <ExamineCard :config-id="conditionFloorData?.configId" />
      <footer class="flex justify-end">
        <el-button type="danger" @click="onDel">删 除</el-button>
        <el-button type="success" @click="onSave">完 成</el-button>
      </footer>
    </el-dialog>
    <!--  所选楼盘条件设置  -->
    <ConditionSettingDialog
      v-if="dialogStore[3].visible"
      :data="conditionFloorData"
      :type="3"
      @onComplete="setFloor"
    />
    <!--  申请人条件设置  -->
    <ConditionSettingDialog
      v-if="dialogStore[4].visible"
      :data="conditionPerData"
      :type="4"
      @onComplete="setPer"
    />
    <!--  申请人部门条件设置  -->
    <ConditionDeptSettingDialog
      v-if="dialogStore[5].visible"
      :tree-data="treeData"
      :data="conditionDeptData"
      :type="5"
      @onComplete="setDept"
    />
  </div>
</template>

<style lang="scss" scoped>
.card-item {
  cursor: pointer;
  margin: 5px 0;
  border: 1px solid #ccc;
  padding: 10px;
}
</style>
