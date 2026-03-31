<template>
  <div>
    <el-dialog title="添加费用" :modle-value="$props.data.visible" :before-close="onClose" width="600px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="超预算费用" prop="budgetAmount">
          <el-input v-model="form.budgetAmount" placeholder="请输入"><template #append>元</template></el-input>
        </el-form-item>
        <el-form-item label="窝工费" prop="idlingAmount">
          <el-input v-model="form.idlingAmount" placeholder="请输入"><template #append>元</template></el-input>
        </el-form-item>
        <el-form-item label="惩罚奖励" prop="rewardsPunishmentsAmount">
          <el-input v-model="form.rewardsPunishmentsAmount" placeholder="请输入"
            ><template #append>元</template></el-input
          >
        </el-form-item>
        <el-form-item label="惩罚奖励备注" prop="rewardsPunishmentsRemark">
          <el-input v-model="form.rewardsPunishmentsRemark" type="textarea" placeholder="请输入" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="plr32">
          <el-button @click="onClose">取消</el-button>
          <el-button type="primary" @click="onSubmit">确定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { decorationWorkuseSingleAddCost } from '@/api/renovation'

import { reactive, ref } from 'vue'
import { successMessage } from '@/utils/message'

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['close', 'complete'])

const formRef = ref()

const data = reactive({
  form: {
    id: props.data.details?.id,
    budgetAmount: props.data.details?.budgetAmount, //	超预算费用（扣除）
    idlingAmount: props.data.details?.idlingAmount, //	窝工费（扣除）
    rewardsPunishmentsAmount: props.data.details?.rewardsPunishmentsAmount, //	惩罚奖励金额（奖励正数；惩罚负数）
    rewardsPunishmentsRemark: props.data.details?.rewardsPunishmentsRemark, // 惩罚奖励备注(rewardsPunishmentsAmount不等于0时必填)
  },
  rules: {
    budgetAmount: [{ required: true, trigger: 'blur', message: '请输入' }],
    idlingAmount: [{ required: true, trigger: 'blur', message: '请输入' }],
    rewardsPunishmentsAmount: [{ required: true, trigger: 'blur', message: '请输入' }],
    rewardsPunishmentsRemark: [
      {
        validator: (rule, value, next) => {
          console.log(1)
          if (data.form.budgetAmount) {
            if (!value && value !== 0) {
              next(new Error('请填写备注'))
            }
          }
          next()
        },
        trigger: 'blur',
      },
    ],
  },
})
const { rules, form } = toRefs(data)
function onClose() {
  emit('close')
}

function onSubmit() {
  formRef.value.validate((flag) => {
    if (flag) {
      decorationWorkuseSingleAddCost(data.form).then((res) => {
        if (res.code === 200) {
          successMessage('添加成功')
          emit('complete')
        }
      })
    }
  })
}
</script>

<style scoped></style>
