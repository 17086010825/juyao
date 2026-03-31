<!--
 * @Description: 新房报备
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-14 15:29:39
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 17:51:16
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/management/types'
import { useReportStore } from '@/views/customer/source/management/store/newDetail/useReportStore'
import useReportDialog from '@/views/customer/source/management/hook/newDetail/useReportDialog'
import { checkChinese, checkEmail, checkIdCard, checkTelRequired } from '@/utils/form'
import { isLoading as loading } from '@/utils/http'
import { objArrUnique } from '@/utils/utils'
import BuildingCard from '@/views/customer/source/management/component/newDetail/BuildingCard.vue'
import CheckBuildingDialog from '@/views/customer/source/management/dialog/CheckBuildingDialog.vue'
import ReportRuleDialog from '@/views/customer/source/management/dialog/ReportRuleDialog.vue'
import useDialog from '@/hook/useDialog'

const { dialog, openDialog, closeDialog } = useDialog()
const { reportState, openCheckBuildingDialog } = useReportStore()
const {
  reportDialog,
  setDefaultEditReportInfo,
  requestSaveNewHouseReport,
  requestUpdateNewHouseReport,
  setDefaultCustomerInfo,
  setDefaultHouseList,
  closeReportDialog,
} = useReportDialog()

const emits = defineEmits(['close'])
const props = defineProps({
  // new-match-add: 匹配新房中-报备;demand-add 客源需求中-报备;new-house-edit:新房业务记录中-编辑报备
  type: {
    type: String as PropType<'demand-add' | 'new-house-edit' | 'new-match-add'>,
    default: 'demand-add',
  },
  // 新房业务记录列表id
  listId: {
    type: String,
    default: null,
  },
  // 需求id
  demandId: {
    type: String,
    default: null,
  },
  // 客源id
  guestId: {
    type: String,
    default: null,
  },
  // 房源id
  houseId: {
    type: String,
    default: null,
  },
})

// TODO:向UI要默认缺省图
const defaultCover = 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg'
// 选择楼盘最大值
const buildingCardMax = ref(9999)
// 报备客户信息
const ruleFormRef = ref<FormInstance>()
const formState = reactive<CustomerType.ReportForm>({
  demandId: props.demandId,
  // 报备楼盘id
  houseIdList: [],
  // 报备楼盘
  houseList: [] as CustomerType.ReportHouseList[],
  // 看房人
  watcherList: [] as CustomerType.ReportCustomer[],
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      console.log('params::::', formState)
      // 匹配新房中-报备
      if (props.type === 'new-match-add') {
        const params = {
          ...formState,
          houseIdList: formState.houseList.map((v) => v.id),
        }
        console.log('params::::', params)
        requestSaveNewHouseReport(params, emits)
      }

      // 客源需求中-报备
      if (props.type === 'demand-add') {
        const params = {
          ...formState,
          houseIdList: formState.houseList.map((v) => v.id),
        }
        console.log('params::::', params)
        requestSaveNewHouseReport(params, emits)
      }

      // 新房业务记录-编辑报备
      if (props.type === 'new-house-edit') {
        const watchData: any = formState.watcherList[0] || {}
        const params = {
          watcherName: watchData.watcherName,
          watcherTel: watchData.watcherTel,
          watcherRelationType: watchData.watcherRelationType,
          watcherSex: watchData.watcherSex,
          watcherIdCard: watchData.watcherIdCard,
          version: watchData.version,
        }
        requestUpdateNewHouseReport(props.listId, params, emits)
      }
    }
  })
}

const openReportRuleDialog = (row) => {
  openDialog('reportRuleDialog', row)
}

const handleDeleteBuilding = (row) => {
  console.log('🚀 ~ file: ReportDialog.vue ~ line 55 ~ row', row)
  const findIndex = formState.houseList.findIndex((v) => v.id === row.id)
  if (findIndex !== -1) {
    formState.houseList.splice(findIndex, 1)
  }
}

const handleCheckedBuilding = (checkedList) => {
  const convertList = checkedList.map((v) => ({
    id: v.id,
    url: v.url || defaultCover,
    title: v.villageName,
    room: v.room,
    areaMin: v.areaMin,
    areaMax: v.areaMax,
    priceMin: v.priceMin,
    priceMax: v.priceMax,
  }))
  const currentList = [...formState.houseList, ...convertList]
  const uniqueList = objArrUnique(currentList)
  formState.houseList = uniqueList
  closeDialog('checkBuildingDialog')
}

const removeCustomer = (index) => {
  formState.watcherList.splice(index, 1)
}

const addCustomerInfo = () => {
  formState.watcherList.push({
    key: Date.now(),
    watcherRelationType: null,
    watcherName: '',
    watcherSex: null,
    watcherTel: null,
    watcherIdCard: null,
    version: 0,
  })
}

watch(
  () => formState.houseList,
  (nVal, oVal) => {
    // 手动清除表单校验错误信息
    if (nVal?.length > 0) {
      ruleFormRef.value.clearValidate('houseList')
    }
  }
)

const init = async () => {
  // 编辑报备信息时,不能删除楼盘和报备人信息，只能修改信息
  if (props.type === 'new-house-edit') {
    // 设置默认看房人信息
    await setDefaultEditReportInfo(props.listId)
    formState.watcherList = reportDialog.watcherList

    // 设置默认报备楼盘
    await setDefaultHouseList(props.houseId)
    formState.houseList = reportDialog.houseList

    // 设置不允许选择额外的楼盘
    buildingCardMax.value = 1
  }

  // 匹配新房中-新增报备
  if (props.type === 'new-match-add') {
    // 设置默认报备楼盘
    await setDefaultHouseList(props.houseId)
    formState.houseList = reportDialog.houseList

    // 设置默认看房人
    await setDefaultCustomerInfo(props.guestId)
    formState.watcherList = reportDialog.watcherList

    // 设置不允许选择额外的楼盘
    buildingCardMax.value = 1
  }

  // 客源需求中-新增报备，需要带入客源默认第一条数据，作为看房人信息
  if (props.type === 'demand-add') {
    // 设置默认看房人信息
    await setDefaultCustomerInfo(props.guestId)
    formState.watcherList = reportDialog.watcherList
  }
}

