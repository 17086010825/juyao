<!--
 * @Author: bowen
 * @Date: 2023-02-08 19:21:51
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 13:58:00
 * @Description: 业务项目单
-->
<script setup lang="ts">
import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'
import * as api from '@/api/trade/secondHand/detail/incomeAndExpenditure/businessProject'
import { deepClone } from '@/utils/common'
import { ElMessage } from 'element-plus'
import { useIAEStore } from '@/views/trade/secondHandHouseTrade/detail/store/useIAEStore'

const IAEStore = useIAEStore()

const PROJECT_TYPE = {
  INTERMEDIARY: 1,
  FINANCE: 2,
}

const infoStore = useInfoStore()

const props = defineProps({
  visible: Boolean,
  title: String,
  type: String as PropType<'add' | 'edit' | 'discharge'>,
  data: Object as PropType<any>,
})
const emits = defineEmits(['close'])

const modalFormRef = ref(null)
const submitLoading = ref(false)
const form = reactive({
  /** 总计 */
  totalAmount: 0,
  /** 中介费总金额 */
  intermediaryTotalAmount: 0,
  /** 金融费总金额 */
  financeTotalAmount: 0,
  /** 费用明细 */
  details: [],
})

/** 选择项目筛选项列表 */
const projectList = ref([])

/** 总计 */
const totalAmount = computed(() => {
  return intermediaryTotalAmount.value + financeTotalAmount.value
})

/** 中介费总金额 */
const intermediaryTotalAmount = computed(() => {
  return form.details.reduce((total, item) => {
    return item.projectType === PROJECT_TYPE.INTERMEDIARY
      ? total + (Number(item.amount) || 0)
      : total
  }, 0)
})

/** 金融费总金额 */
const financeTotalAmount = computed(() => {
  return form.details.reduce((total, item) => {
    return item.projectType === PROJECT_TYPE.FINANCE
      ? total + (Number(item.amount) || 0)
      : total
  }, 0)
})

/**
 * @description: 计算projectType枚举
 * @param {*} computed
 * @return {*}
 */
const projectType = computed(
  () => (type) =>
    infoStore.enumMap['ProjectTypeEnum']?.find((i) => i.code === type)?.label ??
    '',
)

/**
 * @description:新增一行
 * @return {*}
 */
const handleAddItem = () => {
  form.details.push({
    type: 'add',
    projectType: null,
    projectDetailId: null,
    projectDetailName: null,
    amount: null,
  })
}

/**
 * @description: 删除行
 * @param {*} index
 * @return {*}
 */
const handleDelete = (index) => {
  form.details.splice(index, 1)
}

/**
 * @description: 筛选项选中
 * @param {*} id
 * @param {*} index
 * @return {*}
 */
const handleChangeSelected = (id, index) => {
  const {
    projectType,
    id: projectDetailId,
    projectDetailName,
  } = projectList.value.find((i) => i.id === id)
  const detail = form.details[index]
  detail.projectType = projectType
  detail.projectDetailId = projectDetailId
  detail.projectDetailName = projectDetailName
}

/**
 * @description: 提交
 * @return {*}
 */
const handleSubmit = () => {
  const { details, ...params } = deepClone(form)
  params.totalAmount = totalAmount.value
  params.intermediaryTotalAmount = intermediaryTotalAmount.value
  params.financeTotalAmount = financeTotalAmount.value
  params.details = details.map(({ type, ...item }) => item)

  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      try {
        if (props.data.id) {
          await api.updateBusinessProjectList({
            ...params,
            dealId: infoStore.primaryId,
            id: props.data.id,
            version: props.data.version,
          })
        } else {
          await api.saveBusinessProjectList({
            ...params,
            dealId: infoStore.primaryId,
          })
        }
        ElMessage.success('提交成功!')
        IAEStore.getBusinessProjectList()
        emits('close')
      } catch (error) {
        // handle error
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
      const { data: defaultFeeList } = await api.defaultFeeList({
        dealType: infoStore.primaryInfo.dealType,
      })
      const { data: _projectList } = await api.projectList({
        dealType: infoStore.primaryInfo.dealType,
      })
      form.details = defaultFeeList.map((item) => ({
        type: 'default',
        projectType: item.projectType,
        projectDetailId: item.id,
        projectDetailName: item.projectDetailName,
        amount: null,
      }))

      projectList.value = _projectList

      if (props.data.id) {
        const { data: previewBusinessProjectList } =
          await api.previewBusinessProjectList(props.data)

        const newDetails = []

        previewBusinessProjectList.details.map((item) => {
          const element = form.details.find(
            (e) => e.projectDetailId === item.projectDetailId,
          )
          if (element) {
            element.amount = item.amount
          } else {
            newDetails.push({ ...item, type: 'add' })
          }
        })
        form.details = form.details.concat(newDetails)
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
    @close="emits('close')"
  >
    <el-form ref="modalFormRef" :model="form" label-width="160px">
      <el-alert
        :title="`成交金额:${infoStore.primaryInfo.dealAmount}万元`"
        type="warning"
        show-icon
        :closable="false"
      />
      <el-divider content-position="center">费用明细</el-divider>
      <el-form-item label-width="0" style="margin-top: 32px">
        <div class="jy-justify-center" style="width: 100%">
          <el-col :span="6">总计:{{ totalAmount }}元</el-col>
          <el-col :span="6">中介费小计:{{ intermediaryTotalAmount }}元</el-col>
          <el-col :span="6">金融费小计:{{ financeTotalAmount }}元</el-col>
        </div>
      </el-form-item>
      <template
        v-for="(item, index) in form.details"
        :key="item.projectDetailId"
      >
        <el-form-item
          v-if="item.type === 'default'"
          :label="`
          ${item.projectDetailName}【${projectType(item.projectType)}】
        `"
        >
          <el-input
            v-model="form.details[index].amount"
            v-number="2"
            :placeholder="`请填写${item.projectDetailName}`"
          >
            <template #append>元</template>
          </el-input>
        </el-form-item>
        <el-form-item v-else-if="item.type === 'add'" label-width="0">
          <div class="jy-flex-row">
            <el-form-item
              :prop="'details.' + index + '.projectDetailId'"
              label-width="0"
              :rules="[
                {
                  required: true,
                  message: '请选择',
                  trigger: 'change',
                },
              ]"
            >
              <el-select
                v-model="item.projectDetailId"
                placeholder="请选择项目"
                style="width: 160px; padding-right: 12px"
                @change="(id) => handleChangeSelected(id, index)"
              >
                <el-option
                  v-for="item in projectList"
                  :key="item.id"
                  :value="item.id"
                  :label="item.projectDetailName"
                />
              </el-select>
            </el-form-item>
            <el-form-item
              :prop="'details.' + index + '.amount'"
              label-width="0"
              :rules="[
                {
                  required: true,
                  message: '请填写费用',
                  trigger: 'blur',
                },
              ]"
            >
              <el-input
                v-model="item.amount"
                v-number="2"
                placeholder="请填写费用"
              >
                <template #append>元</template>
              </el-input>
            </el-form-item>
            <el-button
              type="danger"
              plain
              style="margin-left: 12px"
              @click="handleDelete(index)"
              >删 除</el-button
            >
          </div>
        </el-form-item>
      </template>

      <el-divider border-style="dashed" />
      <div class="jy-justify-center">
        <el-button color="#3370FF" plain @click="handleAddItem"
          >添加费用</el-button
        >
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
:deep(.el-input-group) {
  width: 300px;
}
</style>
