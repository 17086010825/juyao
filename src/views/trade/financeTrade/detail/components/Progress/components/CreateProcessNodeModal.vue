<!--
 * @Author: bowen
 * @Date: 2023-02-10 18:11:27
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-04 11:15:57
 * @Description: 创建流程节点
-->
<script setup lang="ts">
import dayjs from 'dayjs'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/trade/finance/detail/progress'
import { useInfoStore } from '@/views/trade/financeTrade/detail/store/useInfoStore'

const infoStore = useInfoStore()

const props = defineProps({
  visible: Boolean,
  title: String,
  type: String,
  templateId: String,
  data: Object as PropType<any>,
})
const emits = defineEmits(['close', 'complete'])

const modalFormRef = ref(null)
const modalLoading = ref(false)
const submitLoading = ref(false)

const initItem = () => ({
  nodeId: '',
  scheduleTime: '',
})

// 节点列表
const list = reactive([])
// 步骤筛选项
const StepNode = ref([])

/**
 * @description: 在上方添加一个节点
 * @param {*} index
 * @return {*}
 */
const handleAddInTop = (index) => {
  list.splice(index, 0, initItem())
}

/**
 * @description: 在下面添加一个节点
 * @return {*}
 */
const handleAddInBottom = (index) => {
  list.splice(index + 1, 0, initItem())
}

/**
 * @description: 删除节点
 * @param {*} index
 * @return {*}
 */
const handleDeleteItem = (index) => {
  ElMessageBox.confirm(`确定要删除该节点吗?`, '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      list.splice(index, 1)
    })
    .catch()
}

/**
 * @description: 禁用日期
 * @param {*} time
 * @param {*} index
 * @return {*}
 */
const disabledDate = (time: Date, index) => {
  const prevTime = index
    ? dayjs(list[index - 1].scheduleTime).valueOf()
    : Date.now()
  return prevTime > time.getTime()
}

/**
 * @description: 自定义校验日期
 * @param {*} rule
 * @param {*} value
 * @param {*} callback
 * @return {*}
 */
const validateDate = (rule: any, value: any, callback: any) => {
  const index = rule.index
  const listLength = list.length
  const currentTime = dayjs(list[index].scheduleTime)
  const prevTime = index > 0 ? dayjs(list[index - 1]?.scheduleTime) : null
  const nextTime =
    index < listLength - 1 ? dayjs(list[index + 1]?.scheduleTime) : null

  if (prevTime && currentTime.diff(prevTime)) {
    // 计算当前选择项的日期与上一步日期判断 如果当前日期大于上一步日期 取消上一步日期的警告 不大于的话给当前一个警告
    modalFormRef.value.clearValidate(`list.${index - 1}.scheduleTime`)
  }
  // else {
  //   callback(new Error('当前计划时间需大于上一步计划时间'))
  // }

  if (nextTime && currentTime.diff(nextTime) >= 0) {
    // 判断当前日期和下一步日期 下一步日期必须大于当前日期 如果不大于会给当前日期警告
    return callback(new Error('当前计划时间不能大于下一步计划时间'))
  }

  callback()
}

/**
 * @description: 上下连接规则
 * @param {*} index
 * @return {*}
 */
const linkageRule = (index) => {
  return [{ index, validator: validateDate, trigger: 'change' }]
}

const handleSelect = (e, item) => {
  const res = StepNode.value.find((i) => i.nodeId === e)
  item.nodeName = res.nodeName
  item.nodeCode = res.nodeId
}

const handleSubmit = () => {
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        await api.save({
          dealId: infoStore.primaryId,
          flowTemplateId: props.templateId,
          version: props.data?.version,
          detailList:
            props.type === 'edit'
              ? list.map((item, index) => ({ ...item, ord: index + 1 }))
              : list,
        })
        ElMessage.success(props.type === 'edit' ? '编辑成功!' : '启动成功!')
        emits('complete')
        emits('close')
      } catch (error) {
        // handle error
      }
    }
  })
}

async function getData() {
  let data = null
  const { data: stepNodeData } = await api.getStepNode({
    id: props.templateId,
  })
  StepNode.value = stepNodeData
  if (props.type === 'edit') {
    const { data: editData } = await api.beforeEditPreview({
      dealId: infoStore.primaryId,
    })
    data = editData
  } else {
    const res = await api.getTemplateDetail({
      dealId: infoStore.primaryId,
      templateId: props.templateId,
    })
    data = res.data
  }
  return data
}

async function updateList() {
  const data = await getData()
  Object.assign(list, data)
}

watch(
  () => props.visible,
  async (visible) => {
    if (visible) {
      modalLoading.value = true
      await updateList()
      modalLoading.value = false
    }
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    title="流程节点"
    width="500px"
    append-to-body
    @close="emits('close')"
  >
    <el-row style="margin-bottom: 12px">
      <el-col :span="24" style="text-align: center">
        贷款专员:{{
          infoStore.primaryInfo.loanOfficerName
            ? infoStore.primaryInfo.loanOfficerDeptName +
              '-' +
              infoStore.primaryInfo.loanOfficerName
            : '未设置'
        }}
      </el-col>
    </el-row>
    <el-form
      ref="modalFormRef"
      v-loading="modalLoading"
      :model="list"
      label-width="120px"
    >
      <div v-for="(item, index) in list" :key="item.time" class="card">
        <div style="margin-bottom: 12px">
          <el-tag class="number" style="margin-right: 90px">
            第{{ index + 1 }}步
          </el-tag>
          <el-button
            v-if="
              (index !== 0 && item.nodeStatus !== 3) || item.nodeStatus !== 3
            "
            link
            type="primary"
            @click="() => handleAddInTop(index)"
          >
            插入
          </el-button>
          <el-button
            v-if="item.nodeStatus !== 3 || index + 1 === list.length"
            link
            type="primary"
            @click="() => handleAddInBottom(index)"
          >
            在下方插入
          </el-button>
          <el-button
            v-if="item.nodeStatus !== 3"
            link
            type="primary"
            @click="() => handleDeleteItem(index)"
          >
            删除
          </el-button>
        </div>
        <el-form-item label="步骤名称">
          <el-select
            v-model="item.nodeId"
            placeholder="请选择步骤"
            :disabled="item.nodeStatus === 3"
            @change="(e) => handleSelect(e, item)"
          >
            <el-option
              v-for="step in StepNode"
              :key="step.nodeId"
              :value="step.nodeId"
              :label="step.nodeName"
              :disabled="list.map((i) => i.nodeId).includes(step.nodeId)"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          :prop="'list.' + index + '.scheduleTime'"
          label="计划完成时间"
          :rules="linkageRule(index)"
        >
          <el-date-picker
            v-model="item.scheduleTime"
            type="datetime"
            value-format="YYYY-MM-DD HH:mm:ss"
            :disabled="item.nodeStatus === 3"
            :disabled-date="(e) => disabledDate(e, index)"
          />
        </el-form-item>
      </div>
    </el-form>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.card {
  border: 1px solid #dbdee9;
  border-radius: 5px;
  padding: 12px;
  margin-bottom: 12px;
}
</style>
