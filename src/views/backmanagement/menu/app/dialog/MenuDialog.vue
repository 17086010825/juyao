<!--
 * @Description: 新增&&修改
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-27 09:50:36
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-23 09:51:48
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as MenuType from '@/views/backmanagement/menu/app/types'
import { useMenuStore } from '@/views/backmanagement/menu/app/store/menuStore'
import { isLoading as loading } from '@/utils/http'

const {
  closeMenuDialog,
  requestAddMenu,
  requestAddChildMenu,
  requestMenuInfo,
  requestEditMenu,
} = useMenuStore()

const props = defineProps({
  id: {
    type: String,
    default: null,
  },
  type: {
    type: String as PropType<MenuType.MenuDialogType>,
    required: true,
  },
})

const ruleFormRef = ref<FormInstance>()
const formState = reactive<MenuType.MenuDialogForm>({
  id: null,
  parentId: null,
  menuType: 1,
  title: null,
  perm: null,
  appFlagReturn: 1,
  icon: null,
  iconSelect: null,
  color: null,
  colorSelect: null,
  ord: 1,
  flagHandle: 0,
  // 菜单权限样式：默认常规样式
  permDataType: 1,
  // 是否是数据权限按钮 0否1是
  flagDataPerm: 0,
  // 是否默认首页:
  defaultHomePage: 0,
  // 是否首页
  flagHomePage: 0,
  version: 0,
})

const dialogTitle = computed(() => {
  const typeEnum = {
    add: '新增',
    'add-child': '新增子菜单',
  }
  return typeEnum[props.type]
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      // 新增菜单
      if (props.type === 'add') {
        requestAddMenu(formState)
      }

      // 新增子菜单
      if (props.type === 'add-child') {
        requestAddChildMenu(formState)
      }

      // 编辑菜单
      if (props.type === 'edit') {
        requestEditMenu(formState.id, formState)
      }
    }
  })
}

const mergeFormData = async () => {
  const result = await requestMenuInfo(props.id)
  Object.assign(formState, result, {
    appFlagReturn: result.appFlagReturn === 1 ? 1 : 0,
  })
}

const isMenu = computed(() => {
  return formState.menuType === 1
})

watchEffect(() => {
  if (props.type === 'add-child') {
    formState.parentId = props.id
  }
  if (props.type === 'edit') {
    mergeFormData()
  }
})
</script>

