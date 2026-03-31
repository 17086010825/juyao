<!--
 * @Author: bowen
 * @Date: 2023-02-08 15:43:54
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-25 20:36:08
 * @Description: 发起线上签约
-->
<script setup lang="ts">
import {
  initiateOnlineSigning,
  initiateOnlineSigningDetail,
  secondDealContractsSeginr,
} from '@/api/trade/Contracts'
import TitleBarVue from '@/components/TitleBar/index.vue'
import { errorMessage } from '@/utils/message'
import { userInfoEnum } from '../../../../new/hook/useEnum.ts'
const props = defineProps({
  visible: Boolean,
  title: String,
  row: {
    type: Object,
    default() {
      return {}
    },
  },
  // 0发起签约 1重新发起签约
  type: {
    type: Number,
    default: 0,
  },
})

const emits = defineEmits(['close', 'complete'])
const formRef = ref()
const modalFormRef = ref(null)
const submitLoading = ref(false)
const formData = reactive({
  peopleInfoList: [],
  peopleInfoListA: [],
  peopleInfoListB: [],
  peopleInfoListC: [],
  fields: [],
  ...props.row,
})
const codes = ref(['', ''])

const handleSubmit = () => {
  const a = formData.peopleInfoListA.map((e) => ({ ...e, personnelType: 1 }))
  const b = formData.peopleInfoListB.map((e) => ({ ...e, personnelType: 2 }))
  const c = formData.peopleInfoListC.map((e) => ({ ...e, personnelType: 3 }))

  formData.peopleInfoList = [...a, ...b, ...c]
  const fields = formData.fields.map((e) => {
    if (
      userInfoEnum
        .filter((e) => e.role === 1)
        .map((e) => e.code)
        .includes(e.code)
    ) {
      e.value = JSON.stringify(formData.peopleInfoListA)
    }
    if (
      userInfoEnum
        .filter((e) => e.role === 2)
        .map((e) => e.code)
        .includes(e.code)
    ) {
      e.value = JSON.stringify(formData.peopleInfoListB)
    }
    if (
      userInfoEnum
        .filter((e) => e.role === 3)
        .map((e) => e.code)
        .includes(e.code)
    ) {
      e.value = JSON.stringify(formData.peopleInfoListC)
    }
    return e
  })
  initiateOnlineSigning({
    ...formData,
    dealContractId: props.row.id,
    fields,
  }).then(() => {
    emits('complete')
    emits('close')
  })
}
async function init() {
  // 发起线上签约
  if (!props.type) {
    const res = await initiateOnlineSigningDetail(props.row)

    const fields = JSON.parse(res.data || '[]')

    const jiaData = fields.find((e) =>
      userInfoEnum
        .filter((v) => v.role === 1)
        .map((v) => v.code)
        .includes(e.code),
    )
    const yiData = fields.find((e) =>
      userInfoEnum
        .filter((v) => v.role === 2)
        .map((v) => v.code)
        .includes(e.code),
    )
    const dailiData = fields.find((e) =>
      userInfoEnum
        .filter((v) => v.role === 3)
        .map((v) => v.code)
        .includes(e.code),
    )
    formData.fields = fields
    if (jiaData) {
      formData.peopleInfoListA = JSON.parse(jiaData.value || '[]')
      codes.value[0] = jiaData
    }
    if (yiData) {
      formData.peopleInfoListB = JSON.parse(yiData.value || '[]')
      codes.value[1] = yiData
    }
    if (dailiData) {
      formData.peopleInfoListC = JSON.parse(dailiData.value || '[]')
    }
  } else {
    // 重新发起线上签约
    secondDealContractsSeginr(props.row)
      .then((res) => {
        // const fields = JSON.parse(res.data || '[]')
        // const jiaData = fields.find((e) => [300, 301].includes(e.code))
        // const yiData = fields.find((e) => [310, 311].includes(e.code))
        // if (jiaData) {
        //   formData.peopleInfoListA = JSON.parse(jiaData.value || '[]')
        // }
        // if (yiData) {
        //   formData.peopleInfoListB = JSON.parse(yiData.value || '[]')
        // }
      })
      .catch(() => {
        emits('close')
      })
  }
}
init()
function getShow(code, key) {
  const data = userInfoEnum.find((e) => e.code === code)?.rule
  return data ? data[key] : ''
}
</script>

