<!--
 * @Description: 交易流程配置
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-06 14:15:02
-->
<script setup lang="ts">
import { errorMessage, successMessage } from '@/utils/message'
import { deepClone } from '@/utils/common'
import {
  dealConfigFlowsSee,
  dealConfigFlowsSeeSave,
  dealConfigNodesList,
} from '@/api/trade'

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})
const emits = defineEmits(['close', 'complete'])
const formData = ref<any[]>([])
const nodeEnum = ref([])
function onClose() {
  emits('close')
}

async function onComplete() {
  if (!formData.value.length) {
    return errorMessage('请至少添加一个节点！')
  }
  await dealConfigFlowsSeeSave(props.id, formData.value)
  successMessage('配置成功')
  emits('complete')
}

async function init() {
  const res = await dealConfigFlowsSee(props.id)
  formData.value = res.data || []
  const nodeEnumRes = await dealConfigNodesList({})
  nodeEnum.value = nodeEnumRes.data || []
}

init()
</script>
<template>
  <div>
    <el-dialog
      width="400"
      title="交易流程配置"
      :model-value="true"
      :before-close="onClose"
    >
      <div class="nodes">
        <div>
          <div>流程节点</div>
          <div>预计天数</div>
          <div>操作</div>
        </div>
        <div v-for="(node, i) in formData" :key="i">
          <el-select v-model="node.nodeId" placeholder="请选择流程节点">
            <el-option
              v-for="item in nodeEnum"
              :key="item.id"
              :label="item.nodeName"
              :value="item.id"
            />
          </el-select>
          <el-input v-model="node.estimateDay" placeholder="请输入预计天数" />
          <el-button type="danger" @click="formData.splice(i, 1)"
            >删除</el-button
          >
        </div>
      </div>
      <el-button @click="formData.push({})">添加节点</el-button>
      <footer class="footer mt-20px flex justify-end">
        <el-button type="" @click="onClose">取 消</el-button>
        <el-button type="primary" @click="onComplete">确 定</el-button>
      </footer>
    </el-dialog>
  </div>
</template>

<style scoped>
.nodes {
  display: flex;
  flex-direction: column;
  > div {
    display: grid;
    grid-template-columns: 140px 120px 60px;
    text-align: center;
    margin: 10px 0;
    gap: 20px;
  }
}
</style>
