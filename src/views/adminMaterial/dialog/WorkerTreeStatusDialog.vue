<!--
 * @Description: 工种人工配置
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-07 14:46:53
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-09-07 15:46:32
-->
<template>
  <div v-loading="loading">
    <el-dialog v-model="visible" title="变更状态" :before-close="onCancel" width="300px">
      <div class="content">
        <QueryBox label="工种状态" :label-width="100">
          <el-switch
            active-color="#13ce66"
            inactive-color="#FF3838"
            :width="60"
            :model-value="!!workerEnable"
            :active-text="workerEnable === 1 ? '启用' : '禁用'"
            @change="onChange('workerEnable')"
          />
        </QueryBox>
        <QueryBox label="包料状态" :label-width="100">
          <el-switch
            active-color="#13ce66"
            inactive-color="#FF3838"
            :width="60"
            :model-value="!!includeEnable"
            :active-text="includeEnable === 1 ? '启用' : '禁用'"
            @change="onChange('includeEnable')"
          />
        </QueryBox>
        <QueryBox label="不包料状态" :label-width="100" no-margin-bottom>
          <el-switch
            active-color="#13ce66"
            inactive-color="#FF3838"
            :width="60"
            :model-value="!!excludeEnable"
            :active-text="excludeEnable === 1 ? '启用' : '禁用'"
            @change="onChange('excludeEnable')"
          />
        </QueryBox>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, toRefs } from 'vue'
import * as api from '@/api/renovation'
import { successMessage } from '@/utils/message'
import { isLoading as loading } from '@/utils/http'
const props = defineProps({
  type: {
    type: String,
    required: true,
  },
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const emits = defineEmits(['cancel', 'determine'])

const state = reactive({
  visible: true,
  workerEnable: '' as any,
  includeEnable: '' as any,
  excludeEnable: '' as any,
})

const { visible, workerEnable, includeEnable, excludeEnable } = toRefs(state)

function initialize() {
  const { flagValid, subordinateList = [] } = props.data
  state.workerEnable = flagValid
  state.includeEnable = (subordinateList[0] || {}).flagValid
  state.excludeEnable = (subordinateList[1] || {}).flagValid
}
async function onChange(type) {
  const subordinateList = props.data.subordinateList || []
  const workerEnable = state.workerEnable === 1 ? 0 : 1
  const includeEnable = state.includeEnable === 1 ? 0 : 1
  const excludeEnable = state.excludeEnable === 1 ? 0 : 1
  const params: any = {
    name: props.data.name,
  }

  switch (type) {
    case 'workerEnable':
      params.tier = 1
      params.pid = 0
      params.id = props.data.id
      params.flagValid = workerEnable
      state.workerEnable = workerEnable
      break
    case 'includeEnable':
      params.tier = 2
      params.pid = props.data.id
      params.id = subordinateList[0].id
      params.flagValid = includeEnable
      state.includeEnable = includeEnable
      break
    case 'excludeEnable':
      params.tier = 2
      params.id = subordinateList[1].id
      params.pid = props.data.id
      params.flagValid = excludeEnable
      state.excludeEnable = excludeEnable
      break
  }

  const res: any = await api.editWorkerTree(params)
  if (res.code === 200) {
    successMessage('操作成功')
    emits('determine')
  }
}
function onCancel() {
  state.visible = false
  emits('cancel')
}

initialize()
</script>
<style lang="scss" scoped>
:deep() {
  .el-switch__label.is-active {
    margin-left: 0;
    position: relative;
    left: -50px;
    color: #fff;
  }
  .el-switch__label--right {
    margin-left: 0;
    position: relative;
    left: -36px;
    color: #fff;
  }
}
</style>