init()
</script>

<template>
  <div v-loading="loading" class="report-dialog-container">
    <el-dialog
      :model-value="true"
      draggable
      :fullscreen="true"
      width="960px"
      title="新房报备"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeReportDialog(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon label-width="100px" class="jy-form" :model="formState">
        <TitleBar>
          <template #title>选择报备楼盘</template>
        </TitleBar>
        <el-form-item
          label-width="0"
          prop="houseList"
          :rules="[
            {
              required: true,
              message: '请选择报备楼盘',
              trigger: 'change',
            },
          ]"
        >
          <!-- 报备楼盘 -->
          <!-- openCheckBuildingDialog -->
          <BuildingCard
            :list="formState.houseList"
            :max="buildingCardMax"
            @delete="handleDeleteBuilding"
            @change="openDialog('checkBuildingDialog')"
            @query="openReportRuleDialog"
          />
        </el-form-item>
        <TitleBar>
          <template #title>
            <span>报备客户信息</span>
          </template>
        </TitleBar>
        <div class="basic-form-box">
          <el-row v-for="(item, index) in formState.watcherList" :key="index" class="basic-form-item">
            <el-col :span="4">
              <el-form-item
                :key="item.key"
                label="看房人"
                :prop="'watcherList.' + index + '.watcherRelationType'"
                :rules="[
                  {
                    required: true,
                    message: '请选择看房人',
                    trigger: 'change',
                  },
                ]"
              >
                <el-select
                  v-model="formState.watcherList[index].watcherRelationType"
                  placeholder="请选择看房人"
                  class="jy-el-select"
                >
                  <el-option label="本人" :value="1" />
                  <el-option v-if="index > 0" label="配偶" :value="2" />
                  <el-option v-if="index > 0" label="亲属" :value="3" />
                  <el-option v-if="index > 0" label="朋友" :value="4" />
                  <el-option v-if="index > 0" label="授权委托人" :value="5" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="4">
              <el-form-item
                label="姓名"
                :prop="'watcherList.' + index + '.watcherName'"
                :rules="[
                  {
                    required: true,
                    message: '请输入看房人姓名',
                    trigger: 'change',
                  },
                  {
                    validator: checkChinese,
                    trigger: 'change',
                  },
                ]"
              >
                <el-input v-model="formState.watcherList[index].watcherName" placeholder="请输入看房人姓名" />
              </el-form-item>
            </el-col>
            <el-col :span="4">
              <el-form-item
                label="性别"
                :prop="'watcherList.' + index + '.watcherSex'"
                :rules="[
                  {
                    required: true,
                    message: '请选择客户性别',
                    trigger: 'change',
                  },
                ]"
              >
                <el-radio-group v-model="formState.watcherList[index].watcherSex">
                  <el-radio :label="2">男</el-radio>
                  <el-radio :label="1">女</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
            <el-col :span="4">
              <el-form-item
                label="电话"
                :prop="'watcherList.' + index + '.watcherTel'"
                :rules="[
                  {
                    required: true,
                    message: '请输入看房人电话',
                    trigger: 'blur',
                  },
                  {
                    validator: checkTelRequired,
                    trigger: 'change',
                  },
                ]"
              >
                <el-input
                  v-model="formState.watcherList[index].watcherTel"
                  placeholder="请输入看房人电话"
                  style="width: 180px"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item
                label="身份证号"
                :prop="'watcherList.' + index + '.watcherIdCard'"
                :rules="[
                  {
                    required: false,
                    validator: checkIdCard,
                    trigger: 'change',
                  },
                ]"
              >
                <el-input v-model="formState.watcherList[index].watcherIdCard" placeholder="请输入身份证号" />
              </el-form-item>
            </el-col>
            <el-col v-if="props.type !== 'new-house-edit'" :span="1" :offset="1">
              <el-button type="danger" plain @click="removeCustomer(index)">移 除</el-button>
            </el-col>
          </el-row>
          <div v-if="props.type !== 'new-house-edit'" class="add-btn">
            <el-button type="primary" plain @click="addCustomerInfo">添加看房人</el-button>
          </div>
        </div>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeReportDialog(emits)">取 消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">提 交</el-button>
        </span>
      </template>
      <!-- 查看报备规则 -->
      <ReportRuleDialog
        v-if="dialog['reportRuleDialog']"
        :house-id="dialog.row.id"
        @close="closeDialog('reportRuleDialog')"
      />
    </el-dialog>

    <!-- 选择楼盘 TODO:暴露一个数量字段，用于控制勾选个数 -->
    <CheckBuildingDialog
      v-if="dialog[`checkBuildingDialog`]"
      :max="5"
      @close="closeDialog('checkBuildingDialog')"
      @submit="handleCheckedBuilding"
    />
  </div>
</template>

<style lang="scss" scoped>
.report-dialog-container {
  .basic-form-box {
    .basic-form-item {
      border-bottom: 1px dashed #e4e7ec;
      padding-top: 15px;
    }
    .add-btn {
      display: flex;
      justify-content: center;
      align-items: center;
      padding-top: 10px;
    }
  }
}
</style>
