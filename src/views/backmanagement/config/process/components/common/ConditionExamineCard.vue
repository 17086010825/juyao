<!--
 * @Description 条件审批card
 * @verson: 1.0
 * @Author: 吴东宇
 * @Date: 2022-10-10 07:53:10
 * @LastEditors: zengxianghui
  * @Date: 2022-10-10 07:53:10
-->

<script lang="ts" setup>
import draggable from 'vuedraggable'
import ConditionDialog from '@/views/backmanagement/config/process/components/ConditionDialog.vue'
import { useState } from '@/views/backmanagement/config/process/hook/useState'

import { storeToRefs } from 'pinia'
import { useExamine } from '@/views/backmanagement/config/process/store/examineStore'
import { useCondition } from '@/views/backmanagement/config/process/hook/useCondition'
import { useDialogStore } from '@/views/backmanagement/config/process/store/dialogStore'

const { openConditionDialog } = useCondition()
const { conditionType } = useState()
const { getDialogData } = useDialogStore()
const { conditions, flagPocketCondition } = storeToRefs(useExamine())
const { changeConditionOrd } = useExamine()

const change = ({ moved: { newIndex, oldIndex } }) => {
  changeConditionOrd(newIndex, oldIndex)
}
</script>
<template>
  <div>
    <template v-if="conditions.length">
      <draggable v-model="conditions" item-key="nodeOrd" chosen-class="chosen" force-fallback="true" animation="300"
        @change="change">
        <template #item="{ element: item }">
          <div class="list">
            <div>{{ '条件' + (conditions.indexOf(item) + 1) }}</div>
            <div class="item" @click="openConditionDialog(conditions.indexOf(item), 'edit')">
              如果
              <template v-for="(ele, eleI) in item.conditions" :key="eleI">
                <div v-if="ele.conditionType === 1">
                  <span class="font-weight-700">所选楼盘</span>
                  是
                  <span class="font-weight-700">{{ ele?.contentIdsName }}</span>
                </div>
                <div v-if="ele.conditionType === 2">
                  <span class="font-weight-700">申请人部门</span>
                  是
                  <span class="font-weight-700">{{ ele?.contentIdsName }}</span>
                </div>
                <div v-if="ele.conditionType === 3">
                  <span class="font-weight-700">申请人</span>
                  是
                  <span class="font-weight-700">{{ ele?.contentIdsName }}</span>
                </div>
              </template>

              <div />
              <div class="mt-10px ml-32px">进入此流程</div>
              <div v-for="(ele, i) in item.nodes" :key="i" class="condition">
                <div>{{ ele.nodeName }}</div>
                <div>{{ ele.nodeAssigneeIdsName }}</div>
              </div>
            </div>
            <div class="add-btn">
              <div class="btn" @click="openConditionDialog(conditions.indexOf(item), 'add')">+</div>
            </div>
          </div>
        </template>
      </draggable>
    </template>
    <div v-if="flagPocketCondition?.flagPocket" class="list mt-10px">
      <div>{{ flagPocketCondition.conditionName }}</div>
      <div class="item">
        如果
        <template v-for="(ele, eleI) in flagPocketCondition.conditions" :key="eleI">
          <div v-if="ele.conditionType === 1">
            <span class="font-weight-700">所选楼盘</span>
            是
            <span class="font-weight-700">{{ ele?.contentIdsName }}</span>
          </div>
          <div v-if="ele.conditionType === 2">
            <span class="font-weight-700">申请人部门</span>
            是
            <span class="font-weight-700">{{ ele?.contentIdsName }}</span>
          </div>
          <div v-if="ele.conditionType === 3">
            <span class="font-weight-700">申请人</span>
            是
            <span class="font-weight-700">{{ ele?.contentIdsName }}</span>
          </div>
        </template>

        <div />
        <div class="mt-10px ml-32px">进入此流程</div>
        <div v-for="(ele, i) in flagPocketCondition.nodes" :key="i" class="condition">
          <div>{{ ele.nodeName }}</div>
          <div>{{ ele.nodeAssigneeIdsName }}</div>
        </div>
      </div>
    </div>
    <div v-if="conditions.length < 1" class="add-btn">
      <div class="btn" @click="openConditionDialog(-1, 'add')">+</div>
    </div>
    <ConditionDialog v-if="getDialogData(2).visible" />
  </div>
</template>
<style lang="scss" scoped>
.item {
  border: 1px solid #888;
  padding: 20px;
  cursor: move;

  .condition {
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
  }
}

.add-btn {
  position: relative;
  text-align: center;
  padding: 16px 0;

  .btn {
    position: relative;
    border: 2px solid #000;
    color: black;
    font-weight: 600;
    width: 22px;
    font-size: 18px;
    line-height: 20px;
    text-align: center;
    border-radius: 50%;
    box-sizing: border-box;
    margin: 0 auto;
    background-color: #fff;
    z-index: 1;
    cursor: pointer;
  }
}
</style>
