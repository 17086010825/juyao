<!--
 * @Author: bowen
 * @Date: 2023-02-09 15:51:20
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 14:13:39
 * @Description: 新增成本项目单
-->

<script setup lang="ts">
import { ElMessage } from 'element-plus'
import * as api from '@/api/trade/newHouse/detail/incomeAndExpenditure/costItem'
import * as publicApi from '@/api/trade/newHouse/detail/incomeAndExpenditure/public'
import { useInfoStore } from '@/views/trade/newHouseTrade/detail/store/useInfoStore'
import { useIAEStore } from '@/views/trade/newHouseTrade/detail/store/useIAEStore'

const IAEStore = useIAEStore()
const infoStore = useInfoStore()
const props = defineProps({
  visible: Boolean,
  title: String,
  type: String as PropType<'add' | 'edit' | 'discharge'>,
  data: Object as PropType<any>,
})
const emits = defineEmits(['close', 'refresh'])

const modalFormRef = ref(null)
const submitLoading = ref(false)
const list = ref<any>([
  {
    projectDetailId: '',
    expendType: '',
    expendTypeName: '',
    projectDetailName: '',
    projectTypeName: '',
    amount: '',
  },
])
/** 支出明细列表 */
const detailedSearch = ref(new Map())

/**  可控展示参数 */
const costData = ref({
  costIntermediaryAmount: 0,
  costFinanceAmount: 0,
})

const form = reactive({
  remark: '',
  details: [],
})

/**
 * @description:初始化列表项
 * @return {*}
 */
const initListItem = () => ({
  projectDetailId: '',
  expendType: '',
  expendTypeName: '',
  projectDetailName: '',
  projectTypeName: '',
  amount: '',
})

/**
 * @description: 支出类型选择后查询支出明细列表
 * @param {*} e
 * @return {*}
 */
const handleChangeExpendType = async (id, index) => {
  const { data } = await api.detailedSearch({
    dealType: infoStore.primaryInfo.dealType,
    expendType: id,
  })
  console.log(
    '🚀 ~ file: AddNewCostItemListModal.vue:72 ~ handleChangeExpendType ~ data:',
    data,
  )
  list.value[index].expendTypeName = infoStore.enumMap['ExpendTypeEnum']?.find(
    (i) => i.code === id,
  )?.label
  detailedSearch.value.set(id, data)
}

/**
 * @description:选择支出明细
 * @param {*} id
 * @param {*} index
 * @return {*}
 */
const handleChangeProjectType = (id, fId, index) => {
  console.log(
    '🚀 ~ file: AddNewCostItemListModal.vue:86 ~ handleChangeProjectType ~ detailedSearch.value.get(id):',
    detailedSearch.value.get(id),
  )

  const element = detailedSearch.value.get(fId).find((i) => {
    return i.id === id
  })

  list.value[index].projectDetailName = element.projectDetailName
  list.value[index].projectTypeName =
    infoStore.enumMap['ProjectTypeEnum']?.find(
      (i) => i.code === element.projectType,
    )?.label ?? ''
}

/**
 * @description: 添加一条
 * @return {*}
 */
const handleAdd = () => {
  list.value.push(initListItem())
}

/**
 * @description: 移除一条
 * @param {*} index
 * @return {*}
 */
const handleRemove = (index) => {
  list.value.splice(index, 1)
}

/**
 * @description: 提交
 * @return {*}
 */
const handleSubmit = () => {
  const params = { ...form }
  params.details = list.value
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      try {
        if (props.type === 'edit') {
          await api.updateCostItemList({
            ...params,
            dealId: infoStore.primaryId,
            id: props.data.id,
            version: props.data.version,
          })
          ElMessage.success('修改成功!')
          emits('close')
          emits('refresh')
          return
        }
        await api.saveCostItemList({
          ...params,
          dealId: infoStore.primaryId,
          businessId: IAEStore.businessId,
        })
        ElMessage.success('新增成功!')
        emits('close')
        emits('refresh')
      } catch (error) {
      } finally {
        submitLoading.value = false
      }
    }
  })
}
/**
 * @description:dialog展示时
 * @return {*}
 */
watch(
  () => props.visible,
  async (visible) => {
    if (visible) {
      const { data: _costData } = await publicApi.previewCost({
        businessId: IAEStore.businessId,
      })
      costData.value = _costData
      // 走编辑
      if (props.type === 'edit' && props.data.id) {
        const { data } = await api.beforeEditPreviewCostItemList(props.data)
        list.value = data.details
        Object.assign(form, data)
        data.details.forEach(async (item) => {
          const res = await api.detailedSearch({
            dealType: infoStore.primaryInfo.dealType,
            expendType: item.expendType,
          })
          detailedSearch.value.set(item.expendType, res.data)
        })
      }
    }
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="title"
    destroy-on-close
    @close="
      () => {
        emits('close')
      }
    "
  >
    <el-form ref="modalFormRef" :model="form">
      <el-alert
        type="warning"
        show-icon
        :closable="false"
        style="margin-bottom: 24px"
      >
        <template #title>
          <span>中介可控成本:{{ costData.costIntermediaryAmount }}元</span>
          <span style="margin-left: 24px"
            >金融可控成本:{{ costData.costFinanceAmount }}元</span
          >
        </template>
      </el-alert>

      <el-row :gutter="20">
        <el-col :span="6">支出类型</el-col>
        <el-col :span="6">支出明细</el-col>
        <el-col :span="3">项目类型</el-col>
        <el-col :span="6">成本金额(元)</el-col>
      </el-row>
      <el-row
        v-for="(item, index) in list"
        :key="index"
        :gutter="20"
        class="jy-align-center"
        style="margin-top: 12px"
      >
        <el-col :span="6">
          <el-form-item>
            <el-select
              v-model="item.expendType"
              placeholder="请选择"
              @change="(id) => handleChangeExpendType(id, index)"
            >
              <el-option
                v-for="item in infoStore.enumMap['ExpendTypeEnum']"
                :key="item.code"
                :value="item.code"
                :label="item.label"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item>
            <el-select
              v-model="item.projectDetailId"
              placeholder="请选择"
              @change="
                (id) => handleChangeProjectType(id, item.expendType, index)
              "
            >
              <el-option
                v-for="value in detailedSearch.get(item.expendType)"
                :key="value.id"
                :value="value.id"
                :label="value.projectDetailName"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="3">
          <el-form-item>
            <span>{{ item.projectTypeName }}</span>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item>
            <el-input v-model="item.amount" placeholder="请填写金额">
              <template #append>元</template>
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="2">
          <el-button
            type="danger"
            size="small"
            plain
            @click="handleRemove(index)"
            >移 除</el-button
          >
        </el-col>
      </el-row>
      <div class="jy-justify-center" style="margin: 24px 0">
        <el-button color="#3370FF" plain @click="handleAdd">添加一条</el-button>
      </div>
      <el-form-item prop="remark" label="备注">
        <el-input
          v-model="form.remark"
          type="textarea"
          placeholder="请填写备注"
        />
      </el-form-item>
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
:deep(.el-form-item) {
  margin-bottom: 0;
}
</style>
