<!--
 * @Description: 新增提成规则
 * @Date: 2022-12-29 09:53:47
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-19 19:32:57
 * @FilePath: \juyao-business\src\views\personnel\setting\commissionRule\dialog\AddRule.vue
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import * as api from '@/api/personnel'
import RemindBox from '@/views/personnel/setting/commissionRule/component/RemindBox.vue'
import useEnum from '@/hook/useEnum'
const props = defineProps({
  dialogInfo: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const emit = defineEmits(['onCancel', 'refresh'])

const { initEnum, enumMap } = useEnum()
const state = reactive({
  visible: true,
  form: {
    id: '',
    dealType: '',
    jobIds: [],
    ruleName: '',
    executeDate: '',
    ruleDescribe: '',
    agentRatio: 0, //中介费基础提点
    financeRatio: 0, //金融类基础提点
    extraVOList: [], //提点各项集合
    version: 0,
  },
  subList: {
    // 提交数组
    workingYears: [], //工龄
    integrals: [], //积分
    educations: [], //学历
    salaries: [], //底薪
    certificates: [], //证书
    perRanges: [], //业绩区间
    rankings: [], //排名固定额
    rankPercentages: [], //排名百分比
  },
})
const rules = ref({
  dealType: [{ required: true, message: '请选择交易类型', trigger: 'change' }],
  jobIds: [{ required: true, message: '请选择职务', trigger: 'change' }],
  ruleName: [{ required: true, message: '请填写规则名称', trigger: 'blur' }],
  financeRatio: [
    { required: true, message: '请填写金融类基础提点', trigger: 'blur' },
  ],
  agentRatio: [
    { required: true, message: '请填写中介类基础提点', trigger: 'blur' },
  ],
  executeDate: [
    { required: true, message: '请选择执行日期', trigger: 'change' },
  ],
})
const form = ref()

// 总和计算
const sumUp = reactive({
  agency: 0, //中介费提点总和
  agent: 0, //代办费提点总和
  workingYears: {
    //工龄
    agency: 0,
    agent: 0,
  },
  integrals: {
    // 经纪人积分
    agency: 0,
    agent: 0,
  },
  educations: {
    // 学历
    agency: 0,
    agent: 0,
  },
  salaries: {
    // 底薪
    agency: 0,
    agent: 0,
  },
  certificates: {
    // 证书
    agency: 0,
    agent: 0,
  },
  perRanges: {
    // 业绩
    agency: 0,
    agent: 0,
  },
  rankings: {
    // 排名固定额
    agency: 0,
    agent: 0,
  },
  rankPercentages: {
    // 排名百分比
    agency: 0,
    agent: 0,
  },
  lastAgency: 0,
  lastAgent: 0,
})
watchEffect(() => {
  state.form.id = props.dialogInfo.id
})

// 获取详情
const getDetail = async () => {
  const res = await api.pageDataDetail(props.dialogInfo.id)
  state.form = res.data
}

const onCancel = () => {
  emit('onCancel')
}
const onSubmit = (form) => {
  form.validate((valid) => {
    if (valid) {
      console.log(
        '🚀 ~ file: AddRule.vue:116 ~ onSubmit ~ form:',
        state.form.version,
      )
      let request = state.form.id
        ? api.wageRuleConfigsEdit(state.form.id, state.form.version, state.form)
        : api.wageRuleConfigsAdd(state.form)
      const text = state.form.id ? '编辑' : '新增'
      request.then((res) => {
        ElMessage.success(text + '成功')
        emit('onCancel')
        emit('refresh')
      })
    }
  })
}
// 获取提交数组
const getTabList = (list) => {
  state.form.extraVOList = list
}

initEnum()
if (props.dialogInfo.id) {
  getDetail()
}
</script>
<template>
  <el-dialog
    v-model="state.visible"
    width="1200"
    :title="dialogInfo.title + '提成规则'"
    :before-close="onCancel"
  >
    <div>
      <el-form
        ref="form"
        label-width="120px"
        :model="state.form"
        :rules="rules"
      >
        <el-form-item label="规则名称" prop="ruleName">
          <el-input
            style="width: 500px"
            v-model="state.form.ruleName"
            placeholder="请输入规则名称"
            maxlength="20"
            show-word-limit
          />
        </el-form-item>
        <el-form-item label="规则描述">
          <el-input
            v-model="state.form.ruleDescribe"
            style="width: 500px"
            :rows="2"
            maxlength="255"
            show-word-limit
            type="textarea"
            placeholder="请输入"
          />
        </el-form-item>
        <el-form-item label="中介类基础提点" prop="agentRatio">
          <el-input
            style="width: 200px"
            v-model="state.form.agentRatio"
            v-number
            size="small"
          >
            <template #append> % </template>
          </el-input>
        </el-form-item>
        <el-form-item label="金融类基础提点" prop="financeRatio">
          <el-input
            style="width: 200px"
            v-model="state.form.financeRatio"
            v-number
            size="small"
          >
            <template #append> % </template>
          </el-input>
        </el-form-item>
      </el-form>
      <div class="tip-box">
        <span class="tip-text">额外增加提点</span>
        <span class="tip-text_1"
          >根据以下条件配置，满足后在基础提点上额外增加提点。</span
        >
        <span class="tip_text_2"
          >（基础提点+各条件最高提点总和)不能大于100%</span
        >
      </div>
      <div class="line"></div>
      <RemindBox
        @getTabList="getTabList"
        :agentRatio="state.form.agentRatio"
        :financeRatio="state.form.financeRatio"
        :edit-info="state.form"
        :dialog-type="dialogInfo.title"
      />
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
.tip-box {
  margin-top: 30px;
  .tip-text {
    font-size: 14px;
    font-weight: bold;
    margin-right: 20px;
  }
  .tip-text_1 {
    color: rgb(154, 154, 154);
    margin-right: 20px;
  }
  .tip_text_2 {
    color: rgb(203, 164, 63);
  }
}
.line {
  width: 100%;
  height: 1px;
  background: #eee;
  margin-top: 10px;
  margin-bottom: 15px;
}
.title {
  font-size: 16px;
  font-weight: 500;
  margin-top: 10px;
}
.red {
  color: #f40;
  font-size: 12px;
}
</style>
