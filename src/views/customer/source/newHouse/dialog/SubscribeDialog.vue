<!--
 * @Description:新房业务记录-认购
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-18 11:03:49
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 17:51:27
-->
<script setup lang="ts">
import { leftAssign } from '@hz_org/utils'
import type { FormInstance } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/newHouse/types'
import useSubscribeDialog from '@/views/customer/source/newHouse/hook/useSubscribeDialog'
import CheckTungDialog from '@/views/customer/source/newHouse/dialog/CheckTungDialog.vue'
import CommissionRuleDialog from '@/views/customer/source/newHouse/dialog/CommissionRuleDialog.vue'
import { checkChinese, checkIdCard, checkTelRequired } from '@/utils/form'
import { isLoading as loading } from '@/utils/http'
import useUpload from '@/hook/useUpload'
import useDialog from '@/hook/useDialog'

const { dialog, openDialog, closeDialog } = useDialog()
const { token, action } = useUpload()
const {
  subscribeDialog,
  initEnums,
  enumMap,
  requestSubscribeInfo,
  requestReportInfo,
  requestSaveSubscribe,
  requestUpdateSubscribe,
  closeSubscribeDialog,
} = useSubscribeDialog()

const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 报备id
  taskId: {
    type: String,
    required: true,
  },
  // 新房id
  houseId: {
    type: String,
    required: true,
  },
  // add: 认购 edit:编辑认购信息
  type: {
    type: String as PropType<'add' | 'edit'>,
  },
})
const ruleFormRef = ref<FormInstance>()
const formState = reactive<CustomerType.SubscribeForm>({
  // 报备id
  taskId: null,
  id: null,
  guestName: null,
  guestSex: null,
  guestTel: null,
  guestIdCard: null,
  guestAddress: null,
  houseName: null,
  tungNo: null,
  tungUnit: null,
  houseNo: null,
  numBedroom: null,
  numLivingRoom: null,
  numKitchen: null,
  numRestRoom: null,
  numBalcony: null,
  area: null,
  totalPrice: null,
  price: null,
  payType: null,
  depositPrice: null,
  commissionRulesId: null,
  remark: null,
  subscriptionUrl: [],
  version: 0,
})

// 佣金规则信息
const commissionRuleData = reactive({
  // 合作方
  platformId: null,
  platformName: null,
  // 平台类型
  platformTypeName: null,
  // 门店佣金
  shopCommissionAmount: null,
  // 税点
  commissionTaxPoint: null,
  // 开始日期
  startDate: null,
  // 截止日期
  endDate: null,
  // 结佣方式
  settlementModeName: null,
  // 备注
  remarks: null,
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      console.log('params::::', formState)

      // 认购
      if (props.type === 'add') {
        requestSaveSubscribe(formState, emits)
      }

      // 编辑认购
      if (props.type === 'edit') {
        requestUpdateSubscribe(formState, emits)
      }
    }
  })
}

const handleUpload = (imgList: string[]) => {
  formState.subscriptionUrl = imgList
}

// 选择佣金规则回调
const handleSubmitCommissionRule = (row) => {
  closeDialog('commissionRuleDialog')
  // 合并数据
  console.log('row::', row)
  formState.commissionRulesId = row.id
  // 合作方
  commissionRuleData.platformId = row.platformId
  commissionRuleData.platformName = row.platformName
  // 平台类型
  commissionRuleData.platformTypeName = row.platformTypeName
  // 门店佣金
  commissionRuleData.shopCommissionAmount = row.shopCommissionAmount
  // 税点
  commissionRuleData.commissionTaxPoint = row.commissionTaxPoint
  // 开始日期
  commissionRuleData.startDate = row.startDate
  // 截止日期
  commissionRuleData.endDate = row.endDate
  // 结佣方式
  commissionRuleData.settlementModeName = row.settlementModeName
  // 备注
  commissionRuleData.remarks = row.remarks
}

// 寻选择座栋回调
const handleSubmitCheckTungDialog = (row) => {
  closeDialog('checkTungDialog')
  const tungRow = row.tung
  const unitRow = row.unit
  const roomRow = row.room

  // 座栋号
  formState.tungNo = row.tung.name
  // 单元号
  formState.tungUnit = row.unit.name
  // 户室
  formState.houseNo = row.room.name
}

// 面积
watch(
  () => formState.area,
  (nVal, oVal) => {
    if (nVal && formState.totalPrice) {
      const price = (Number(formState.totalPrice) * 1000000) / (Number(nVal) * 1000000)
      formState.price = Number(price).toFixed(0)
    }
  }
)

