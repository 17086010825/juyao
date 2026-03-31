<!--
 * @Description: 交易流程配置
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-24 15:08:33
-->
<script setup lang="ts">
import { errorMessage, successMessage } from '@/utils/message'
import { deepClone } from '@/utils/common'
import {
  dealConfigProjectsPage,
  getDealConfigHandlerConditionDetailSee,
  saveDealConfigHandlerConditionDetail,
} from '@/api/trade'
import useEnum from '@/hook/useEnum'

const props = defineProps({
  row: {
    type: Object as PropType<any>,
    required: true,
  },
})
const emits = defineEmits(['close', 'complete'])
const { enumMap, initEnum } = useEnum()
const propNodes = ref<any[]>([])
const formData = ref<any[]>([])
const expenseDetails = ref<any[]>([])
function onClose() {
  emits('close')
}

async function onComplete() {
  if (!propNodes.value.concat(formData.value).length) {
    return errorMessage('请至少添加一个节点！')
  }
  await saveDealConfigHandlerConditionDetail({
    ...props.row,
    dealConfigHandlerConditionDetailVOList: propNodes.value.concat(formData.value),
  })
  successMessage('配置成功')
  emits('complete')
}
async function init() {
  initEnum()
  dealConfigProjectsPage({ dealType: props.row.dealType }).then((res) => {
    expenseDetails.value = res.data || []
  })
  const res = await getDealConfigHandlerConditionDetailSee(props.row.id)
  propNodes.value = res.data?.dealConfigHandlerConditionDetailVOList || []
  console.log(res)
}

init()
</script>
<template>
  <div>
    <el-dialog width="600" title="配置可生成的单据" :model-value="true" :before-close="onClose">
      <div class="title">{{ row.dealTypeName }}-{{ row.handlerName }}</div>
      <div class="nodes">
        <div class="nodes-header">
          <div>支出类型</div>
          <div>支出明细</div>
          <div>预设费用</div>
        </div>
        <div v-for="(item, i) in propNodes" :key="i">
          <div>{{ item.expendTypeName }}</div>
          <div>{{ item.projectDetailCode }}</div>
          <div>{{ item.amount }}</div>
          <div class="close-bar" @click="propNodes.splice(i, 1)" />
        </div>
        <div v-for="(node, i) in formData" :key="i">
          <el-select v-model="node.expendTypeName" placeholder="请选择">
            <el-option
              v-for="item in enumMap['ExpendTypeEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
          <el-select v-model="node.projectDetailCode" placeholder="请选择">
            <el-option v-for="item in expenseDetails" :key="item.id" :label="item.projectDetailName" :value="item.id" />
          </el-select>
          <el-input v-model="node.presetCost" v-number="2">
            <template #append> 元 </template>
          </el-input>
        </div>
      </div>
      <div class="add-bar" @click="formData.push({})" />
      <footer class="footer mt-20px flex justify-end">
        <el-button type="" @click="onClose">取 消</el-button>
        <el-button type="primary" @click="onComplete">确 定</el-button>
      </footer>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss">
.nodes {
  display: flex;
  flex-direction: column;
  > div {
    display: grid;
    grid-template-columns: 130px 160px 140px auto;
    padding: 20px 20px;
    text-align: left;
    gap: 20px;
    border-bottom: 1px solid rgba(219, 219, 219, 1);
    &.nodes-header {
      padding: 20px;
      background-color: rgb(247, 247, 247);
    }
  }
}
.close-bar {
  width: 20px;
  height: 20px;
  color: rgba(25, 144, 255, 1);
  border: 1px solid rgba(25, 144, 255, 1);
  border-radius: 50%;
  position: relative;
  transform: rotate(45deg) scale(0.8);
  cursor: pointer;
  &::before {
    position: absolute;
    content: '';
    width: 1px;
    height: 16px;
    background-color: rgba(25, 144, 255, 1);
    visibility: visible;
    left: 50%;
    top: 1px;
  }
  &::after {
    position: absolute;
    content: '';
    height: 1px;
    width: 16px;
    background-color: rgba(25, 144, 255, 1);
    visibility: visible;
    left: 1px;
    top: 50%;
  }
}
.add-bar {
  margin: 30px auto;
  width: 20px;
  height: 20px;
  color: rgba(25, 144, 255, 1);
  border: 1px solid rgba(25, 144, 255, 1);
  border-radius: 50%;
  position: relative;
  cursor: pointer;
  &::before {
    position: absolute;
    content: '';
    width: 1px;
    height: 16px;
    background-color: rgba(25, 144, 255, 1);
    visibility: visible;
    left: 50%;
    top: 1px;
  }
  &::after {
    position: absolute;
    content: '';
    height: 1px;
    width: 16px;
    background-color: rgba(25, 144, 255, 1);
    visibility: visible;
    left: 1px;
    top: 50%;
  }
}
.title {
  position: absolute;
  top: 20px;
  right: 40px;
}
</style>
