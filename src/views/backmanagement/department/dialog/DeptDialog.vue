<!--
 * @Description: 新增&&修改部门信息
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-16 16:47:35
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-23 14:16:57
-->
<script setup lang="ts">
import dayjs from 'dayjs'
import type { FormInstance, FormRules } from 'element-plus'
import DeptMapDialog from '@/views/backmanagement/department/dialog/DeptMapDialog.vue'
import type * as DeptType from '../types'
import * as api from '@/api/backmanagement'
import DeptSearch from '@/components/linkage/DeptSearch.vue'
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
import { useDepartmentStore } from '@/views/backmanagement/department/store/departmentStore'
import { isLoading as loading } from '@/utils/http'
import { checkEightNumberMax, checkTel } from '@/utils/form'
import { getTreeNodePath } from '@/utils/utils'

const {
  enumMap,
  deptState,
  mapDialogState,
  closeDeptDialog,
  requestSaveDept,
  requestDeptInfo,
  requestEditDept,
  openMapDialog,
} = useDepartmentStore()

const props = defineProps({
  id: {
    type: String,
    default: null,
  },
  row: Object,
  type: {
    type: String as PropType<DeptDialogType>,
    required: true,
  },
})

const ruleFormRef = ref<FormInstance>()

const formState = reactive<DeptType.DeptDialogForm>({
  id: props.type === 'edit' ? props.id : null,
  deptName: null,
  pids: [],
  pid: null,
  deptType: null,
  deptStartTime: dayjs().format('YYYY-MM-DD'),
  deptOrd: null,
  deptProvince: null,
  deptCity: null,
  deptArea: null,
  deptAddress: null,
  deptCoordinate: null,
  deptDirectorIds: [],
  deptDirectorId: null,
  deptPhone: null,
  deptAllName: null,
  version: 0,
  deptParentName: null,
})

const deptSearchRef = ref(null)

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      // 新增部门or下级部门
      if (['add', 'add-child'].includes(props.type)) {
        requestSaveDept(formState)
      }

      // 编辑部门
      if (props.type === 'edit') {
        requestEditDept(formState)
      }
    }
  })
}

const provinceList = ref([])
const cityList = ref([])
const areaList = ref([])

const initProvinceList = async () => {
  const res: any = await api.getProvinceListById(0)
  provinceList.value = res.data || []
}

const getCityListByProvinceId = async (provinceId: number) => {
  const res: any = await api.getProvinceListById(provinceId)
  cityList.value = res.data || []
}

const getAreaListByCityId = async (cityId: number) => {
  const res: any = await api.getProvinceListById(cityId)
  areaList.value = res.data || []
}

// 人员回显
const handlePeopleSearchReady = (tree) => {
  if (props.row?.deptDirectorId) {
    const path = getTreeNodePath(tree, props.row?.deptDirectorId, 'id')
    formState.deptDirectorIds = path
  }
}

// 回显部门名称
const handleSetDeptSearchReady = (tree) => {
  // 新增下级部门
  if (['add-child'].includes(props.type)) {
    if (props.row?.id) {
      const path = getTreeNodePath(tree, props.row?.id, 'id')
      formState.pids = path
    }
  }

  // 编辑部门
  if (props.type === 'edit') {
    if (props.row?.pid) {
      const path = getTreeNodePath(tree, props.row?.pid, 'id')
      formState.pids = path
    }
  }
}

const handleMapChange = (point) => {
  formState.deptCoordinate = `${point.lng.value || 0},${point.lat.value || 0}`
}

const mergeFormData = async () => {
  const info = await requestDeptInfo(props.id)
  Object.assign(formState, info)
}

// 根据省查城市
watch(
  () => formState.deptProvince,
  (nVal) => {
    if (nVal) {
      getCityListByProvinceId(nVal)
    }
  },
)

// 根据城市查区
watch(
  () => formState.deptCity,
  (nVal) => {
    if (nVal) {
      getAreaListByCityId(nVal)
    }
  },
)

watch(
  () => formState.pids,
  (nVal) => {
    formState.pid = nVal?.length > 0 ? nVal[nVal?.length - 1] : null
  },
)

watch(
  () => formState.deptDirectorIds,
  (nVal) => {
    formState.deptDirectorId = nVal?.length > 0 ? nVal[nVal?.length - 1] : null
  },
)

// 门店经度
const deptLng = computed(() => {
  const point = formState.deptCoordinate
    ? formState.deptCoordinate.split(',')
    : []
  return point[0] ? +point[0] : null
})

// 门店纬度
const deptLat = computed(() => {
  const point = formState.deptCoordinate
    ? formState.deptCoordinate.split(',')
    : []
  return point[1] ? +point[1] : null
})

const dialogTitle = computed(() => {
  const typeEnum = {
    add: '新增部门',
    'add-child': '新增下级部门',
    edit: '编辑部门',
  }
  return typeEnum[props.type]
})

// 父级部门是否禁用 true：禁用
const isParentDisabled = computed(() => {
  return props.type === 'add-child'
})

const init = () => {
  initProvinceList()

  // 修改信息回显
  if (props.type === 'edit') {
    mergeFormData()
  }
}

init()
</script>

