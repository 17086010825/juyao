<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-15 09:30:15
 * @Description: modal模板
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import useRuleEnum from '../../../../hooks/useRuleEnum'
import { saveRule, updateRule } from '@/api/house/newHouse/detail/commissionRule'
import { getPartnersOption } from '@/api/house/newHouse/platformConfiguration'
import { checkNumberWith2Point } from '@/utils/form'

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
  type: {
    type: String,
    default() {
      return 'add'
    },
  },
  data: {
    type: Object as PropType<any>,
    default() {
      return {}
    },
  },
  houseInfo: {
    type: Object as PropType<any>,
    default() {
      return {}
    },
  },
})

const emits = defineEmits(['close', 'after-modal-submit'])

const defaultParams = () => ({})

const isZFBData = ref(false)

// 按钮提交loading
const submitLoading = ref(false)

// modal form ref
const modalFormRef = ref(null)

const form = reactive<any>(defaultParams())

const rules = reactive({
  platformType: [{ required: true, message: '请选择平台类型', trigger: 'check' }],
  platformId: [{ required: true, message: '请选择合作方', trigger: 'check' }],
  commissionType: [{ required: true, message: '请选择佣金类型', trigger: 'check' }],
  // commissionAmount: [{ required: true, message: '请输入佣金金额', trigger: 'blur' }],
  // commissionTaxPoint: [{ required: true, message: '请输入税点', trigger: 'blur' }],
  // firmCommissionAmount: [{ required: true, message: '请输入佣金金额', trigger: 'blur' }],
  // firmCommissionTaxPoint: [{ required: true, message: '请输入公司税点', trigger: 'blur' }],
  // shopCommissionAmount: [{ required: true, message: '请输入佣金金额', trigger: 'blur' }],
  invoiceType: [{ required: true, message: '请选择发票类型', trigger: 'check' }],
  settlementMode: [{ required: true, message: '请选择结佣方式', trigger: 'check' }],
  startDate: [{ required: true, message: '请选择开始时间', trigger: 'check' }],
  endDate: [{ required: false, message: '请选择结束时间', trigger: 'check' }],
  remarks: [
    { required: false, message: '请输入备注', trigger: 'blur' },
    { max: 200, message: '最多输入200字', trigger: 'blur' },
  ],
})
const partnersOption = ref()
const { commissionType } = useRuleEnum()

const submit = () => {
  // 提交时进行表单校验
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      const fn = props.type === 'add' ? saveRule : updateRule
      // 新增状态version为0
      if (props.type === 'add') {
        form.version = 0
      }
      // 赋值id和name
      form.houseId = props.houseInfo.id
      form.houseName = props.houseInfo.villageName
      fn(form)
        .then(() => {
          ElMessage({
            type: 'success',
            message: props.type === 'add' ? '新增成功！' : '修改成功！',
          })
          emits('after-modal-submit')
        })
        .catch(() => {
          submitLoading.value = false
        })
    }
  })
}

// modal被打开时执行
watch(
  () => props.visible,
  () => {
    if (props.visible) {
      console.log(props)
      console.log(props.houseInfo)

      getPartnersOption().then((res) => {
        partnersOption.value = res.data
      })

      if (props.type === 'edit' && props.data.size) {
        for (const iterator of props.data) {
          form[iterator[0]] = iterator[1]
        }
        if (props.data.zfbId === 0) {
          isZFBData.value = false
        } else {
          isZFBData.value = true
        }
      } else {
        for (const key in form) {
          if (Object.prototype.hasOwnProperty.call(form, key)) {
            form[key] = null
          }
        }

        isZFBData.value = false
      }
    } else {
      Object.assign(form, defaultParams())
    }
  }
)
</script>

