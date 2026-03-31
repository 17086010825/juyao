<!--
 * @Author: bowen
 * @Date: 2023-01-17 10:25:11
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 09:19:55
 * @Description: 申请报备modal
 * @FilePath: \juyao-platform\src\views\house\newHouse\list\components\TableList\components\ApplicationFilingModal\BillsConfig.vue
-->
<script setup lang="ts">
import AddCustomerModalVue from '@/views/house/newHouse/list/components/TableList/components/ApplicationFilingModal/AddCustomerModal.vue'
import PreviewModalVue from '@/views/house/newHouse/list/components/TableList/components/ApplicationFilingModal/PreviewModal.vue'

import { newHouseDetail } from '@/api/house/newHouse/list'
import { saveNewHouseReport } from '@/api/customer'
import type { FormInstance } from 'element-plus'
import { ElMessage } from 'element-plus'
import useEnum from '@/hook/useEnum'

import {
  checkChinese,
  checkEmail,
  checkIdCard,
  checkTelRequired,
} from '@/utils/form'

import closeSvg from '@/assets/closex.png'

const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  title: {
    type: String,
    required: true,
    default() {
      return ''
    },
  },
  data: {
    type: Object as PropType<any>,
    required: true,
    default() {
      return {}
    },
  },
})

const emits = defineEmits(['close', 'after-modal-submit'])

const { enumMap, initEnum } = useEnum()

const houseInfo = ref<any>({})

const formRef = ref<FormInstance>(null)

const params = reactive({
  // 需求id
  demandId: null,
  // 房源id
  houseIdList: [],
  // 看房人
  watcherList: [],
})

const initWatcher = () => ({
  version: 0,
  watcherName: '',
  watcherTel: '',
  watcherRelationType: '',
  watcherSex: '',
  watcherIdCard: '',
})

const addCustomerModal = reactive({
  visible: false,
  title: '选择客源需求',
  data: {},
})

const previewModal = reactive({
  visible: false,
  title: '查看规则',
  data: {},
})

const demand = ref({})

const handleCallback = (data) => {
  addCustomerModal.visible = false
  demand.value = data
  params.demandId = data.id
}

const save = () => {
  params.houseIdList = [houseInfo.value.id]
  formRef.value.validate(async (state) => {
    if (state) {
      await saveNewHouseReport(params)
      ElMessage.success({
        message: '报备成功!',
      })
      emits('after-modal-submit')
      // 230381199901010491
    }
  })
}

/**
 * @description: 移除客源人
 * @return {*}
 */
const handleRemoveCustomer = () => {
  params.demandId = null
  params.watcherList = []
}

const handleAddWatcherPeople = () => {
  if (params.watcherList.length >= 5) {
    ElMessage.warning({
      message: '最多添加5位看房人',
    })
    return
  }
  params.watcherList.push(initWatcher())
}

/**
 * @description: 移除看房人
 * @param {*} index
 * @return {*}
 */
const handleRemoveCurrent = (index) => {
  params.watcherList.splice(index, 1)
}

const saveBtnDisableStatus = ref(true)

watchEffect(() => {
  if (params.demandId && params.watcherList.length) {
    saveBtnDisableStatus.value = false
  } else {
    saveBtnDisableStatus.value = true
  }
})

