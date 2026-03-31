<!--
 * @Description:精耕小区
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-21 17:13:44
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 20:16:50
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import { useDepartmentStore } from '@/views/backmanagement/department/store/departmentStore'
import { isLoading as loading } from '@/utils/http'
import { commonAreaTree } from '@/api/common'
import { getTreeNodePath } from '@/utils/utils'

const { requestDeptVillage, requestSaveDeptVillage, closeVillageDialog } = useDepartmentStore()

const props = defineProps({
  id: {
    type: Number,
    default: null,
  },
  row: Object,
})

const ruleFormRef = ref<FormInstance>()
const timestamp = ref(Date.now())
const state = reactive({
  formData: {
    id: props.id,
    villageList: [] as Array<DeptVillageListType>,
  },
  formRules: {},
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      console.log('params:', state.formData)

      const villageList = state.formData.villageList.map((v: any) => v.village[2])
      const params = { deptId: state.formData.id, villageCodes: villageList }
      console.log('params:', params)
      // @ts-ignore
      requestSaveDeptVillage(props.row, params)
    }
  })
}

// 获取当前部门下的精耕小区
const getDeptVillage = async () => {
  const res = await requestDeptVillage(props.id)
  if (!res?.villageCodes?.length) {
    state.formData.villageList.push({
      key: timestamp.value++,
      village: [],
    })
  } else {
    // state.formData.villageList = res.villageCodes
    const { data } = await commonAreaTree()
    state.formData.villageList = res.villageCodes.map((e) => {
      return {
        ...e,
        village: getTreeNodePath(data, e, 'code'),
      }
    })
  }
  console.log('state.formData.villageList:', state.formData.villageList)
}

// watch(
//   () => state.formData.villageList,
//   (nVal, oVal) => {
//     console.log('watch data>>>', nVal)
//   }
// )

function handleAddVillage() {
  state.formData.villageList.push({
    key: timestamp.value++,
    village: [],
  })
}

function handleDelete(index) {
  state.formData.villageList.splice(index, 1)
}

const onCreated = async () => {
  getDeptVillage()
}
onCreated()
</script>

<template>
  <div class="dept-village-dialog">
    <el-dialog
      :model-value="true"
      draggable
      width="860px"
      title="精耕小区"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="closeVillageDialog"
    >
      <el-form
        ref="ruleFormRef"
        status-icon
        label-width="100px"
        class="jy-form"
        :model="state.formData"
        :rules="state.formRules"
      >
        <el-row>
          <el-col v-for="(item, index) in state.formData.villageList" :key="item.key" :span="12" class="more-floor-box">
            <el-form-item
              :key="item.key"
              label="小区名称"
              :prop="'villageList.' + index + '.village'"
              :rules="{
                required: true,
                message: '请输入小区名称',
                trigger: 'blur',
              }"
            >
              <div class="village-wrap">
                <ReCascader v-model="state.formData.villageList[index].village" />
                <el-button v-if="state.formData.villageList.length > 1" type="danger" @click="handleDelete(index)"
                  >删除</el-button
                >
              </div>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row v-if="state.formData.villageList.length < 10">
          <el-col :span="24" class="row-center">
            <el-button type="primary" plain @click="handleAddVillage">添加小区</el-button>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeVillageDialog">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.dept-village-dialog {
  .village-wrap {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .row-center {
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