<template>
  <el-dialog
    :model-value="visible"
    width="1400px"
    :title="title"
    @close="emits('close')"
  >
    <el-form ref="modalFormRef" :model="formData" label-width="80px">
      <TitleBarVue :margin-bottom="0">
        <template #title>甲方签约人</template>
      </TitleBarVue>
      <div class="jy-align-center">
        <div>
          <el-form-item style="margin-top: 18px">
            <el-col
              :span="4"
              v-if="getShow(codes[0]?.code, 'idcard')"
              class="pl-40px"
              >身份证号</el-col
            >
            <el-col
              :span="4"
              v-if="getShow(codes[0]?.code, 'idcardAddress')"
              class="pl-40px"
              >身份证地址</el-col
            >
            <el-col
              :span="4"
              v-if="getShow(codes[0]?.code, 'address')"
              class="pl-40px"
              >现住址</el-col
            >
            <el-col
              :span="4"
              v-if="getShow(codes[0]?.code, 'workplace')"
              class="pl-40px"
              >工作单位</el-col
            >
            <el-col
              :span="4"
              v-if="getShow(codes[0]?.code, 'workplaceAddress')"
              class="pl-40px"
              >工作地址</el-col
            >
            <el-col
              :span="4"
              v-if="getShow(codes[0]?.code, 'phone')"
              class="pl-40px"
              >电话</el-col
            >
          </el-form-item>
          <el-form-item
            v-for="item in formData.peopleInfoListA"
            :label="item.name"
            :key="item.id"
          >
            <el-row>
              <el-col :span="4">
                <el-form-item>
                  <el-input
                    v-if="getShow(codes[0]?.code, 'idcard')"
                    v-model="item.idcard"
                    disabled
                  />
                </el-form-item>
              </el-col>
              <el-col :span="4" class="pl-10px">
                <el-form-item>
                  <el-input
                    v-if="getShow(codes[0]?.code, 'idcardAddress')"
                    v-model="item.idcardAddress"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="4" class="pl-10px">
                <el-form-item>
                  <el-input
                    v-if="getShow(codes[0]?.code, 'address')"
                    v-model="item.address"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="4" class="pl-10px">
                <el-form-item>
                  <el-input
                    v-if="getShow(codes[0]?.code, 'workplace')"
                    v-model="item.workplace"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="4" class="pl-10px">
                <el-form-item>
                  <el-input
                    v-if="getShow(codes[0]?.code, 'workplaceAddress')"
                    v-model="item.workplaceAddress"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="4" class="pl-10px">
                <el-form-item>
                  <el-input
                    v-if="getShow(codes[0]?.code, 'phone')"
                    v-model="item.phone"
                  />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form-item>
        </div>
        <div class="pl-20px">
          <img
            class="code"
            src="data:image/png;base64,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"
          />
          <span>扫码获取手机号</span>
        </div>
      </div>

      <TitleBarVue :margin-bottom="0">
        <template #title>乙方签约人</template>
      </TitleBarVue>
      <div class="jy-align-center">
        <div>
          <el-form-item style="margin-top: 18px">
            <el-col
              :span="4"
              v-if="getShow(codes[1]?.code, 'idcard')"
              class="pl-40px"
              >身份证号</el-col
            >
            <el-col
              :span="4"
              v-if="getShow(codes[1]?.code, 'idcardAddress')"
              class="pl-40px"
              >身份证地址</el-col
            >
            <el-col
              :span="4"
              v-if="getShow(codes[1]?.code, 'address')"
              class="pl-40px"
              >现住址</el-col
            >
            <el-col
              :span="4"
              v-if="getShow(codes[1]?.code, 'workplace')"
              class="pl-40px"
              >工作单位</el-col
            >
            <el-col
              :span="4"
              v-if="getShow(codes[1]?.code, 'workplaceAddress')"
              class="pl-40px"
              >工作地址</el-col
            >
            <el-col
              :span="4"
              v-if="getShow(codes[1]?.code, 'phone')"
              class="pl-40px"
              >电话</el-col
            >
          </el-form-item>
          <el-form-item
            v-for="item in formData.peopleInfoListB"
            :label="item.name"
            :key="item.id"
          >
            <el-row>
              <el-col :span="4" v-if="getShow(codes[1]?.code, 'idcard')">
                <el-form-item>
                  <el-input disabled v-model="item.idcard" />
                </el-form-item>
              </el-col>
              <el-col
                :span="4"
                class="pl-10px"
                v-if="getShow(codes[1]?.code, 'idcardAddress')"
              >
                <el-form-item>
                  <el-input v-model="item.idcardAddress" />
                </el-form-item>
              </el-col>
              <el-col
                :span="4"
                class="pl-10px"
                v-if="getShow(codes[1]?.code, 'address')"
              >
                <el-form-item>
                  <el-input v-model="item.address" />
                </el-form-item>
              </el-col>
              <el-col
                :span="4"
                class="pl-10px"
                v-if="getShow(codes[1]?.code, 'workplace')"
              >
                <el-form-item>
                  <el-input v-model="item.workplace" />
                </el-form-item>
              </el-col>
              <el-col
                :span="4"
                class="pl-10px"
                v-if="getShow(codes[1]?.code, 'workplaceAddress')"
              >
                <el-form-item>
                  <el-input v-model="item.workplaceAddress" />
                </el-form-item>
              </el-col>
              <el-col
                :span="4"
                class="pl-10px"
                v-if="getShow(codes[1]?.code, 'phone')"
              >
                <el-form-item>
                  <el-input v-model="item.phone" />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form-item>
        </div>
        <div class="pl-20px">
          <img
            class="code"
            src="data:image/png;base64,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"
          />
          <span>扫码获取手机号</span>
        </div>
      </div>
      <TitleBarVue :margin-bottom="0">
        <template #title>代理人</template>
      </TitleBarVue>
      <div class="jy-align-center">
        <div>
          <el-form-item style="margin-top: 18px">
            <el-col v-if="formData.peopleInfoListC.length" class="pl-40px"
              >身份证号</el-col
            >
          </el-form-item>
          <el-form-item
            v-for="item in formData.peopleInfoListC"
            :label="item.name"
            :key="item.id"
          >
            <el-form-item>
              <el-input disabled v-model="item.idcard" />
            </el-form-item>
          </el-form-item>
        </div>
      </div>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
          >发起签约邀请</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.code {
  width: 100px;
  height: 100px;
}
</style>
