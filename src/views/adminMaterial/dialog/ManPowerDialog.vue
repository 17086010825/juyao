<!--
 * @Description: 装修-人工 新增&修改
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-07 08:10:16
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-09-07 09:05:25
-->
<template>
  <div>
    <el-dialog v-model="visible" :title="title" :before-close="onCancel" width="700px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px" inline>
        <el-form-item prop="name" label="姓名">
          <el-input v-model="form.name" placeholder="请输入" />
        </el-form-item>
        <el-form-item prop="code" label="编码">
          <el-input v-model="form.code" disabled placeholder="该编码系统自动生成" />
        </el-form-item>
        <el-form-item prop="work" label="工种">
          <el-select v-model="form.work" :disabled="type === 'edit'" class="select-width">
            <el-option v-for="item in selectEnum.workList" :key="item.code" :value="item.code" :label="item.name" />
          </el-select>
        </el-form-item>
        <el-form-item prop="cno" label="身份证号">
          <el-input v-model="form.cno" placeholder="请输入" :disabled="type === 'edit'" />
        </el-form-item>
        <el-form-item prop="bondLimit" label="质保金限制">
          <el-input v-model="form.bondLimit" placeholder="请输入" />
        </el-form-item>
        <el-form-item prop="phone" label="联系电话">
          <el-input v-model="form.phone" placeholder="请输入" />
        </el-form-item>
        <el-form-item prop="card" label="银行卡号">
          <el-input v-model="form.card" placeholder="请输入" type="number" />
        </el-form-item>
        <el-form-item label="所属银行" prop="bank">
          <el-select v-model="form.bank" class="select-width">
            <el-option v-for="item in selectEnum.bankList" :key="item.code" :value="+item.code" :label="item.name" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" :loading="isLoading" @click="onSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts">
import { isLoading } from '@/utils/http'
import { computed, defineComponent, reactive, ref, toRefs } from 'vue'
import * as api from '@/api/renovation'

export default defineComponent({
  props: {
    // add | edit
    type: {
      type: String,
      required: true,
    },
    data: {
      type: Object,
      default: () => {
        return {}
      },
    },
    selectEnum: {
      type: Object,
      required: true,
    },
  },
  emits: {
    determine: null,
    cancel: null,
  },
  setup(props, { emit: emits }) {
    const formRef = ref()
    const state = reactive({
      visible: true,
      form: {
        id: '',
        name: '',
        code: '',
        work: '',
        phone: '',
        cno: '',
        card: '',
        bank: 0,
        bondLimit: '',
      },
      rules: {
        name: { required: true, message: '请输入姓名', trigger: 'blur' },
        work: { required: true, message: '请选择工种', trigger: 'blur' },
        phone: [
          { required: true, message: '请输入联系电话', trigger: 'blur' },
          {
            validator: (rule, value, callback): any => {
              const myreg = /^[1][3,4,5,7,8,9,6][0-9]{9}$/
              const reg = /^((0\d{2,3})-)(\d{7,8})$/ // 验证电话号码
              if (!myreg.test(value) && !reg.test(value)) {
                callback(new Error('请输入正确的电话号'))
              } else {
                callback()
              }
            },
          },
        ] as any,
        cno: [
          { required: true, message: '请输入身份证号', trigger: 'blur' },
          {
            validator: (rule, value = '', callback): any => {
              const whiteList = ['220103198812240425']
              if (value && whiteList.includes(value.toString())) {
                callback()
                return
              }

              if (!rule.required && !value && (value as any) !== 0) {
                callback()
                return
              }
              const idCard = value.toUpperCase()
              const reg = /(^\d{15}$)|(^\d{17}(\d|X|x)$)/ // 长度或格式校验

              // 地区校验
              const aCity = {
                11: '北京',
                12: '天津',
                13: '河北',
                14: '山西',
                15: '内蒙古',
                21: '辽宁',
                22: '吉林',
                23: '黑龙江',
                31: '上海',
                32: '江苏',
                33: '浙江',
                34: '安徽',
                35: '福建',
                36: '江西',
                37: '山东',
                41: '河南',
                42: '湖北',
                43: '湖南',
                44: '广东',
                45: '广西',
                46: '海南',
                50: '重庆',
                51: '四川',
                52: '贵州',
                53: '云南',
                54: '西藏',
                61: '陕西',
                62: '甘肃',
                63: '青海',
                64: '宁夏',
                65: '新疆',
                71: '台湾',
                81: '香港',
                82: '澳门',
                91: '国外',
              }
              // 出生日期验证
              const sBirthday = `${idCard.slice(6, 10)}-${Number(idCard.slice(10, 12))}-${Number(
                idCard.slice(12, 14)
              )}`.replace(/-/g, '/')
              const d = new Date(sBirthday)

              // 身份证号码校验 最后4位  包括最后一位的数字/字母X
              let sum = 0
              const weights = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2]
              const codes = '10X98765432'
              for (let i = 0; i < idCard.length - 1; i++) {
                sum += (idCard[i] as any) * weights[i]
              }
              const last = codes[sum % 11] // 计算出来的最后一位身份证号码

              let errorMsg = ''
              if (idCard === '') {
                errorMsg = '身份证号不能为空'
              } else if (!reg.exec(idCard)) {
                errorMsg = '你输入的身份证长度或格式错误'
              } else if (!aCity[Number.parseInt(idCard.slice(0, 2))]) {
                errorMsg = '你的身份证地区非法'
              } else if (sBirthday !== `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`) {
                errorMsg = '身份证上的出生日期非法'
              } else if (idCard[idCard.length - 1] !== last) {
                errorMsg = '你输入的身份证号非法'
              }

              if (errorMsg !== '') {
                callback(new Error(errorMsg))
              } else {
                callback()
              }
            },
            trigger: 'change',
          },
        ] as any,
        card: [
          { required: true, message: '请输入银行卡号', trigger: 'blur' },
          {
            validator: (rule, value, callback): any => {
              if (value.length < 10) {
                callback(new Error('银行卡格式不正确'))
              } else {
                callback()
              }
            },
            trigger: 'change',
          },
        ] as any,
        bank: { required: true, message: '请选择所属银行', trigger: 'blur' },
        bondLimit: [{ required: true, message: '请输入质保金限制', trigger: 'blur' }] as any,
      },
    })
    const title = computed(() => {
      return props.type === 'edit' ? '编辑人工' : '新增人工'
    })

    function initForm() {
      Object.assign(state.form, props.data)
    }
    function onSubmit() {
      formRef.value.validate(async (valid) => {
        if (valid) {
          const fetchFun = props.type === 'add' ? api.addArtificial : api.updateArtificial
          const res: any = await fetchFun(state.form)
          if (res.code === 200) {
            emits('determine')
          }
        }
      })
    }
    function onCancel() {
      state.visible = false
      emits('cancel')
    }
    // created
    if (props.type === 'edit') {
      initForm()
    }

    return {
      ...toRefs(state),
      ...toRefs(props),
      formRef,
      title,
      onSubmit,
      onCancel,
      isLoading,
    }
  },
})
</script>
<style lang="scss" scoped>
.select-width {
  max-width: 200px;
}
</style>
