<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-28 14:26:48
 * @Description: modal模板
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { saveList } from '@/api/dataDocking'
import useBank from '@/hook/useBank'
const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  title: {
    type: String,
    required: true,
    default() {
      return ''
    },
  },
  type: {
    type: String,
    default() {
      return 'add'
    },
  },
  data: {
    type: Object as PropType<any>,
    required: true,
    default() {
      return {}
    },
  },
  collectionList: {
    type: Object,
    default() {
      return {}
    },
  },
})

const emits = defineEmits(['close', 'after-modal-submit'])

const defaultParams = () => ({
  bankInfo: '',
  cardCode: '',
  checkReturn: '',
  checkStatus: '',
  checkStatusName: '',
  collectionMode: '',
  collectionModeName: '',
  houseCode: '',
  remark: '',
  sealAmount: '',
  sealCode: '',
  sealDate: '',
  sealDept: '',
  sealUserName: '',
  checkDeptList: [],
  sealWater: '',
})

// 按钮提交loading
const submitLoading = ref(false)

// modal form ref
const modalFormRef = ref(null)

const form = reactive(defaultParams())

const rules = reactive({})
const { bankList, getBankList } = useBank()
const submit = () => {
  // 提交时进行表单校验
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      const cardCode = form.cardCode
      const bankItem = bankList.find((item) => item.cardCode === cardCode)
      form.bankInfo = bankItem.bankInfo

      submitLoading.value = true
      saveList(form)
        .then((res) => {
          submitLoading.value = false
          if (res.code === 200) {
            ElMessage({
              type: 'success',
              message: '修改成功!',
            })
            emits('after-modal-submit')
          }
        })
        .catch(() => {
          submitLoading.value = false
        })
    }
  })
}

// modal被打开时执行
watch(
  () => props.visible,
  () => {
    if (props.visible) {
      getBankList()
      if (props.data.size) {
        for (const iterator of props.data) {
          form[iterator[0]] = iterator[1]
        }
      }
    } else {
      Object.assign(form, defaultParams())
    }
  }
)
</script>

<template>
  <el-dialog :model-value="visible" :title="title" destroy-on-close @close="emits('close')">
    <el-form ref="modalFormRef" :model="form" label-width="110px" :rules="rules">
      <el-row>
        <!-- 银行信息 -->
        <el-col :span="12">
          <el-form-item label="银行信息:" prop="leaveDate">
            <el-select v-model="form.cardCode" placeholder="请选择" filterable>
              <el-option v-for="(item, index) in bankList" :key="index" :label="item.bankInfo" :value="item.cardCode" />
            </el-select>
          </el-form-item>
        </el-col>

        <!-- 收款方式 -->
        <el-col :span="12">
          <el-form-item label="收款方式:">
            <el-select v-model="form.collectionMode" placeholder="请选择" class="w200">
              <el-option v-for="item in collectionList" :key="item.code" :label="item.name" :value="item.code" />
            </el-select>
          </el-form-item>
        </el-col>
        <!-- 封盘金额 -->
        <el-col :span="12">
          <el-form-item label="封盘金额(元):" prop="sealAmount">
            <el-input v-model="form.sealAmount" class="w200" min="1" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="流水号:" prop="sealWater">
            <el-input v-model="form.sealWater" class="w200" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-form-item label="备注">
        <el-input v-model="form.remark" rows="4" type="textarea" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
