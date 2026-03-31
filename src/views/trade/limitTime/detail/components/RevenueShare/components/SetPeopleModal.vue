<!--
 * @Author: bowen
 * @Date: 2023-02-10 10:35:04
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-11 10:32:15
 * @Description: 设置投资人
-->
<script setup lang="ts">
import * as api from '@/api/trade/limit/detail/revenueShare'
import { deepClone } from '@/utils/common'
import { useInfoStore } from '@/views/trade/limitTime/detail/store/useInfoStore'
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

const submitLoading = ref(false)
const form = reactive<any>({
  list: [],
})

/**
 * @description:提交
 * @return {*}
 */
const handleSubmit = async () => {
  submitLoading.value = true
  await api.settingUpInvestors({
    list: form.list,
    dealId: infoStore.primaryId,
  })
  ElMessage.success('修改成功')
  submitLoading.value = false
  emits('close')
  emits('complete')
}
watch(
  () => props.visible,
  (visible) => {
    if (visible) {
      api
        .previewBeforeSettingUpInvestors({
          dealId: infoStore.primaryId,
        })
        .then((res) => {
          form.list = res.data
        })
      initEnum()
    }
  },
)
</script>

<template>
  <el-dialog :model-value="visible" :title="title" @close="emits('close')">
    <el-table :data="form.list">
      <el-table-column prop="investRoleName" label="角色">
        <template #header>
          <div class="jy-align-center">
            <div>角色</div>
            <el-popover placement="bottom" :width="400" trigger="hover">
              <template #reference>
                <IconifyIconOffline
                  icon="question-filled"
                />
              </template>
              <div>
                <div>业务规则：</div>
                <div>一级投资人分润=利润*分润比例</div>
                <div>二级投资人分润=(利润-一级投资人分润)*分润比例</div>
                <div>
                  三级投资人分润=(利润-二级投资人分润-一级投资人分润)*分润比例
                </div>
                <div>
                  四级投资人分润=(利润-三级投资人分润-二级投资人分润-一级投资人分润)*分润比例
                </div>
                <div>
                  2.设置投资人：在"财务管理-设置投资利润比例"设置投资利润比例后不可再修改投资人
                </div>
              </div>
            </el-popover>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="investUserId" label="投资人">
        <template #default="{ row }">
          <PeopleSearch
            v-model="row.investUserId"
            :placeholder="row.investUserName || '请选择投资人'"
            @update:modelValue="(e) => (row.investUserId = e[e.length - 1])"
          />
        </template>
      </el-table-column>
    </el-table>

    <el-row :gutter="24">
      <el-col :span="20" :off-set="2"> </el-col>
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
