<!--
 * @Description: 新增、变更议价人
 * @Date: 2023-01-13 15:07:23
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-06 09:21:57
 * @FilePath: \juyao-business\src\views\house\second\detail\dialog\agent\Bargaining.vue
-->
<script lang="ts" setup>
import { addBargain, bargainTime, editBargain, getPerson, queryPriceSell } from '@/api/house/second/detail'
import ErrorDialog from '@/views/house/second/detail/dialog/OperateBarDialog/ErrorDialog.vue'
import { ElMessage } from 'element-plus'
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
const props = defineProps({
  detailData: {
    type: Object,
    default: () => {
      return {}
    },
  },
  type: String,
})
const emit = defineEmits(['onCancel', 'refresh'])
const checkPrice = (rule, value, callback) => {
  // TODO:根据后台返回信判断不可上调或者下调底价
  // const myreg = /^[1][3,4,5,7,8,9,6][0-9]{9}$/
  // const reg = /^((0\d{2,3})-)(\d{7,8})$/ // 验证电话号码
  // !myreg.test(value) && !reg.test(value) ? callback(new Error('请输入正确的电话号')) : callback()
  // if (!isNaN(value)) {
  //   if (value > Number(this.form.priceSellMin) - Number(this.form.priceSellMin) * 0.03) {
  //     callback(new Error('价格必须低于现有价格'))
  //   } else {
  //     callback()
  //   }
  // } else {
  //   callback(new Error('请输入数字'))
  // }
}
const telForm = ref()
const state = reactive({
  visible: true,
  form: {
    createByLists: [],
    followId: '',
    bargainName: '',
    oldPrice: '**万',
    oldSell: '',
    userIds: [],
    variableSellPrice: '',
    variableBasePrice: '',
    followTime: '',
  },
  timeOptions: [],
  lookLoading: false,
  loading: false,
  title: props.type === 'add' ? '新增' : '变更',
  errorDialog: false,
  errorMessage: '',
})
const rules = {
  variableBasePrice: [
    { required: true, message: '请填写变动后底价', trigger: 'blur' },
    // { validator: checkPrice, trigger: 'blur' },
  ],
  followId: [{ required: true, message: '请选择跟进时间', trigger: 'change' }],
}
// 获取原售价
watchEffect(() => {
  state.form.oldSell = `${props.detailData.priceSell}万`
  console.log('🚀 ~ file: Bargaining.vue:70 ~ watchEffect ~ props.detailData:', props.detailData)
})
// 获取时间列表
const getTimeOptions = () => {
  bargainTime(props.detailData.id).then((res) => {
    console.log('下拉列表', res)
    if (res.code === 200) {
      state.timeOptions = res.data
    }
  })
}
// 获取议价人
const getBarginName = () => {
  getPerson().then((res) => {
    console.log('🚀 ~ file: Bargaining.vue:63 ~ getBarginName ~ res:', res)
    state.form.bargainName = res.data.person
  })
}
// 选择时间填写议价人
const timeChange = (e) => {
  console.log(e)
  state.timeOptions.forEach((i) => {
    if (i.id === e) {
      state.form.bargainName = i.userName
      state.form.followTime = i.followTime
    }
  })
}
// 查看底价
const lookPrice = () => {
  state.lookLoading = true
  queryPriceSell(props.detailData.id, { size: 10 })
    .then((res) => {
      state.form.oldPrice = res.data.priceSellMin
      state.lookLoading = false
    })
    .catch(() => {
      state.lookLoading = false
    })
}
const onSubmit = (telForm) => {
  console.log(789)
  telForm.validate((valid) => {
    console.log('提交')

    if (valid) {
      const request = props.type === 'add' ? addBargain : editBargain
      request({ secondId: props.detailData.id, ...state.form }).then((res) => {
        if (res.data.flagSucceed) {
          ElMessage.success(`${state.title}成功`)
          emit('refresh')
          emit('onCancel')
        } else {
          emit('onCancel')
          state.errorDialog = true
          state.errorMessage = res.data.errorHint
        }
      })
    }
  })
}
const onCancel = () => {
  state.visible = false
  emit('onCancel')
}
// 获取跟进时间
watch(
  () => state.form.followId,
  (nVal) => {
    state.form.followTime = state.timeOptions.find((i) => i.followId === nVal).followTime
  }
)

getTimeOptions()
getBarginName()
</script>
<template>
  <div>
    <el-dialog v-model="state.visible" :title="state.title + '议价人'" width="800px" :before-close="onCancel">
      <el-form ref="telForm" :model="state.form" :rules="rules" label-width="126px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="议价人:" :prop="type === 'edit' ? 'bargainName' : 'userIds'">
              <PeopleSearch v-if="type === 'edit'" ref="peopleSearchRef" v-model="state.form.userIds" />
              <el-input v-else v-model="state.form.bargainName" disabled placeholder="请输入" clearable />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="跟进时间绑定:" prop="followId">
              <el-select ref="followTime" v-model="state.form.followId" placeholder="请选择" @change="timeChange">
                <el-option v-for="item in state.timeOptions" :key="item.followId" :label="item.followTime"
                  :value="item.followId" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="变动后底价:" prop="variableBasePrice">
              <el-input v-model="state.form.variableBasePrice" v-number="2" placeholder="请输入" clearable class="w200">
                <template #append> 万元 </template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="原底价:" prop="oldPrice">
              <!-- TODO:点击查看显示数字否则*** -->
              <div class="price">
                <el-input v-model="state.form.oldPrice" placeholder="请输入" disabled clearable />
                <el-button :loading="state.lookLoading" @click="lookPrice">查看</el-button>
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="变动后售价:" prop="variableSellPrice">
              <el-input v-model="state.form.variableSellPrice" v-number="2" placeholder="请输入" clearable class="w200">
                <template #append> 万元 </template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="原售价:" prop="oldSell">
              <el-input v-model="state.form.oldSell" placeholder="请输入" disabled clearable />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button @click="onCancel">取消</el-button>
        <el-button :loading="state.loading" type="primary" @click="onSubmit(telForm)">确定</el-button>
      </template>
    </el-dialog>
    <!-- 公共组件：失败提醒 -->
    <ErrorDialog v-if="state.errorDialog" :message="state.errorMessage" @on-cancel="state.errorDialog = false" />
  </div>
</template>
<style lang="scss" scoped>
.price {
  display: flex;
}
</style>