<template>
  <el-dialog :model-value="visible" :title="title" destroy-on-close @close="emits('close')">
    <el-form ref="modalFormRef" :model="form" :rules="rules">
      <el-form-item>
        <el-col :span="12">
          <el-form-item label="楼盘名称:" :required="true">{{ houseInfo.villageName }} </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="区域:" label-width="73px" :required="true">
            {{ houseInfo.regionName }}-{{ houseInfo.areaName }}</el-form-item
          >
        </el-col>
      </el-form-item>
      <el-form-item>
        <el-col :span="12">
          <el-form-item prop="platformType" label="平台类型:">
            <el-select v-model="form.platformType" placeholder="请选择平台类型" :disabled="isZFBData">
              <el-option
                v-for="item in [
                  {
                    code: '1',
                    label: '平台',
                  },
                  {
                    code: '2',
                    label: '直签',
                  },
                ]"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item prop="platformId" label="合作方:" label-width="82px">
            <el-select v-model="form.platformId" placeholder="请选择合作方" :disabled="isZFBData">
              <el-option v-for="item in partnersOption" :key="item.id" :label="item.name" :value="item.id" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-form-item>
      <el-form-item>
        <el-col :span="12">
          <el-form-item prop="commissionType" label="佣金类型:">
            <el-select v-model="form.commissionType" placeholder="请选择佣金类型" :disabled="isZFBData">
              <el-option
                v-for="item in [
                  {
                    code: '1',
                    label: '佣金金额',
                  },
                  {
                    code: '2',
                    label: '面积计算',
                  },
                  {
                    code: '3',
                    label: '成交金额百分比',
                  },
                  {
                    code: '4',
                    label: '计算公式',
                  },
                ]"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-form-item>
      <el-form-item v-if="form.commissionType == 4">
        <el-col :span="24">
          <div style="color: #f53f3f">
            <div>
              【规则】：公式中不允许出现 “空格”，所有符号都为 “英文符号”，不允许出现 “%”，如有 “%”
              请转化为小数，总佣金为成交金额,标注为 “a”
            </div>
            <div>例：(1.4%-600)*95%，公式为 (a*0.014-600)*0.95；</div>
            <div>1.9%-570，公式为 a*0.019-570</div>
          </div>
        </el-col>
      </el-form-item>
      <el-form-item>
        <el-col :span="12">
          <!-- TODO:公式计算缺少 -->
          <el-form-item
            prop="commissionAmount"
            label="总佣金:"
            label-width="82px"
            :rules="[
              { required: true, message: form.commissionType == 4 ? '请输入公式' : '请输入佣金金额', trigger: 'blur' },
            ]"
          >
            <el-input
              v-if="form.commissionType == 4"
              v-model.trim="form.commissionAmount"
              placeholder="请输入公式"
              style="width: 214px"
            />

            <el-input
              v-else
              v-model.trim="form.commissionAmount"
              v-number="5"
              placeholder="请输入佣金金额"
              style="width: 214px"
            >
              <template v-if="form.commissionType && form.commissionType !== '4'" #append>{{
                commissionType[form.commissionType]
              }}</template>
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item prop="commissionTaxPoint" label="总税点:" label-width="82px">
            <el-input
              v-model.trim="form.commissionTaxPoint"
              v-number="2"
              placeholder="请输入税点"
              style="width: 214px"
              :disabled="isZFBData"
            >
              <template #append>%</template>
            </el-input>
          </el-form-item>
        </el-col>
      </el-form-item>
      <el-form-item>
        <el-col :span="12">
          <el-form-item
            prop="firmCommissionAmount"
            label="公司佣金:"
            :rules="[
              { required: true, message: form.commissionType == 4 ? '请输入公式' : '请输入佣金金额', trigger: 'blur' },
            ]"
          >
            <el-input
              v-if="form.commissionType == 4"
              v-model.trim="form.firmCommissionAmount"
              placeholder="请输入公式"
              style="width: 214px"
            />

            <el-input
              v-else
              v-model.trim="form.firmCommissionAmount"
              v-number="5"
              placeholder="请输入佣金金额"
              style="width: 214px"
            >
              <template v-if="form.commissionType && form.commissionType !== '4'" #append>{{
                commissionType[form.commissionType]
              }}</template>
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item
            prop="shopCommissionAmount"
            label="门店佣金:"
            :rules="[
              { required: true, message: form.commissionType == 4 ? '请输入公式' : '请输入佣金金额', trigger: 'blur' },
            ]"
          >
            <el-input
              v-if="form.commissionType == 4"
              v-model.trim="form.shopCommissionAmount"
              placeholder="请输入公式"
              style="width: 214px"
            />

            <el-input
              v-else
              v-model.trim="form.shopCommissionAmount"
              v-number="5"
              placeholder="请输入佣金金额"
              style="width: 214px"
            >
              <template v-if="form.commissionType && form.commissionType !== '4'" #append>{{
                commissionType[form.commissionType]
              }}</template>
            </el-input>
          </el-form-item>
        </el-col>
        <!-- <el-col :span="12">
          <el-form-item prop="firmCommissionTaxPoint" label="公司税点:">
            <el-input v-model.trim="form.firmCommissionTaxPoint" v-number="2" placeholder="请输入税点" style="width: 214px">
              <template #append>%</template>
            </el-input>
          </el-form-item>
        </el-col> -->
      </el-form-item>
      <el-form-item>
        <el-col :span="12">
          <el-form-item prop="invoiceType" label="发票类型:">
            <el-select v-model="form.invoiceType" placeholder="请选择发票类型">
              <el-option
                v-for="item in [
                  {
                    code: '1',
                    label: '专票',
                  },
                  {
                    code: '2',
                    label: '普票',
                  },
                  {
                    code: '3',
                    label: '电子票',
                  },
                  {
                    code: '4',
                    label: '无税点',
                  },
                ]"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item prop="settlementMode" label="结佣方式:">
            <el-select v-model="form.settlementMode" placeholder="请选择结佣方式">
              <el-option
                v-for="item in [
                  {
                    code: '1',
                    label: '回全款',
                  },
                  {
                    code: '2',
                    label: '回首付',
                  },
                  {
                    code: '3',
                    label: '网签',
                  },
                ]"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-form-item>
      <el-form-item>
        <el-col :span="12">
          <el-form-item prop="startDate" label="开始时间:">
            <el-date-picker
              v-model="form.startDate"
              type="date"
              placeholder="请选择开始时间"
              value-format="YYYY-MM-DD"
              :disabled="isZFBData"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item prop="endDate" label="结束时间:">
            <el-date-picker
              v-model="form.endDate"
              type="date"
              placeholder="请选择结束时间"
              format="YYYY/MM/DD"
              value-format="YYYY-MM-DD"
              :disabled="isZFBData"
            />
          </el-form-item>
        </el-col>
      </el-form-item>
      <el-form-item prop="remarks" label="备注:" label-width="82px">
        <el-input
          v-model="form.remarks"
          type="textarea"
          :rows="3"
          placeholder="请输入佣金规则详情"
          :disabled="isZFBData"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
