<!--
 * @Author: bowen
 * @Date: 2023-02-10 10:35:04
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 16:33:34
 * @Description: 设置分成
-->
<script setup lang="ts">
import * as api from '@/api/trade/newHouse/detail/revenueShare'
import { deepClone } from '@/utils/common'
import { useInfoStore } from '@/views/trade/newHouseTrade/detail/store/useInfoStore'
import { ElMessage } from 'element-plus'
import useEnum from '@/hook/useEnum'

const { enumMap, initEnum } = useEnum()
const infoStore = useInfoStore()

const props = defineProps({
  visible: Boolean,
  title: String,
  data: Object as PropType<any>,
})
const emits = defineEmits(['close', 'complete'])

const modalFormRef = ref(null)
const submitLoading = ref(false)
const form = reactive({
  list: [],
})

/** 总计 */
const totalPercent = computed(() => {
  if (form.list.length > 1) {
    return form.list.reduce((a, b) => {
      return Number(a?.shareProportion ?? a) + (Number(b.shareProportion) || 0)
    })
  } else if (form.list.length === 1) {
    return form.list[0]?.shareProportion ?? 0
  }
  return 0
})

/**
 * @description:是否展示纠错预设列表
 * @return {*}
 */
const showErrorCorrection = ref(null)

/**
 * @description: 纠错预设列表
 * @return {*}
 */
const errorCorrectionList = reactive([])

/**
 * @description:是否禁用
 * @param {*} computed
 * @return {*}
 */
const isDisabled = computed(() => (item) => {
  if (item.isAdd) {
    return false
  }
  if (!errorCorrectionList.includes(item.id)) {
    return true
  }
  return false
})

/**
 * @description: 纠错
 * @param {*} id
 * @return {*}
 */
const handleErrorCorrection = ({ id }) => {
  // 取消纠错
  if (errorCorrectionList.includes(id)) {
    errorCorrectionList.splice(errorCorrectionList.indexOf(id), 1)
    // 还原数据
    const originData = props.data.details.find((i) => i.id === id)
    Object.assign(
      form.list[form.list.findIndex((i) => i.id === id)],
      originData,
    )
    return
  }
  errorCorrectionList.push(id)
}
/**
 * @description: 添加分成
 * @return {*}
 */
const handleAddItem = () => {
  form.list.push({ isAdd: true })
}
/**
 * @description: 删除新增的分成
 * @return {*}
 */
const handleDeleteItem = (index) => {
  form.list.splice(index, 1)
}

/**
 * @description:提交
 * @return {*}
 */