watch(
  () => formState.totalPrice,
  (nVal, oVal) => {
    if (nVal && formState.area) {
      const price = (Number(nVal) * 1000000) / (Number(formState.area) * 1000000)
      formState.price = Number(price).toFixed(0)
    }
  }
)

const init = async () => {
  console.log('type:::::::', props.type)
  initEnums()
  // 认购:获取报备人信息
  if (props.type === 'add') {
    await requestReportInfo(props.taskId)
    const reportData = subscribeDialog.reportData || {}
    formState.guestName = reportData.watcherName || ''
    formState.guestSex = reportData.watcherSex || ''
    formState.guestTel = reportData.watcherTel || ''
    formState.guestIdCard = reportData.watcherIdCard || ''
    formState.taskId = props.taskId
    formState.houseName = reportData.houseName || ''
  }

  // 编辑认购
  if (props.type === 'edit') {
    await requestSubscribeInfo(props.taskId)
    const convertData = leftAssign(formState, subscribeDialog.basicData)
    Object.assign(formState, convertData)

    // 佣金规则回显
    const basicData = subscribeDialog.basicData || {}
    const CommissionRule = basicData.houseNewsCommissionRuleCompanyVO

    // 合作方
    commissionRuleData.platformId = CommissionRule.platformId
    commissionRuleData.platformName = CommissionRule.platformName
    commissionRuleData.platformTypeName = CommissionRule.platformTypeName
    commissionRuleData.shopCommissionAmount = CommissionRule.shopCommissionAmount
    commissionRuleData.commissionTaxPoint = CommissionRule.commissionTaxPoint
    commissionRuleData.startDate = CommissionRule.startDate
    commissionRuleData.endDate = CommissionRule.endDate
    commissionRuleData.settlementModeName = CommissionRule.settlementModeName
    commissionRuleData.remarks = CommissionRule.remarks
  }
}

init()
</script>

