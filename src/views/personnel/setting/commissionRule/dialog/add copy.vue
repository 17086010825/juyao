<!--
 * @Author: bowen
 * @Date: 2022-11-24 09:35:15
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-27 10:23:41
 * @Description: 新增提成规则
-->
<script setup lang="ts">
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getJobListNoPage } from '@/api/backmanagement'
import * as api from '@/api/personnel'
import useEnum from '@/hook/useEnum'
import TitleBar from '@/components/TitleBar/index.vue'
import ConditionsListVue from '@/views/personnel/setting/commissionRule/management/components/ConditionsList.vue'
import useRequired from '@/hook/useRequired'
import useRules from '@/hook/useRules'
const route = useRoute()
const { initEnum, enumMap } = useEnum()
const props = defineProps({
  dialogInfo: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const emit = defineEmits(['onCancel', 'getList'])
const formRule = useRules()
const { requiredForm, initRequired } = useRequired()

const state = reactive({
  visible: true,
  form: {
    dealType: '',
    jobIdsInter: [],
    jobIds: [],
    ruleName: [],
    executeDate: '',
    ruleDescribe: '',
    baseAgencyFee: '',
    baseAgentFee: '',
    perCycle: '',
    perType: [],
    perMode: '',
    remindMode: '',
    workingYears: [],
    integrals: [],
    salaries: [],
    educations: [],
    certificates: [],
    perRanges: [],
    rankPercentages: [],
  },
})
// 各提点总和
const remind = reactive({
  baseAgentFee: 0, //代办费整体提点总和
  baseAgencyFee: 0, //中介费整体提点总和
  workingYears: {
    //工龄总和
    agentFee: 0,
    agencyFee: 0,
  },
  integrals: {
    //经纪人积分总和
    agentFee: 0,
    agencyFee: 0,
  },
  educationsList: [], //学历改变数组
  educations: {
    //学历总和
    agentFee: 0,
    agencyFee: 0,
  },
})
//组件列表
const list = reactive({
  workingYears: [{ days: '', agencyFee: '', agentFee: '' }],
  integrals: [{ integral: '', agencyFee: '', agentFee: '' }],
  educations: [],
  salaries: [
    { salary: 0, agencyFee: '', agentFee: '', label: '无' },
    { salary: 1, agencyFee: '', agentFee: '', label: '有' },
  ],
  certificates: [],
  perRanges: [{ perRange: '', agencyFee: '', agentFee: '' }],
  rankPercentages: [{ rankPercentage: '', agencyFee: '', agentFee: '' }],
})
const jobList = ref([])
const rules = ref({
  dealType: [{ required: true, message: '请选择业务类型', trigger: 'change' }],
  jobIdsInter: [{ required: true, message: '请选择职务', trigger: 'change' }],
  ruleName: [{ required: true, message: '请输入规则名称', trigger: 'blur' }],
  executeDate: [{ required: true, message: '请选择执行时间', trigger: 'change' }],
})
const form = ref()

/* 新增筛选项 */
const addScreen = (type) => {
  switch (type) {
    case 'workingYears':
      list.workingYears.push({ days: '', agencyFee: '', agentFee: '' })
      break
    case 'integrals':
      list.integrals.push({ integral: '', agencyFee: '', agentFee: '' })
      break
    case 'perRanges':
      list.perRanges.push({ perRange: '', agencyFee: '', agentFee: '' })
      break
    case 'rankPercentages':
      list.rankPercentages.push({ rankPercentage: '', agencyFee: '', agentFee: '' })
      break
    default:
      break
  }
}
/* 删除筛选项 */
const deleteScreen = (type, index) => {
  switch (type) {
    case 'workingYears':
      list.workingYears.splice(index, 1)
      break
    case 'integrals':
      list.integrals.splice(index, 1)
      break
    case 'perRanges':
      list.perRanges.splice(index, 1)
      break
    case 'rankPercentages':
      list.rankPercentages.splice(index, 1)
      break
    default:
      break
  }
}

/* 获取枚举列表 */
const getEducations = (type) => {
  const arr = enumMap.value as EnumType
  const obj = arr[type]
  const stringify = JSON.stringify(obj)
  const lastArr = stringify && JSON.parse(stringify)
  lastArr?.forEach((i) => {
    i.checked = false
    i.agencyFee = ''
    i.agentFee = ''
  })
  // 学历反显
  if (state.form['educations'].length) {
    state.form['educations'].forEach((i) => {
      lastArr?.forEach((j) => {
        if (i.education === j.code) {
          j.checked = true
          j.agencyFee = i.agencyFee
          j.agentFee = i.agentFee
        }
      })
    })
  }

  // 证书反显
  if (state.form['certificates'].length) {
    state.form['certificates'].forEach((i) => {
      lastArr?.forEach((j) => {
        if (i.certificate === j.code) {
          j.checked = true
          j.agencyFee = i.agencyFee
          j.agentFee = i.agentFee
        }
      })
    })
  }
  type === 'education_type' ? (list.educations = lastArr) : (list.certificates = lastArr)
  return lastArr
}
const onCancel = () => {
  emit('onCancel')
}
const onSubmit = (form: any) => {
  form.validate((valid) => {
    getEducation(list.educations)
    getCertificates(list.certificates)
    const request = props.dialogInfo.jobId
      ? api.wageRuleConfigsEditApi(props.dialogInfo.jobId, state.form)
      : api.wageRuleConfigsAdd(state.form)
    const text = props.dialogInfo.jobId ? '编辑' : '修改'
    request.then((res) => {
      ElMessage.success(`${text}成功`)
      emit('onCancel')
      emit('getList')
    })
  })
}

/*  初始化职务列表 */
const getJobList = async () => {
  const res: any = await getJobListNoPage()
  jobList.value = res.data
}

/* 学历 */
const getEducation = (arr) => {
  // list.educations.forEach((i) => {
  //   if (i.checked) {
  //     state.form.educations.push({ agencyFee: i.agencyFee, agentFee: i.agentFee, education: i.code })
  //   }
  // })
}
/* 证书 */
const getCertificates = (arr) => {
  list.certificates.forEach((i) => {
    if (i.checked) {
      state.form.certificates.push({ agencyFee: i.agencyFee, agentFee: i.agentFee, certificate: i.code })
    }
  })
}
watchEffect(() => {
  // remind.baseAgencyFee = 0
  remind.baseAgencyFee =
    Number(state.form.baseAgencyFee) +
    remind.workingYears.agencyFee +
    remind.integrals.agencyFee +
    remind.educations.agencyFee
  console.log('🚀 ~ file: add.vue:221 ~ watchEffect ~ remind.educations.agencyFee', remind.educations.agencyFee)
})
/* 获取选择数据 */
// const getVal = (list, type) => {
//   switch (type) {
//     case '证书':
//       // console.log(list)
//       // list.forEach((i) => {
//       //   if (i.checked) {
//       //     state.form.certificates.push({ agencyFee: i.agencyFee, agentFee: i.agentFee, certificate: i.code })
//       //   }
//       // })
//       break
//     case '工龄':
//       state.form.workingYears = list
//       break
//     case '学历':
//       console.log('============', list)
//       // state.form.educations = []
//       // list.forEach((i) => {
//       //   if (i.checked) {
//       //     state.form.educations.push({ agencyFee: i.agencyFee, agentFee: i.agentFee, education: i.code })
//       //   }
//       // })
//       break
//   }
// }
/* 获取总和公共函数 */
const getRemindCommon = (type, arr, checkbox) => {
  remind[type].agentFee = 0
  remind[type].agencyFee = 0
  // 条件类型不是checkbox选择直接赋值，如果是判断选中数据赋值
  if (checkbox) {
    arr &&
      arr.forEach((i) => {
        if (i.checked) {
          remind[type].agentFee += Number(i.agentFee)
          remind[type].agencyFee += Number(i.agencyFee)
        }
      })
  } else {
    arr.forEach((i) => {
      remind[type].agentFee += Number(i.agentFee)
      remind[type].agencyFee += Number(i.agencyFee)
    })
  }
}

/* 获取input值 */
const getAgencyFee = (list, type) => {
  // TODO:失焦获取input值
  remind.educations.agencyFee = 0
  list.forEach((e) => {
    if (e.checked) {
      remind.educations.agencyFee += Number(e.agencyFee)
      console.log('🚀 ~ file: add.vue:274 ~ list.forEach ~ e.agencyFee', e.agencyFee)
    }
  })
  console.log('🚀 ~ file: add.vue:271 ~ getAgencyFee ~ list, type', remind.educations.agencyFee)
}
/* 职务ID */
watch(
  () => state.form.jobIdsInter,
  (nVal) => {
    state.form.jobIds = nVal
  }
)
/* 工龄 */
watch(
  () => list.workingYears,
  (nVal) => {
    state.form.workingYears = nVal
    getRemindCommon('workingYears', nVal, false)
  },
  { deep: true }
)
/* 经纪人积分 */
watch(
  () => list.integrals,
  (nVal) => {
    state.form.integrals = nVal
    getRemindCommon('integrals', nVal, false)
  },
  { deep: true }
)
// watch(
//   () => list.educations,
//   (nVal) => {
//     console.log(nVal)
//   },
//   { deep: true }
// )

/* 底薪 */
watch(
  () => list.salaries,
  (nVal) => {
    state.form.salaries = []
    nVal.forEach((i) => {
      if (i.checked) {
        if (i.label === '有') {
          state.form.salaries.push({ agencyFee: i.agencyFee, agentFee: i.agentFee, salary: 1 })
        } else {
          state.form.salaries.push({ agencyFee: i.agencyFee, agentFee: i.agentFee, salary: 0 })
        }
      }
    })
  },
  { deep: true }
)
/* 业绩 */
watch(
  () => list.perRanges,
  (nVal) => {
    state.form.perRanges = nVal
  },
  { deep: true }
)
/* 排名百分比 */
watch(
  () => list.rankPercentages,
  (nVal) => {
    state.form.rankPercentages = nVal
  },
  { deep: true }
)

onMounted(() => {
  if (props.dialogInfo.jobId) {
    // 修反显
    api.wageRuleConfigsEdit(props.dialogInfo.jobId).then((res) => {
      state.form = res.data
      state.form.jobIdsInter = res.data.jobIds
      for (const i in res.data) {
        //工龄
        if (i === 'workingYears') {
          list.workingYears = res.data[i].length ? res.data[i] : [{ days: '', agencyFee: '', agentFee: '' }]
        }
        //经纪人积分
        if (i === 'integrals') {
          list.integrals = res.data[i].length ? res.data[i] : [{ integral: '', agencyFee: '', agentFee: '' }]
        }
        // 底薪
        if (i === 'salaries') {
          res.data[i].forEach((j) => {
            if (j.salary === 0) {
              // 无底薪
              list.salaries[0].checked = true
              list.salaries[0].agencyFee = j.agencyFee
              list.salaries[0].agentFee = j.agentFee
            }
            if (j.salary === 1) {
              // 有底薪
              list.salaries[1].checked = true
              list.salaries[1].agencyFee = j.agencyFee
              list.salaries[1].agentFee = j.agentFee
            }
          })
        }
        // 学历
        if (i === 'perRanges') {
          list.perRanges = res.data[i].length ? res.data[i] : [{ perRange: '', agencyFee: '', agentFee: '' }]
        }
      }
    })
  }
})
getJobList()
initEnum()
</script>

<template>
  <el-dialog v-model="state.visible" :fullscreen="true" :title="dialogInfo.title + '提成规则'" :before-close="onCancel">
    <div>
      <TitleBar>
        <template #title> {{ dialogInfo.title }}提成规则 </template>
      </TitleBar>
      <el-form ref="form" label-width="120px" :model="state.form" :rules="rules">
        <el-form-item label="业务类型" prop="dealType">
          <el-select v-model="state.form.dealType" placeholder="请选择">
            <el-option
              v-for="item in enumMap['WageDealTypeEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="职务" prop="jobIdsInter">
          <el-select v-model="state.form.jobIdsInter" multiple placeholder="请选择">
            <el-option v-for="item in jobList" :key="item.id" :label="item.jobName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="规则名称" prop="ruleName">
          <el-input
            v-model="state.form.ruleName"
            :rules="
              formRule.textLenRule({
                required: requiredForm?.ruleName,
                min: 1,
                max: 20,
                message: '请输入规则名称',
              })
            "
            placeholder="请输入"
          />
        </el-form-item>
        <el-form-item label="执行日期" prop="executeDate">
          <el-date-picker
            v-model="state.form.executeDate"
            value-format="YYYY-MM-DD"
            type="date"
            placeholder="请选择日期"
          />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="state.form.ruleDescribe" :rows="2" type="textarea" placeholder="请输入" />
        </el-form-item>
      </el-form>
      <div class="jy-flex-row">
        <div>基础提点:</div>
        <div class="jy-flex-row" style="margin-left: 36px">
          <div style="text-align: center">
            <div style="font-size: 12px">中介费提点</div>
            <el-input v-model="state.form.baseAgencyFee" v-number style="width: 130px" size="small">
              <template #append> % </template>
            </el-input>
          </div>
          <div style="text-align: center; margin-left: 12px">
            <div style="font-size: 12px">代办费提点</div>
            <el-input v-model="state.form.baseAgentFee" v-number style="width: 130px" size="small">
              <template #append> % </template>
            </el-input>
          </div>
        </div>
      </div>
      <el-alert
        title="以下条件是在基础提点上，增加的提点。各条件最高提点+基础提点不能大于100%"
        type="info"
        show-icon
        style="margin-top: 6px"
      />
      <el-divider />
      <div>
        <div>员工条件</div>
        <ConditionsListVue
          label="工龄"
          component-type="workingYears"
          btn-text="添加条件"
          days="days"
          :list="list.workingYears"
          label-text="天"
          @add="addScreen"
          @delete="deleteScreen"
        />
        <el-divider />
        <ConditionsListVue
          label="经纪人积分"
          component-type="integrals"
          :list="list.integrals"
          label-text="分"
          btn-text="添加条件"
          days="integral"
          @add="addScreen"
          @delete="deleteScreen"
        />
        <el-divider />
        <ConditionsListVue
          label="学历"
          :list="getEducations('education_type')"
          checkbox
          :has-btn="false"
          @get-agencyFee="getAgencyFee"
        />
        <el-divider />
        <ConditionsListVue label="底薪" :list="list.salaries" checkbox :has-btn="false" />
        <el-divider />
        <ConditionsListVue
          label="证书"
          :list="getEducations('StaffScienceTypeEnum')"
          :label-checkbox="false"
          checkbox
          :has-btn="false"
        />
      </div>
      <div>
        <div>业绩条件</div>
        <div>
          <el-form label-width="180px">
            <el-form-item label="业绩累积周期">
              <el-select v-model="state.form.perCycle" placeholder="请选择">
                <el-option
                  v-for="item in enumMap['WageAccrueEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="累积业务类型">
              <el-select v-model="state.form.perType" multiple placeholder="请选择">
                <el-option
                  v-for="item in enumMap['WageDealTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="业绩划分方式">
              <el-select v-model="state.form.perMode" placeholder="请选择">
                <el-option
                  v-for="item in enumMap['WagePerModeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="提点方式">
              <el-select v-model="state.form.remindMode" :disabled="state.form.perMode !== 1" placeholder="请选择">
                <el-option
                  v-for="item in enumMap['WageRemindEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
            <ConditionsListVue
              v-if="state.form.perMode === '' || state.form.perMode === 1"
              component-type="perRanges"
              label="业绩区间"
              :list="list.perRanges"
              label-text="元"
              days="perRange"
              btn-text="添加范围"
              @add="addScreen"
              @delete="deleteScreen"
            />
            <ConditionsListVue
              v-else
              component-type="rankPercentages"
              label="排名百分比"
              :list="list.rankPercentages"
              label-text="%"
              :symbol="false"
              days="perRange"
              btn-text="添加范围"
              @add="addScreen"
              @delete="deleteScreen"
            />
          </el-form>
        </div>
      </div>
      <div>
        <div>目前最高提点<span class="red" style="margin-left: 6px">*最高提成比例合计不能大于100%</span></div>
        <div class="jy-flex-row" style="margin-left: 106px">
          <div style="text-align: center">
            <div>中介费提点</div>
            <div>{{ remind.baseAgencyFee }}%</div>
          </div>
          <div style="text-align: center; margin-left: 12px">
            <div>代办费提点</div>
            <div>{{ remind.baseAgentFee }}%</div>
          </div>
        </div>
      </div>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" @click="onSubmit(form)">保存</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.red {
  color: #f40;
  font-size: 12px;
}
</style>
