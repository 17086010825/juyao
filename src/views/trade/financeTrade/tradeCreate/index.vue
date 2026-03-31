<script setup lang="ts">
import ChoosePassenger from '@/views/trade/components/ChoosePassenger.vue'
import useDialog from '@/hook/useDialog'
import useBank from '@/hook/useBank'
import useEnum from '@/hook/useEnum'
import { useUserStore } from '@/store/modules/user'
import TradeCreateSuccess from '../../components/TradeCreateSuccess.vue'
import {
  financeTradeDetail,
  financeTradeSave,
  financeTradeUpdate,
} from '@/api/trade/finance'
import { useRouter } from 'vue-router'
import { getTreeNodePath } from '@/utils/utils'

const query = useRouter().currentRoute.value.query
// 页面类型
const pageType: 'new' | 'edit' = (query.type as any) ?? 'new'
// 客户id

// 交易id
const dealId = query.id

const { getBankCardInfo, bankCardInfo } = useBank()
const { initEnum, enumMap } = useEnum()
const { username } = useUserStore()
const formData = reactive({
  loanAmount: null,
  loanType: '',
  loanBank: '',
  loanTerm: '',
  commission: null,
  intermediary: '',
  creditOfficer: '',
  loanPrice: '',
  commissionAmount: '',
  middleSide: '',
  loanOfficer: '',
  loanOfficerList: [],
  remark: '',
  demandId: '',
})
const passengerInfo = reactive({
  guestName: '',
  guestTel: '',
})
watch(
  () => formData.loanOfficerList,
  () => {
    formData.loanOfficer =
      formData.loanOfficerList[formData.loanOfficerList.length - 1]
  },
  { deep: true },
)
const formRef = ref()
const router = useRouter()
const { openDialog, dialog, closeDialog } = useDialog()

async function onSubmit() {
  formRef.value.validate((flag) => {
    if (flag) {
      const api = pageType === 'new' ? financeTradeSave : financeTradeUpdate
      api(formData).then((res: any) => {
        openDialog('complete', res.data)
      })
    }
  })
}
function passengerComplete(data) {
  formData.demandId = data.id
  Object.assign(passengerInfo, data)
  closeDialog('passenger')
}
function onClose() {
  router.back()
}