<template>
  <div>
    <el-dialog
      :model-value="true"
      draggable
      width="760px"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :title="dialogTitle"
      :before-close="closeDeptDialog"
    >
      <el-form
        ref="ruleFormRef"
        status-icon
        label-width="100px"
        class="jy-form"
        :model="formState"
      >
        <el-row>
          <el-col :span="12">
            <el-form-item
              label="部门名称"
              prop="deptName"
              :rules="[
                {
                  required: true,
                  message: '请输入部门名称',
                  trigger: 'blur',
                },
                {
                  min: 1,
                  max: 100,
                  message: '最多只能输入50个字符',
                  trigger: 'change',
                },
              ]"
            >
              <el-input
                v-model.trim="formState.deptName"
                placeholder="请输入部门名称"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item
              label="父级部门"
              prop="pids"
              :rules="[
                {
                  required: true,
                  message: '请选择父级部门',
                  trigger: 'change',
                },
              ]"
            >
              <DeptSearch
                ref="deptSearchRef"
                v-model="formState.pids"
                input-width="410px"
                :disabled="isParentDisabled"
                :check-strictly="true"
                @ready="handleSetDeptSearchReady"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item
              label="部门类型"
              prop="deptType"
              :rules="[
                {
                  required: true,
                  message: '请选择部门类型',
                  trigger: 'change',
                },
              ]"
            >
              <el-select
                v-model="formState.deptType"
                placeholder="请选择部门类型"
              >
                <el-option
                  v-for="item in enumMap['DeptTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item
              label="开业时间"
              prop="deptStartTime"
              :rules="[
                {
                  required: true,
                  message: '请选择开业时间',
                  trigger: 'change',
                },
              ]"
            >
              <el-date-picker
                v-model="formState.deptStartTime"
                type="date"
                :disabled="props.type === 'edit'"
                placeholder="请选择开业时间"
                size="default"
                format="YYYY/MM/DD"
                value-format="YYYY-MM-DD"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item
              label="排序"
              prop="deptOrd"
              :rules="[{ validator: checkEightNumberMax, trigger: 'change' }]"
            >
              <el-input
                v-model.trim.number="formState.deptOrd"
                placeholder="数字越小越靠前"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="地址" required>
              <el-form-item
                prop="deptProvince"
                :rules="[
                  {
                    required: true,
                    message: '请选择省份',
                    trigger: 'change',
                  },
                ]"
                style="padding-right: 10px"
              >
                <el-select
                  v-model="formState.deptProvince"
                  filterable
                  placeholder="省"
                  style="width: 140px"
                >
                  <el-option
                    v-for="item in provinceList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                  />
                </el-select>
              </el-form-item>
              <el-form-item
                prop="deptCity"
                style="padding-right: 10px"
                :rules="[
                  {
                    required: true,
                    message: '请选择城市',
                    trigger: 'change',
                  },
                ]"
              >
                <el-select
                  v-model="formState.deptCity"
                  filterable
                  placeholder="市"
                  style="width: 140px"
                >
                  <el-option
                    v-for="item in cityList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                  />
                </el-select>
              </el-form-item>
              <el-form-item
                prop="deptArea"
                style="padding-right: 10px"
                :rules="[
                  {
                    required: true,
                    message: '请选择所在区',
                    trigger: 'change',
                  },
                ]"
              >
                <el-select
                  v-model="formState.deptArea"
                  filterable
                  placeholder="区"
                  style="width: 140px"
                >
                  <el-option
                    v-for="item in areaList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                  />
                </el-select>
              </el-form-item>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="详细地址" prop="deptAddress" required>
              <el-form-item
                prop="deptAddress"
                style="padding-right: 10px"
                :rules="[
                  {
                    required: true,
                    message: '请选择所在区',
                    trigger: 'change',
                  },
                  {
                    min: 1,
                    max: 500,
                    message: '最多只能输入500个字符',
                    trigger: 'change',
                  },
                ]"
              >
                <el-input
                  v-model.trim="formState.deptAddress"
                  placeholder="请输入详细地址"
                  style="width: 320px"
                />
              </el-form-item>
              <el-form-item
                prop="deptCoordinate"
                style="padding-right: 10px"
                :rules="[
                  {
                    required: true,
                    message: '地址没有获取到坐标点，请在地图中选择部门位置',
                    trigger: 'blur',
                  },
                ]"
              >
                <div class="flex-row">
                  <IconifyIconOffline
                    icon="location"
                    class="map-location-icon"
                    @click="openMapDialog"
                  />
                  <el-input v-model.trim="formState.deptCoordinate" disabled />
                </div>
              </el-form-item>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="部门负责人" prop="deptDirectorIds">
              <PeopleSearch
                ref="peopleSearchRef"
                v-model="formState.deptDirectorIds"
                @ready="handlePeopleSearchReady"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item
              label="部门电话"
              prop="deptPhone"
              :rules="[{ validator: checkTel, trigger: 'change' }]"
            >
              <el-input
                v-model.trim="formState.deptPhone"
                placeholder="请输入"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeDeptDialog">取消</el-button>
          <el-button
            :loading="loading"
            type="primary"
            @click="submitForm(ruleFormRef)"
            >确定</el-button
          >
        </span>
      </template>
    </el-dialog>

    <!-- 选择经纬度信息 -->
    <DeptMapDialog
      v-if="mapDialogState.visible"
      :id="mapDialogState.id"
      :lng="deptLng"
      :lat="deptLat"
      @change="handleMapChange"
    />
  </div>
</template>

<style lang="scss" scoped>
.map-location-icon {
  font-size: 1.5rem;
  cursor: pointer;
}
.flex-row {
  gap: 20px;
  display: flex;
}
</style>
