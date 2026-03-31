<!--
 * @Description: 新增修改封盘人
 * @Date: 2023-01-14 14:05:16
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-12 13:33:43
 * @FilePath: \juyao-business\src\views\house\second\detail\dialog\agent\SealingDisk.vue
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { getPerson } from '@/api/house/second/detail'
import {
  addSealCollectionPerson,
  upSealCollectionPerson,
  getSealAmount,
} from '@/api/house/second/detail'
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
const props = defineProps({
  // 类型：add，edit
  type: String,
  id: String, //房源id
})
const emit = defineEmits(['onCancel', 'refresh', 'onSubmit'])
const ruleFormRef = ref()
const state = reactive({
  visible: true,
  title: props.type === 'add' ? '新增' : '修改',
  form: {
    userId: [],
    sealerType: '',
    img: '',
    sealerTime: '',
    amount: '',
    sealerUrl: [],
    sealerUserId: '',
    user: '',
    addUserId: '',
  },
  day: 0, //封盘最大天数
})
// 校验时间是否在最大天数内
const checkDay = (rule: any, value: any, callback: any) => {
  const today = new Date().getTime() //当前日期时间戳
  const selectTime = new Date(value).getTime() //选择时间戳
  const maxDay = state.day * 24 * 60 * 60 * 1000
  if (selectTime > today + maxDay) {
    callback(new Error(`封盘时间最大为${state.day}天`))
  } else {
    callback()
  }
}
const rules = reactive({
  userId: [
    {
      required: props.type === 'add',
      message: '请选择申请人',
      trigger: 'change',
    },
  ],
  sealerType: [
    { required: true, message: '请选择封盘方式', trigger: 'change' },
  ],
  sealerTime: [
    { required: true, message: '请选择封盘到期时间', trigger: 'change' },
    {
      validator: checkDay,
      trigger: 'change',
    },
  ],
  amount: [{ required: true, message: '请输入押金', trigger: 'blur' }],
})

// 获取封盘金额和最大天数
const getSealMoney = async () => {
  const res = await getSealAmount()
  state.form.amount = res.data.sealAmount
  state.day = res.data.day
  console.log('🚀 ~ file: SealingDisk.vue:45 ~ getSealMoney ~ res:', res)
}

// 禁选今天之前日期
const disabledDate = (time: Date) => {
  return time.getTime() < Date.now()
}
// 获取变更人信息
const getList = () => {
  getPerson().then((res) => {
    console.log('🚀 ~ file: SealingDisk.vue:48 ~ getPerson ~ res:', res)
    state.form.user = `${res.data.userName} - ${res.data.deptName}`
    state.form.addUserId = res.data.userId
  })
}

const onCancel = () => {
  emit('onCancel')
}
const onSubmit = (ruleFormRef) => {
  ruleFormRef.validate((valid) => {
    if (valid) {
      state.form.sealerUserId =
        props.type === 'add'
          ? state.form.addUserId
          : state.form.userId[state.form.userId.length - 1]
      let request =
        props.type === 'add' ? addSealCollectionPerson : upSealCollectionPerson
      request(props.id, state.form).then((res) => {
        ElMessage.success(state.title + '成功')
      })
      emit('onCancel')
      emit('refresh')
    }
  })
}
const handleUpload = (e) => {
  state.form.sealerUrl = e
}

getList()
getSealMoney()
</script>
<template>
  <el-dialog
    v-model="state.visible"
    :title="state.title + '封盘人'"
    width="650px"
    :before-close="onCancel"
  >
    <el-form
      ref="ruleFormRef"
      class="jy-form"
      :model="state.form"
      :rules="rules"
      label-width="100px"
    >
      <el-row>
        <el-col :span="type === 'add' ? 12 : 24">
          <el-form-item label="封盘人">
            <el-input
              v-if="type === 'add'"
              v-model="state.form.user"
              disabled
            />
            <PeopleSearch
              v-else
              ref="peopleSearchRef"
              v-model="state.form.userId"
              input-width="215px"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item
            v-if="type === 'add'"
            label="封盘方式"
            prop="sealerType"
          >
            <el-radio-group v-model="state.form.sealerType">
              <el-radio :label="1">封盘电话</el-radio>
              <el-radio :label="2">封盘路径</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="type === 'add' ? 12 : 24">
          <el-form-item label="到期时间" prop="sealerTime">
            <el-date-picker
              v-model="state.form.sealerTime"
              value-format="YYYY-MM-DD hh:mm:ss"
              type="datetime"
              :disabled-date="disabledDate"
              placeholder="请选择时间"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item v-if="type === 'add'" label="封盘押金">
            <el-input v-model="state.form.amount" disabled>
              <template #append>元</template>
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-form-item v-if="type === 'add'" label="上传图片" prop="img">
        <ImageUpload
          file-type="second_house"
          :img-list="state.form.sealerUrl"
          :max="9"
          @upload="handleUpload"
        />
      </el-form-item>
      <div v-if="type === 'add'" class="proposal">
        建议：上传房产证,封盘合同,保证金合同图片
      </div>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" @click="onSubmit(ruleFormRef)">
          提交
        </el-button>
      </span>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
.proposal {
  background: #f4d4d4;
  padding: 3px 10px;
  width: 350px;
  margin-left: 98px;
  margin-top: -50px;
}
</style>
