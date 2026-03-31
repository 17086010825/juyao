<!--
 * @Author: bowen
 * @Date: 2023-02-06 19:34:31
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-23 15:42:43
 * @Description: 设置办件情况
-->
<script setup lang="ts">
import * as api from '@/api/trade/secondHand/detail/index'
import * as businessProjectApi from '@/api/trade/secondHand/detail/incomeAndExpenditure/businessProject'

import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'
import { ElMessage } from 'element-plus'

const infoStore = useInfoStore()

const props = defineProps({
  visible: Boolean,
  title: String,
  type: String,
})
const emits = defineEmits(['close'])

const modalFormRef = ref(null)
const submitLoading = ref(false)
const list = ref([])
const data = ref([])
const projectList = ref([])
const form = reactive({
  tableCheckList: [],
  checkList: [],
  selectedBusinessId: '',
})

const handleCheck = async (e) => {
  data.value = []
  const { data: info } = await api.searchProgressMainInfo({ ids: e })
  info.forEach((i) => {
    data.value = data.value.concat(i.dealConfigHandlerConditionDetailVOList)
  })
}

const handleSelectionChange = async (e) => {
  form.tableCheckList = e.map((i) => i.id)
  const { data: projectData } =
    await businessProjectApi.BusinessProjectSheetsList({
      dealId: infoStore.primaryId,
    })
  projectList.value = projectData
}

const handleSubmit = async () => {
  submitLoading.value = true
  try {
    await api.saveProgressInfo({
      handleIds: form.checkList,
      handleConditionDetailIds: form.tableCheckList,
      id: infoStore.primaryId,
      businessId: form.selectedBusinessId,
      version: infoStore.primaryInfo.version,
    })
    ElMessage.success('设置成功!')
    infoStore.getInfo()
    emits('close')
  } catch (error) {
  } finally {
    submitLoading.value = false
  }
}

watch(
  () => props.visible,
  async (visible) => {
    if (visible) {
      const { data } = await api.searchProgressTopInfo()
      list.value = data
      if (infoStore.primaryInfo.handleIds) {
        const arr = infoStore.primaryInfo.handleIds.split(',')
        form.checkList = arr
        handleCheck(arr)
      }
    }
  },
)
</script>

<template>
  <el-dialog :model-value="visible" :title="title" @close="emits('close')">
    <el-form ref="modalFormRef" :model="form">
      <el-form-item>
        <el-checkbox-group v-model="form.checkList" @change="handleCheck">
          <el-checkbox v-for="item in list" :key="item.id" :label="item.id">
            {{ item.handlerName }}
          </el-checkbox>
        </el-checkbox-group>
      </el-form-item>
      <div>是否自动生成下列单据</div>
      <el-table :data="data" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55" />
        <el-table-column prop="expendTypeName" label="支出类型" />
        <el-table-column prop="costDetail" label="支出明细" />
        <el-table-column prop="amount" label="预设费用" />
      </el-table>
      <el-select
        v-model="form.selectedBusinessId"
        placeholder="请选择创建单据的业务项目单"
        style="margin-top: 12px"
      >
        <el-option
          v-for="item in projectList"
          :key="item.id"
          :value="item.id"
          :label="item.voucherCode"
        />
      </el-select>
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

<style lang="scss" scoped></style>