const handleSubmit = () => {
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      if (Number(totalPercent.value) !== 100) {
        ElMessage.warning('请检查分成比例!确保比例合计为100%')
        submitLoading.value = false
        return
      }
      try {
        await api.saveRevenueShare({ list: form.list, shareId: props.data.id })
        ElMessage.success('修改成功')
        emits('close')
        emits('complete')
      } catch (error) {
      } finally {
        submitLoading.value = false
      }
    }
  })
}
watch(
  () => props.visible,
  (visible) => {
    if (visible) {
      form.list = deepClone(props.data.details) || []
      initEnum()
    }
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="title"
    width="1000px"
    @close="emits('close')"
  >
    <el-row :gutter="24">
      <el-col :span="20">
        <el-form ref="modalFormRef" :model="form" label-suffix=":">
          <el-row>
            <el-col :span="7">分成人</el-col>
            <el-col :span="7" :offset="1">分成理由</el-col>
            <el-col :span="5" :offset="1">分成比例(%)</el-col>
          </el-row>
          <template v-for="(item, index) in form.list" :key="item.id">
            <el-row align="middle">
              <el-col
                :span="7"
                :style="isDisabled(item) ? { cursor: 'not-allowed' } : {}"
              >
                <el-form-item
                  :prop="`list.${index}.shareUserId`"
                  :rules="[
                    {
                      required: true,
                      message: '请选择分成人',
                      trigger: 'change',
                    },
                  ]"
                >
                  <PeopleSearch
                    :placeholder="item.shareUserName || '请选择分成人'"
                    :disabled="isDisabled(item)"
                    @update:modelValue="
                      (e) => (item.shareUserId = e[e.length - 1])
                    "
                  />
                </el-form-item>
              </el-col>
              <el-col :span="7" :offset="1">
                <el-form-item
                  :prop="`list.${index}.shareReason`"
                  :rules="[
                    {
                      required: true,
                      message: '请选择分成理由',
                      trigger: 'change',
                    },
                  ]"
                >
                  <el-select
                    v-model="item.shareReason"
                    :disabled="isDisabled(item)"
                  >
                    <el-option
                      v-for="option in infoStore.enumMap['ShareUserTypeEnum']"
                      :key="option.code"
                      :value="option.code"
                      :label="option.label"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="5" :offset="1">
                <el-form-item
                  :prop="`list.${index}.shareProportion`"
                  :rules="[
                    {
                      required: true,
                      message: '请输入分成比例',
                      trigger: 'change',
                    },
                  ]"
                >
                  <el-input
                    v-model="item.shareProportion"
                    :disabled="isDisabled(item)"
                  >
                    <template #append>%</template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col v-if="item.isAdd" :span="2" :offset="1">
                <el-form-item>
                  <el-link
                    type="primary"
                    @click="() => handleDeleteItem(index)"
                  >
                    删除
                  </el-link>
                </el-form-item>
              </el-col>
              <el-col v-else :span="2" :offset="1">
                <el-form-item>
                  <el-link
                    type="primary"
                    @click="() => handleErrorCorrection(item)"
                  >
                    {{
                      errorCorrectionList.includes(item.id)
                        ? '取消纠错'
                        : '纠错'
                    }}
                  </el-link>
                </el-form-item>
              </el-col>
            </el-row>
            <el-col
              v-if="errorCorrectionList.includes(item.id)"
              :span="21"
              style="padding: 0"
            >
              <el-form-item
                :prop="`list.${index}.errorReason`"
                :rules="[
                  {
                    required: true,
                    message: '请输入纠错原因',
                    trigger: 'blur',
                  },
                  {
                    max: 50,
                    message: '最多输入50个字符',
                    trigger: 'blur',
                  },
                ]"
              >
                <el-input
                  v-model="item.errorReason"
                  type="textarea"
                  placeholder="请输入纠错原因（必填）"
                  maxlength="50"
                  show-word-limit
                  style="margin-top: 12px"
                />
              </el-form-item>

              <div
                class="jy-justify-end jy-align-center"
                style="margin-top: 12px"
              >
                <el-link
                  type="primary"
                  @click="
                    () => {
                      showErrorCorrection === item.id
                        ? (showErrorCorrection = null)
                        : (showErrorCorrection = item.id)
                    }
                  "
                >
                  {{
                    showErrorCorrection === item.id
                      ? '收起预设原因'
                      : '展开预设原因'
                  }}
                </el-link>
              </div>
              <div v-if="showErrorCorrection === item.id" class="tag_box">
                <div
                  v-for="tag in enumMap['share_error_correction']"
                  :key="tag.code"
                  class="tag_box_tag"
                  @click="item.errorReason = tag.label"
                >
                  {{ tag.label }}
                </div>
              </div>
            </el-col>
          </template>
          <el-divider border-style="dashed" />
          <el-col :span="5" :offset="16" style="padding: 0">
            <div
              :style="
                totalPercent > 100
                  ? { color: 'var(--jy-color-red)' }
                  : totalPercent === 100
                  ? { color: 'var(--jy-color-green)' }
                  : {}
              "
            >
              合计:{{ totalPercent }}%
            </div>
          </el-col>
          <el-divider border-style="dashed" />
          <div class="jy-justify-center" style="margin-top: 12px">
            <el-button color="#3370FF" plain @click="handleAddItem"
              >添加分成</el-button
            >
          </div>
        </el-form>
      </el-col>
      <el-col :span="4">
        <div>分成说明</div>
        <div>
          {{ data.shareDescription }}
        </div>
      </el-col>
    </el-row>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
          >提 交</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.tag_box {
  margin-top: 12px;
  background: #eee;
  padding: 12px;
  border-radius: 3px;
  &_tag {
    background: #fff;
    display: inline-block;
    padding: 6px 12px;
    border-radius: 5px;
    cursor: pointer;
    margin-right: 12px;
  }
}
</style>