async function init() {
  getBankCardInfo()
  initEnum()
  if (pageType === 'edit') {
    const res: any = await financeTradeDetail({ id: dealId })
    Object.assign(formData, res.data)
    formData.demandId = res.data.id
    Object.assign(passengerInfo, res.data)
  }
}
// 人员回显
const handlePeopleSearchReady = (tree) => {
  formData.loanOfficerList = getTreeNodePath(tree, formData.loanOfficer, 'id')
}
init()
</script>
<template>
  <div class="box">
    <el-form
      label-width="100px"
      :model="formData"
      ref="formRef"
      class="px-50px"
    >
      <section>
        <header>
          <div class="flex justify-between">
            <div>客户信息</div>
            <div
              v-if="pageType === 'new'"
              class="text-blue-500 cursor-pointer"
              @click="openDialog('passenger')"
            >
              选择客源
            </div>
          </div>
          <div class="pb-20px pt-13px">
            <hr />
          </div>
        </header>
        <main>
          <div class="grid grid-cols-2 gap-x-90px">
            <el-form-item label="客户姓名">
              {{ passengerInfo.guestName }}
            </el-form-item>
            <el-form-item label="客户电话">
              {{ passengerInfo.guestTel }}
            </el-form-item>
          </div>
        </main>
      </section>
      <section>
        <header class="mt-20px">
          <div>交易信息</div>
          <div class="pb-20px pt-13px">
            <hr />
          </div>
        </header>
        <main>
          <div class="grid grid-cols-2 gap-x-90px">
            <el-form-item
              label="贷款金额"
              prop="loanPrice"
              :rules="[
                {
                  required: true,
                  message: '请填写贷款金额',
                  trigger: 'blur',
                },
              ]"
            >
              <el-input
                v-model="formData.loanPrice"
                v-number="6"
                placeholder="请填写贷款金额"
                ><template #append>万元</template></el-input
              >
            </el-form-item>
            <el-form-item
              label="贷款类型"
              prop="loanType"
              :rules="[
                {
                  required: true,
                  message: '请选择贷款类型',
                  trigger: 'blur',
                },
              ]"
            >
              <el-select
                v-model="formData.loanType"
                class="w-full"
                placeholder="请选择贷款类型"
              >
                <el-option
                  v-for="item in enumMap['guest_loan_type']"
                  :label="item.label"
                  :value="item.code"
                  :key="item.code"
                />
              </el-select>
            </el-form-item>
            <el-form-item
              label="贷款银行"
              prop="loanBank"
              :rules="[
                {
                  required: true,
                  message: '请填写贷款银行',
                  trigger: 'change',
                },
              ]"
            >
              <el-select
                v-model="formData.loanBank"
                class="w-full"
                placeholder="请填写贷款银行"
              >
                <el-option
                  v-for="item in bankCardInfo"
                  :label="item.bankMsg"
                  :value="item.cardCode"
                  :key="item.cardCode"
                />
              </el-select>
            </el-form-item>
            <el-form-item
              label="贷款期限"
              prop="loanTerm"
              :rules="[
                {
                  required: true,
                  message: '请选择贷款期限',
                  trigger: 'change',
                },
              ]"
            >
              <el-select
                v-model="formData.loanTerm"
                class="w-full"
                placeholder="请选择贷款期限"
              >
                <el-option
                  v-for="item in enumMap['guest_loan_term']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
            <el-form-item
              label="佣金"
              prop="commissionAmount"
              :rules="[
                {
                  required: true,
                  message: '请填写佣金金额',
                  trigger: 'blur',
                },
              ]"
            >
              <el-input
                v-model="formData.commissionAmount"
                v-number="2"
                placeholder="请填写佣金金额"
              >
                <template #append> 元 </template>
              </el-input>
            </el-form-item>
            <el-form-item label="居间方" prop="middleSide">
              <el-input
                v-model="formData.middleSide"
                :maxlength="100"
                placeholder="(非必填) 请填写居间方"
              />
            </el-form-item>
          </div>
          <header class="mt-40px">
            <div>交易信息</div>
            <div class="pb-20px pt-13px">
              <hr />
            </div>
          </header>
          <div class="grid grid-cols-2 gap-x-90px">
            <el-form-item label="信贷专员" prop="creditOfficer">
              <PeopleSearch
                v-if="pageType === 'new' || formData.id"
                v-model="formData.loanOfficerList"
                class="w-0 flex-grow"
                placeholder="请选择信贷专员"
                :is-init-test="true"
                @ready="handlePeopleSearchReady"
              />
            </el-form-item>
            <el-form-item label="负责人" prop="creditOfficer">
              {{ username }}
            </el-form-item>
          </div>
          <el-form-item label="备注" prop="remark">
            <el-input
              type="textarea"
              placeholder="（非必填）请填写备注"
              :maxlength="100"
              :rows="4"
              show-word-limit
              v-model="formData.remark"
            />
          </el-form-item>
        </main>
      </section>
    </el-form>
    <footer class="flex m-30px justify-end">
      <el-button class="w-100px" @click="onClose">取消</el-button>
      <el-button class="w-100px" type="primary" @click="onSubmit"
        >提交</el-button
      >
    </footer>
    <ChoosePassenger
      :need-type="4"
      v-if="dialog['passenger']"
      @close="closeDialog('passenger')"
      @complete="passengerComplete"
    />
    <TradeCreateSuccess
      page-type="financeDeal"
      :row="dialog['row']"
      v-if="dialog['complete']"
    />
  </div>
</template>

<style lang="scss" scoped>
.box {
  background-color: #fff;
  padding: 30px 0;
}
</style>
