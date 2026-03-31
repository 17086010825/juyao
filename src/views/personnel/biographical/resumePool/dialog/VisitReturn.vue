<!-- 回访 -->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import useEnum from '@/hook/useEnum'
import { resumeEditLook, writeFollowEcho } from '@/api/personnel'
const props = defineProps({
  id: String, //简历id
  type: String, //回访类型（pool简历池，takeNotes面试记录)
})
const emit = defineEmits(['onCancel', 'onSubmit'])
const { initEnum, enumMap } = useEnum()

const state = reactive({
  visible: true,
  form: {
    resumeId: props.id,
    followType: '',
    followContent: '',
  },
  info: {
    userNick: '',
    userSex: '',
    userPhone: '',
    jobNames: '',
  },
})
const form = ref()

// 获取回访信息
const getInfo = async () => {
  if (props.type === 'pool') {
    const res = await resumeEditLook(props.id)
    state.info = res.data
  } else {
    const res = await writeFollowEcho(props.id)
    state.info = res.data
  }
}

const onCancel = () => {
  emit('onCancel')
}
const onSubmit = (form) => {
  form.validate((valid) => {
    if (valid) {
      emit('onSubmit', state.form)
    }
  })
}

initEnum()
getInfo()
</script>

<template>
  <el-dialog
    v-model="state.visible"
    title="回访"
    width="600px"
    :before-close="onCancel"
  >
    <div class="info-box">
      <div class="box">
        <div class="title">员工姓名</div>
        <div>{{ state.info.userNick }}</div>
      </div>
      <div class="box">
        <div class="title">性别</div>
        <div>{{ state.info.userSex }}</div>
      </div>
      <div class="box">
        <div class="title">真实号码</div>
        <div>{{ state.info.userPhone }}</div>
      </div>
      <div class="box">
        <div class="title">应聘岗位</div>
        <div>{{ state.info.jobNames }}</div>
      </div>
    </div>
    <el-form ref="form" :model="state.form" label-width="120">
      <el-form-item
        label="回访方式"
        prop="followType"
        :rules="[
          { required: true, message: '请选择回访方式', trigger: 'change' },
        ]"
      >
        <el-select v-model="state.form.followType" placeholder="请选择">
          <el-option
            v-for="item in enumMap['follow_type']"
            :key="item.code"
            :label="item.label"
            :value="item.code"
          />
        </el-select>
      </el-form-item>
      <el-form-item
        label="回访内容"
        prop="followContent"
        :rules="[
          { required: true, message: '请填写回访内容', trigger: 'blur' },
        ]"
      >
        <el-input
          v-model="state.form.followContent"
          placeholder="回访内容"
          maxlength="1000"
          show-word-limit
          type="textarea"
          :rows="4"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" @click="onSubmit(form)"> 保存 </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.info-box {
  line-height: 27px;
  margin-bottom: 20px;
  .box {
    display: flex;
    width: 100%;
    .title {
      color: rgb(170 169 169);
      min-width: 80px;
      text-align: right;
      margin-right: 20px;
    }
  }
}
</style>