<template>
  <el-dialog
    :model-value="true"
    draggable
    width="500px"
    :destroy-on-close="true"
    :title="dialogTitle"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    :before-close="closeMenuDialog"
  >
    <el-form
      ref="ruleFormRef"
      status-icon
      label-width="120px"
      class="jy-form"
      :model="formState"
    >
      <el-form-item
        label="类型"
        prop="menuType"
        :rules="[{ required: true, message: '请选择类型' }]"
      >
        <el-select
          v-model="formState.menuType"
          placeholder="请选择"
          style="width: 300px"
        >
          <el-option label="菜单" :value="1" />
          <el-option
            v-if="['add-child', 'edit'].includes(props.type)"
            label="按钮"
            :value="0"
          />
        </el-select>
      </el-form-item>
      <el-form-item
        :label="`${formState.menuType === 1 ? '菜单名称' : '按钮名称'}`"
        prop="title"
        :rules="[{ required: true, message: '请输入名称', trigger: 'blur' }]"
      >
        <el-input
          v-model.trim="formState.title"
          placeholder="菜单名称或按钮名"
          style="width: 300px"
        />
      </el-form-item>
      <el-form-item
        v-if="!isMenu"
        label="权限标识"
        prop="perm"
        :rules="[
          {
            required: true,
            message: '请输入权限标识',
          },
        ]"
      >
        <el-input
          v-model.trim="formState.perm"
          placeholder="admin:user:add"
          style="width: 300px"
        />
      </el-form-item>
      <el-form-item
        label="默认返回"
        prop="appFlagReturn"
        :rules="[
          {
            required: true,
            message: '请选择菜单&按钮是否默认返回',
          },
        ]"
      >
        <el-select
          v-model="formState.appFlagReturn"
          placeholder="请选择菜单&按钮是否默认返回"
          style="width: 300px"
        >
          <el-option label="不返回" :value="0" />
          <el-option label="返回" :value="1" />
        </el-select>
      </el-form-item>
      <el-form-item
        label="默认图标"
        prop="icon"
        :rules="[
          {
            required: true,
            message: '请输入默认图标',
          },
        ]"
      >
        <el-input
          v-model.trim="formState.icon"
          placeholder="请输入icon"
          style="width: 300px"
        />
      </el-form-item>
      <el-form-item
        v-if="formState.menuType === 1"
        label="选中状态图标"
        prop="iconSelect"
        :rules="[
          {
            required: true,
            message: '请输入选中状态图标',
          },
        ]"
      >
        <el-input
          v-model.trim="formState.iconSelect"
          placeholder="请输入选中状态图标"
          style="width: 300px"
        />
      </el-form-item>

      <el-form-item
        label="默认颜色"
        prop="color"
        :rules="[
          {
            required: true,
            message: '请输入默认颜色',
          },
        ]"
      >
        <el-input
          v-model.trim="formState.color"
          placeholder="请输入默认颜色"
          style="width: 300px"
        />
      </el-form-item>
      <el-form-item
        v-if="formState.menuType === 1"
        label="选中颜色"
        prop="colorSelect"
        :rules="[
          {
            required: true,
            message: '请输入选中颜色',
          },
        ]"
      >
        <el-input
          v-model.trim="formState.colorSelect"
          placeholder="请输入选中颜色"
          style="width: 300px"
        />
      </el-form-item>
      <el-form-item
        v-if="isMenu"
        label="排序"
        prop="ord"
        :rules="[
          {
            required: true,
            message: '请输入排列顺序',
          },
        ]"
      >
        <el-input
          v-model.number="formState.ord"
          placeholder="数字越大越靠后"
          style="width: 300px"
        />
      </el-form-item>
      <el-form-item
        label="是否首页"
        prop="flagHomePage"
        :rules="[
          {
            required: true,
            message: '请选择是否首页',
          },
        ]"
      >
        <el-select
          v-model="formState.flagHomePage"
          placeholder="请选择"
          style="width: 300px"
        >
          <el-option label="否" :value="0" />
          <el-option label="是" :value="1" />
        </el-select>
      </el-form-item>
      <el-form-item
        label="是否默认首页"
        prop="defaultHomePage"
        :rules="[
          {
            required: true,
            message: '请选择是否默认首页',
          },
        ]"
      >
        <el-select
          v-model="formState.defaultHomePage"
          placeholder="请选择"
          style="width: 300px"
        >
          <el-option label="否" :value="0" />
          <el-option label="是" :value="1" />
        </el-select>
      </el-form-item>

      <el-form-item
        v-if="!isMenu"
        label="处理按钮权限"
        prop="flagHandle"
        :rules="[
          {
            required: true,
            message: '请选择后端处理权限',
          },
        ]"
      >
        <el-select
          v-model="formState.flagHandle"
          placeholder="请选择"
          style="width: 300px"
        >
          <el-option label="前端" :value="0" />
          <el-option label="后端" :value="1" />
        </el-select>
      </el-form-item>
      <el-form-item
        label="具备数据权限"
        prop="flagDataPerm"
        :rules="[
          {
            required: true,
            message: '请选择是否具备数据权限',
          },
        ]"
      >
        <el-select
          v-model="formState.flagDataPerm"
          placeholder="请选择是否具备数据权限"
        >
          <el-option label="具备" :value="1" />
          <el-option label="不具备" :value="0" />
        </el-select>
      </el-form-item>
      <!-- 仅按钮展示 -->
      <el-form-item
        v-if="!isMenu"
        label="按钮权限样式"
        prop="permDataType"
        :rules="[
          {
            required: true,
            message: '请选择按钮权限样式',
          },
        ]"
      >
        <el-select
          v-model="formState.permDataType"
          placeholder="请选择对应数据权限表单样式"
        >
          <el-option label="样式1：常规样式" :value="1" />
          <el-option label="样式2：二手房源-商圈" :value="2" />
          <el-option label="样式3：二手房源-常规-商圈" :value="3" />
          <el-option label="样式4：二手房源-tab页-无人员选择" :value="4" />
          <el-option label="样式5：二手房源-tab页-有人员选择" :value="5" />
          <el-option label="样式6：新房-仅楼盘" :value="6" />
          <el-option label="样式7：新房" :value="7" />
          <el-option label="样式8：交易模块" :value="8" />
          <el-option label="样式9：新房平台" :value="9" />
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="closeMenuDialog">取消</el-button>
        <el-button
          :loading="loading"
          type="primary"
          @click="submitForm(ruleFormRef)"
          >确定</el-button
        >
      </span>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