<template>
  <div v-loading="loading" class="subscribe-dialog-container">
    <el-dialog
      :model-value="true"
      draggable
      :fullscreen="true"
      width="460px"
      title="认购"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeSubscribeDialog(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon label-width="100px" class="jy-form" :model="formState">
        <TitleBar><template #title>认购人信息</template></TitleBar>
        <el-row>
          <el-col :span="6">
            <el-form-item
              label="姓名"
              prop="guestName"
              :rules="[
                {
                  required: true,
                  message: '请输入认购人姓名',
                  trigger: 'blur',
                },
                {
                  min: 1,
                  max: 50,
                  trigger: 'change',
                  validator: checkChinese,
                },
              ]"
            >
              <el-input v-model="formState.guestName" placeholder="请输入认购人姓名" />
            </el-form-item>
          </el-col>
          <el-col :span="6" :offset="2">
            <el-form-item
              label="性别"
              prop="guestSex"
              :rules="[
                {
                  required: true,
                  message: '请选择认购人性别',
                  trigger: 'change',
                },
              ]"
            >
              <el-select v-model="formState.guestSex" placeholder="请选择认购人性别" filterable class="jy-el-select">
                <el-option label="男" :value="2" />
                <el-option label="女" :value="1" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item
              label="电话"
              prop="guestTel"
              :rules="[
                {
                  required: true,
                  message: '请输入认购人电话',
                  trigger: 'blur',
                },
                {
                  validator: checkTelRequired,
                  trigger: 'change',
                },
              ]"
            >
              <el-input v-model="formState.guestTel" placeholder="请输入认购人电话" />
            </el-form-item>
          </el-col>
          <el-col :span="6" :offset="2">
            <el-form-item
              label="身份证号"
              prop="guestIdCard"
              :rules="[
                {
                  required: true,
                  message: '请输入身份证号',
                  trigger: 'blur',
                },
                {
                  validator: checkIdCard,
                  trigger: 'change',
                },
              ]"
            >
              <el-input v-model="formState.guestIdCard" placeholder="请输入身份证号" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="14">
            <el-form-item
              label="联系地址"
              prop="guestAddress"
              :rules="[
                {
                  required: true,
                  message: '请输入联系地址',
                  trigger: 'blur',
                },
                {
                  min: 1,
                  max: 100,
                  message: '100个字符以内',
                  trigger: 'blur',
                },
              ]"
            >
              <el-input v-model="formState.guestAddress" placeholder="请输入联系地址" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row class="padding-b20 padding-l100">
          <el-col :span="14" class="tip-wrap">
            如果认购人不是看房人本人（必须是直系亲属），请在补充说明中写明，并且上传相关凭证
          </el-col>
        </el-row>
        <TitleBar><template #title>认购信息</template></TitleBar>
        <el-row>
          <el-col :span="6">
            <el-form-item label="楼盘名称">
              {{ formState.houseName || '-' }}
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="16">
            <el-form-item label="成交房号" class="tung-wrap" required>
              <el-form-item
                prop="tungNo"
                :rules="[
                  {
                    required: true,
                    message: '请输入',
                    trigger: 'blur',
                  },
                ]"
              >
                <el-input v-model="formState.tungNo" disabled placeholder="请输入">
                  <template #append>座栋</template>
                </el-input>
              </el-form-item>
              <el-form-item
                prop="tungUnit"
                :rules="[
                  {
                    required: true,
                    message: '请输入',
                    trigger: 'blur',
                  },
                ]"
              >
                <el-input v-model="formState.tungUnit" disabled placeholder="请输入">
                  <template #append>单元</template>
                </el-input>
              </el-form-item>
              <el-form-item
                prop="houseNo"
                :rules="[
                  {
                    required: true,
                    message: '请输入',
                    trigger: 'blur',
                  },
                ]"
              >
                <el-input v-model="formState.houseNo" disabled placeholder="请输入">
                  <template #append>户</template>
                </el-input>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" link @click="openDialog('checkTungDialog')">选择房号</el-button>
              </el-form-item>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="成交户型" class="house-type" required>
              <el-form-item
                prop="numBedroom"
                :rules="[
                  {
                    required: true,
                    message: '请输入',
                    trigger: 'blur',
                  },
                ]"
              >
                <el-input v-model="formState.numBedroom" v-number placeholder="请输入">
                  <template #append>室</template>
                </el-input>
              </el-form-item>
              <el-form-item
                prop="numLivingRoom"
                :rules="[
                  {
                    required: true,
                    message: '请输入',
                    trigger: 'blur',
                  },
                ]"
              >
                <el-input v-model="formState.numLivingRoom" v-number placeholder="请输入">
                  <template #append>厅</template>
                </el-input>
              </el-form-item>
              <el-form-item
                prop="numKitchen"
                :rules="[
                  {
                    required: true,
                    message: '请输入',
                    trigger: 'blur',
                  },
                ]"
              >
                <el-input v-model="formState.numKitchen" v-number placeholder="请输入">
                  <template #append>厨</template>
                </el-input>
              </el-form-item>
              <el-form-item
                prop="numRestRoom"
                :rules="[
                  {
                    required: true,
                    message: '请输入',
                    trigger: 'blur',
                  },
                ]"
              >
                <el-input v-model="formState.numRestRoom" v-number placeholder="请输入">
                  <template #append>卫</template>
                </el-input>
              </el-form-item>
              <el-form-item
                prop="numBalcony"
                :rules="[
                  {
                    required: true,
                    message: '请输入',
                    trigger: 'blur',
                  },
                ]"
              >
                <el-input v-model="formState.numBalcony" v-number placeholder="请输入">
                  <template #append>阳台</template>
                </el-input>
              </el-form-item>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item
              label="成交面积"
              prop="area"
              :rules="[
                {
                  required: true,
                  message: '请输入成交面积',
                  trigger: 'blur',
                },
              ]"
            >
              <el-input v-model="formState.area" v-number placeholder="请输入成交面积">
                <template #append>㎡</template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6" :offset="2">
            <el-form-item
              label="成交总价"
              prop="totalPrice"
              :rules="[
                {
                  required: true,
                  message: '请输入成交总价',
                  trigger: 'blur',
                },
              ]"
            >
              <el-input v-model="formState.totalPrice" placeholder="请输入成交总价">
                <template #append>元</template>
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item
              label="认购单价"
              prop="price"
              :rules="[
                {
                  required: true,
                  message: '请输入认购单价',
                  trigger: 'blur',
                },
              ]"
            >
              <el-input v-model="formState.price" disabled placeholder="认购单价由系统自动计算">
                <template #append>元/㎡</template>
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item
              label="付款方式"
              prop="payType"
              :rules="[
                {
                  required: true,
                  message: '请选择付款方式',
                  trigger: 'change',
                },
              ]"
            >
              <el-select v-model="formState.payType" placeholder="请选择付款方式" filterable class="jy-el-select">
                <el-option
                  v-for="item in enumMap['PayTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6" :offset="2">
            <el-form-item
              label="认购定金"
              prop="depositPrice"
              :rules="[
                {
                  required: false,
                  message: '请输入认购定金',
                  trigger: 'blur',
                },
              ]"
            >
              <el-input v-model="formState.depositPrice" v-number placeholder="请输入" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item
              label="佣金规则"
              prop="commissionRulesId"
              :rules="[
                {
                  required: true,
                  message: '请选择佣金规则',
                  trigger: 'blur',
                },
              ]"
            >
              <div class="commission-rule-wrap">
                <div>
                  <el-descriptions class="des-table" :column="4" border>
                    <el-descriptions-item width="100px">
                      <template #label>
                        <div class="cell-item">合作方</div>
                      </template>
                      {{ commissionRuleData.platformName || '-' }}
                    </el-descriptions-item>
                    <el-descriptions-item width="100px">
                      <template #label>
                        <div class="cell-item">平台类型</div>
                      </template>
                      {{ commissionRuleData.platformTypeName || '-' }}
                    </el-descriptions-item>
                    <el-descriptions-item width="100px">
                      <template #label>
                        <div class="cell-item">门店佣金</div>
                      </template>
                      {{ commissionRuleData.shopCommissionAmount || '-' }}
                    </el-descriptions-item>
                    <el-descriptions-item width="100px">
                      <template #label>
                        <div class="cell-item">税点</div>
                      </template>
                      {{ commissionRuleData.commissionTaxPoint || '-' }}
                    </el-descriptions-item>
                  </el-descriptions>
                  <el-descriptions class="des-table" :column="4" border>
                    <el-descriptions-item width="100px">
                      <template #label>
                        <div class="cell-item">开始时间</div>
                      </template>
                      {{ commissionRuleData.startDate || '-' }}
                    </el-descriptions-item>
                    <el-descriptions-item width="100px">
                      <template #label>
                        <div class="cell-item">结束时间</div>
                      </template>
                      {{ commissionRuleData.endDate || '-' }}
                    </el-descriptions-item>
                    <el-descriptions-item width="100px">
                      <template #label>
                        <div class="cell-item">结佣方式</div>
                      </template>
                      {{ commissionRuleData.settlementModeName || '-' }}
                    </el-descriptions-item>
                  </el-descriptions>
                  <el-descriptions class="des-table" :column="2" border>
                    <el-descriptions-item width="100px">
                      <template #label>
                        <div class="cell-item">备注</div>
                      </template>
                      {{ commissionRuleData.remarks || '-' }}
                    </el-descriptions-item>
                  </el-descriptions>
                </div>
                <el-button type="primary" link @click="openDialog('commissionRuleDialog')">{{
                  formState.commissionRulesId ? '重新选择' : '选择佣金规则'
                }}</el-button>
              </div>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="14">
            <el-form-item
              label="补充说明"
              prop="remark"
              :rules="[
                {
                  required: false,
                  min: 1,
                  max: 1000,
                  trigger: 'change',
                  message: '1~1000个字符',
                },
              ]"
            >
              <el-input
                v-model="formState.remark"
                type="textarea"
                :autosize="{ minRows: 3, maxRows: 5 }"
                show-word-limit
                maxlength="1000"
                placeholder="请输入补充说明"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="14">
            <el-form-item
              label="认购图片"
              prop="subscriptionUrl"
              :rules="[
                {
                  required: true,
                  message: '请输入',
                  trigger: 'blur',
                },
              ]"
            >
              <ImageUpload
                file-type="business_guest_house_task"
                :action="action"
                :token="token"
                :img-list="formState.subscriptionUrl"
                :width="140"
                :height="120"
                @upload="handleUpload"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeSubscribeDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 选择座栋 -->
    <CheckTungDialog
      v-if="dialog[`checkTungDialog`]"
      :house-id="props.houseId"
      @close="closeDialog('checkTungDialog')"
      @submit="handleSubmitCheckTungDialog"
    />

    <!-- 选择佣金规则 -->
    <CommissionRuleDialog
      v-if="dialog[`commissionRuleDialog`]"
      :id="props.taskId"
      :house-id="props.houseId"
      @close="closeDialog('commissionRuleDialog')"
      @submit="handleSubmitCommissionRule"
    />
  </div>
</template>

<style lang="scss" scoped>
.subscribe-dialog-container {
  .tip-wrap {
    color: #f46a33;
  }
  .padding-b20 {
    padding-bottom: 20px;
  }
  .padding-l100 {
    padding-left: 100px;
  }
  .commission-rule-wrap {
    display: flex;
    align-items: flex-start;
    gap: 20px;
  }
  :deep(.el-dialog__body) {
    padding-top: 10px;
    padding-bottom: 0;
  }
  :deep(.house-type .el-form-item__content) {
    display: flex;
    gap: 10px;
    width: 156px;
  }
  :deep(.tung-wrap .el-form-item__content) {
    display: flex;
    gap: 10px;
    width: 156px;
  }
}
</style>
