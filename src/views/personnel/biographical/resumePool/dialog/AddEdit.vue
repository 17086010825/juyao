<!-- 新增修改简历 -->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import * as api from '@/api/personnel'
import useEnum from '@/hook/useEnum'
import FileUploadVue from '@/components/ReUpload/FileUpload.vue'
import useAddEdit from '@/views/personnel/biographical/resumePool/hooks/useAddEdit'

const props = defineProps({
  id: String, //简历id
  version: Number, //版本号
})
const { initEnum, enumMap } = useEnum()
const {
  state,
  rules,
  handleUpload,
  checkdCompare,
  getEditData,
  handleTree,
  handelIdCard,
} = useAddEdit()
const emit = defineEmits(['onCancel', 'refresh', 'onSubmit'])
const form = ref()

const onCancel = () => {
  emit('onCancel')
}

// 保存
const onSubmit = (form) => {
  form.validate((valid) => {
    if (valid) {
      state.form.annexVOList = state.fileList
      console.log("🚀 ~ file: AddEdit.vue:35 ~ form.validate ~ state.fileList:", state.fileList)
      emit('onSubmit', state.form)
    }
  })
}

watchEffect(() => {
  state.form.id = props.id
  state.form.version = props.version
})
// 编辑回显
if (state.form.id) {
  getEditData()
}

initEnum()
</script>
<template>
  <el-dialog
    v-model="state.visible"
    :title="id ? '编辑简历' : '新建简历'"
    width="1000px"
    :before-close="onCancel"
  >
    <div class="post">
      <el-form
        ref="form"
        :model="state.form"
        :rules="rules"
        label-width="100"
        class="jy-form"
      >
        <div class="title">岗位信息</div>
        <el-row>
          <el-col :span="12">
            <el-form-item label="应聘岗位" prop="deptList">
              <DeptSearch
                multiple
                ref="deptSearchRef"
                v-model="state.form.deptList"
                @ready="handleTree"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <div class="salary">
              <el-form-item label="期望薪资" prop="salaryMin">
                <el-input
                  @blur="checkdCompare"
                  v-model="state.form.hopeSalaryMin"
                  v-number
                  placeholder="最低薪资"
                >
                  <template #append>元</template>
                </el-input>
              </el-form-item>
              <span class="line">-</span>
              <el-form-item
                style="margin-left: 0"
                label-width="0"
                prop="salaryMax"
              >
                <el-input
                  @blur="checkdCompare"
                  v-model="state.form.hopeSalaryMax"
                  v-number
                  placeholder="最高薪资"
                >
                  <template #append>元</template>
                </el-input>
              </el-form-item>
            </div>
          </el-col>
          <el-col :span="12">
            <el-form-item label="招聘渠道">
              <el-select
                v-model="state.form.recruitType"
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['recruitType']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="备注">
              <el-input
                v-model="state.form.remark"
                v-number
                placeholder="请填写"
                maxlength="50"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="简历附件">
              <FileUploadVue
                :fileList="state.form.annexVOList"
                file-type="voucher_deal"
                accept="application/pdf,image/jpeg,image/png,image/jpeg,image/gif"
                tip="总量不超过10个,格式pdf,jpg,png,jpeg,gif"
                @upload="handleUpload"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <div class="title">基本信息</div>
        <el-row>
          <el-col :span="12">
            <el-form-item label="姓名" prop="userNick">
              <el-input
                v-model="state.form.userNick"
                placeholder="请输入姓名"
                maxlength="50"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="性别" prop="userSex">
              <el-select
                style="width: 100%"
                v-model="state.form.userSex"
                placeholder="请选择性别"
              >
                <el-option
                  v-for="item in enumMap['UserSexEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="年龄" prop="userAge">
              <el-input
                v-model="state.form.userAge"
                placeholder="请输入年龄"
                v-number
              >
                <template #append>岁</template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="工作经验" prop="workExperience">
              <el-input
                v-model="state.form.workExperience"
                placeholder="请输入工作经验"
                v-number
              >
                <template #append>年</template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="虚拟电话">
              <el-input
                v-model="state.form.userVirtualPhone"
                placeholder="请输入虚拟电话"
                v-number
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="真实电话">
              <el-input
                v-model="state.form.userPhone"
                prop="phone"
                placeholder="请输入真实电话"
                v-number
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="邮箱">
              <el-input
                v-model="state.form.userEmail"
                placeholder="请输入邮箱"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="微信号">
              <el-input
                v-model="state.form.weChatCode"
                placeholder="请输入微信号"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="政治面貌">
              <el-select
                v-model="state.form.politicalOutlook"
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['politics_type']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="身份证号" prop="idCard">
              <el-input
                v-model="state.form.idCard"
                placeholder="请输入身份证号"
                @blur="handelIdCard"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="出生日期">
              <el-date-picker
                style="width: 100%"
                v-model="state.form.resumeUserBirthday"
                value-format="YYYY-MM-DD"
                type="date"
                placeholder="请选择出生日期"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="籍贯">
              <el-input
                v-model="state.form.resumeUserNative"
                placeholder="请输入籍贯"
                v-number
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="联系地址">
              <el-input
                v-model="state.form.contactAddress"
                placeholder="请输入联系地址"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <div class="title">教育信息</div>
        <el-row>
          <el-col :span="12">
            <el-form-item label="学校名称" prop="schoolName">
              <el-input
                v-model="state.form.schoolName"
                placeholder="请输入学校名称"
                maxlength="50"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="专业" prop="speciality">
              <el-input
                v-model="state.form.speciality"
                placeholder="请输入专业名称"
                maxlength="50"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="学历" prop="educationType">
              <el-select
                style="width: 100%"
                v-model="state.form.educationType"
                placeholder="请选择"
                filterable
              >
                <el-option
                  v-for="item in enumMap['education_type']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="时间段" prop="formal">
              <div class="salary">
                <!-- TODO:修改为年份 -->
                <el-date-picker
                  style="width: 100%"
                  v-model="state.form.startSchoolDate"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="开始年份"
                />
                <span class="line-1">-</span>
                <el-date-picker
                  style="width: 100%"
                  v-model="state.form.endSchoolDate"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="结束年份"
                />
              </div>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" @click="onSubmit(form)"> 保存 </el-button>
      </span>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
.title {
  border-bottom: 1px solid rgb(216, 216, 216);
  padding-bottom: 10px;
  padding-left: 20px;
  margin-bottom: 20px;
}
.salary {
  display: flex;
  .line {
    margin: 0 5px;
    padding-top: 5px;
  }
  .line-1 {
    margin: 0 5px;
    padding-top: 0;
  }
}
</style>
