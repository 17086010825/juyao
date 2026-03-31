<!--
 * @Description 审批流程卡片
 * @verson: 1.0
 * @Author: 吴东宇
 * @Date: 2022-10-10 07:53:10
 * @LastEditors: zengxianghui1
  * @Date: 2022-10-10 07:53:10
-->

<script lang="ts" setup>
import { useDialogStore } from '@/views/backmanagement/config/process/store/dialogStore'
import { useSetPer } from '@/views/backmanagement/config/process/hook/useSetPer'
import { useExamine } from '@/views/backmanagement/config/process/store/examineStore'
import { storeToRefs } from 'pinia'
import draggable from 'vuedraggable'

const { getData } = useSetPer()
const { nodes, conditions, currentNodeOrd, currentType, configType } = storeToRefs(useExamine())
const { changeNodeOrd } = useExamine()

const { dialogChange } = useDialogStore()

// 新增节点
const addNew = (index: number) => {
  currentNodeOrd.value = index
  currentType.value = 0
  dialogChange(1, true)
}

// 编辑节点
const setNode = (index: number) => {
  currentNodeOrd.value = index
  currentType.value = 1
  dialogChange(1, true)
}

const change = ({ moved: { newIndex, oldIndex } }) => {
  changeNodeOrd(newIndex, oldIndex)
}
</script>
<template>
  <div class="list">
    <draggable
      v-model="nodes"
      item-key="nodeOrd"
      chosen-class="chosen"
      force-fallback="true"
      animation="300"
      @change="change"
    >
      <template #item="{ element: item }">
        <div class="item">
          <div class="card">
            <div class="left">
              <span class="ord">{{ item.nodeOrd }}</span>
              {{ item.nodeName || '审批人' }}
            </div>
            <div class="right mr-20px ml-20px cursor-pointer">
              <div @click="setNode(item.nodeOrd)">{{ item.nodeAssigneeIdsName }} 设 置</div>
            </div>
          </div>
          <div class="add-btn">
            <div class="line" :class="{ last: nodes.length - 1 === item.nodeOrd }" />
            <div class="btn" @click="addNew(item.nodeOrd)">+</div>
          </div>
        </div>
      </template>
    </draggable>
  </div>
</template>

<style lang="scss" scoped>
.list {
  .item {
    .card {
      cursor: move;
      border: 1px solid #ccc;
      padding: 12px 5px;
      display: flex;
      justify-content: space-between;

      .left {
        .ord {
          display: inline-block;
          width: 26px;
          height: 26px;
          border: 1px solid #ccc;
          border-radius: 50%;
          line-height: 26px;
          text-align: center;
        }
      }

      .right {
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

      .line {
        position: absolute;
        top: 0;
        left: 50%;
        height: 100%;
        transform: translateX(-50%);
        width: 1px;
        background-color: #ccc;

        &.last {
          height: 50%;
        }
      }
    }
  }
}
</style>