watch(
  () => props.data,
  (data) => {
    newHouseDetail({ id: data.id }).then((res) => {
      if (res.code === 200) {
        houseInfo.value = res.data
      }
    })
  },
)
initEnum()
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="title"
    destroy-on-close
    @close="emits('close')"
  >
    <div class="jy-flex-row">
      <el-card :body-style="{ padding: '0px' }">
        <img :src="houseInfo.houseCover" class="image" />
        <div style="padding: 14px">
          <div class="villageName">{{ houseInfo.villageName }}</div>
          <div class="sub">
            户型:{{ `${houseInfo.room?.replace(/,/g, '户室 ,')}户室` }}
          </div>
          <div class="sub">建面:{{ houseInfo.areaBuild }}m²</div>
          <div class="price">
            {{ houseInfo.priceMin }}-{{ houseInfo.priceMax }}元m²
          </div>
          <div>
            <el-link type="primary" @click="previewModal.visible = true"
              >查看规则</el-link
            >
          </div>
        </div>
      </el-card>
    </div>
    <div class="jy-align-center" style="margin: 12px 0">
      报备客户信息:<el-button
        :disabled="Boolean(params.demandId)"
        style="margin-left: 24px"
        @click="addCustomerModal.visible = true"
        >添加客源</el-button
      >
    </div>
    <div v-if="params.demandId" class="jy-flex-row">
      <el-card>
        <div class="jy-align-start jy-justify-between">
          <div style="font-weight: 600; font-size: 20px">{{ demand.name }}</div>
          <div
            style="cursor: pointer; font-size: 18px"
            @click="handleRemoveCustomer"
          >
            <img :src="closeSvg" />
          </div>
        </div>

        <div style="margin-top: 12px">{{ demand.info }}</div>
      </el-card>
    </div>
    <div v-if="params.demandId" class="jy-align-center" style="margin: 12px 0">
      看房人信息:<el-button
        style="margin-left: 24px"
        @click="handleAddWatcherPeople"
        >新增看房人</el-button
      >
    </div>
    <div class="jy-flex-row">
      <el-form ref="formRef" :model="params">
        <div
          v-for="(item, index) in params.watcherList"
          :key="index"
          class="jy-flex-col"
          style="margin-bottom: 48px"
        >
          <el-form-item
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
            <div class="jy-flex-row">
              <el-select
                v-model="item.watcherRelationType"
                placeholder="请选择看房人关系"
              >
                <el-option
                  v-for="i in enumMap['guest_relation']"
                  :key="i.code"
                  :label="i.label"
                  :value="i.code"
                />
              </el-select>
              <el-link
                style="white-space: nowrap; margin-left: 12px"
                type="primary"
                @click="handleRemoveCurrent(index)"
                >移除看房人</el-link
              >
            </div>
          </el-form-item>
          <el-form-item
            label="姓名"
            :prop="'watcherList.' + index + '.watcherName'"
            :rules="[
              {
                required: true,
                message: '请输入看房人姓名',
                trigger: 'blur',
              },
              {
                validator: checkChinese,
                trigger: 'blur',
              },
            ]"
          >
            <el-input
              v-model="item.watcherName"
              placeholder="请输入看房人姓名"
            />
          </el-form-item>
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
            <el-radio-group v-model="item.watcherSex">
              <el-radio
                v-for="sex in enumMap['UserSexEnum']"
                :key="sex.code"
                :label="sex.code"
                size="large"
                >{{ sex.label }}</el-radio
              >
            </el-radio-group>
          </el-form-item>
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
            <el-input v-model="item.watcherTel" placeholder="请输入电话号" />
          </el-form-item>
          <el-form-item
            label="身份证"
            :prop="'watcherList.' + index + '.watcherIdCard'"
            :rules="[
              {
                required: false,
                validator: checkIdCard,
                trigger: 'blur',
              },
            ]"
          >
            <el-input v-model="item.watcherIdCard" placeholder="请输入身份证" />
          </el-form-item>
        </div>
      </el-form>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :disabled="saveBtnDisableStatus" @click="save"
          >保 存</el-button
        >
      </div>
    </template>
  </el-dialog>
  <AddCustomerModalVue
    :visible="addCustomerModal.visible"
    :title="addCustomerModal.title"
    @close="addCustomerModal.visible = false"
    @after-modal-submit="handleCallback"
  />
  <PreviewModalVue
    :id="houseInfo.id"
    :visible="previewModal.visible"
    :title="previewModal.title"
    @close="previewModal.visible = false"
  />
</template>

<style lang="scss" scoped>
.villageName {
  font-weight: 600;
  font-size: 17px;
}

.image {
  width: 300px;
  height: 240px;
  min-width: 300px;
  min-height: 240px;
}

.sub {
  font-weight: 400;
  font-size: 15px;
}
.price {
  color: #ff5e21;
}
:deep(.el-form-item) {
  align-items: center;
}
</style>
