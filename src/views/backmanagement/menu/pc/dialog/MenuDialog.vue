<!--
 * @Description: 新增&&修改
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-16 08:31:20
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-27 09:19:49
-->
<script setup lang="ts">
import { leftAssign } from '@hz_org/utils'
import type { FormInstance, FormRules } from 'element-plus'
import type * as MenuType from '@/views/backmanagement/menu/pc/types'
import { useMenuStore } from '@/views/backmanagement/menu/pc/store/menuStore'
import { isLoading as loading } from '@/utils/http'

const {
  menuState,
  closeMenuDialog,
  requestAddMenu,
  requestAddChildMenu,
  requestMenuInfo,
  requestEditMenu,
} = useMenuStore()

const props = defineProps({
  id: {
    type: Number,
    default: null,
  },
  type: {
    type: String as PropType<MenuType.MenuDialogType>,
    required: true,
  },
})

const ruleFormRef = ref<FormInstance>()
const state = reactive({
  formData: {
    id: null,
    parentId: null,
    menuType: 1,
    title: null,
    name: null,
    path: null,
    component: 'Layout',
    redirect: null,
    perm: null,
    icon: 'IF-icon-home',
    ord: 1,
    // 权限处理 0：前端 1：后端
    flagHandle: 0,
    // 菜单权限样式：默认常规样式
    permDataType: 1,
    // 是否是数据权限按钮 0否1是
    flagDataPerm: 0,
  },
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
        requestAddMenu(state.formData)
      }

      // 新增子菜单
      if (props.type === 'add-child') {
        requestAddChildMenu(state.formData)
      }

      // 编辑菜单
      if (props.type === 'edit') {
        requestEditMenu(state.formData)
      }
    }
  })
}

const mergeFormData = async () => {
  const result = await requestMenuInfo(props.id)
  // @ts-ignore
  state.formData = leftAssign(state.formData, result)
}

onMounted(async () => {
  if (props.type === 'add-child') {
    state.formData.parentId = props.id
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
    width="860px"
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
      class="jy-el-inline-form"
      :model="state.formData"
    >
      <el-form-item
        label="类型"
        prop="menuType"
        :rules="[{ required: true, message: '请选择类型' }]"
      >
        <el-select v-model="state.formData.menuType" placeholder="请选择">
          <el-option label="菜单" :value="1" />
          <el-option
            v-if="['add-child', 'edit'].includes(props.type)"
            label="按钮"
            :value="0"
          />
        </el-select>
      </el-form-item>
      <el-form-item
        :label="`${state.formData.menuType === 1 ? '菜单名称' : '按钮名称'}`"
        prop="title"
        :rules="[{ required: true, message: '请输入名称' }]"
      >
        <el-input
          v-model.trim="state.formData.title"
          placeholder="菜单名称或按钮名"
        />
      </el-form-item>
      <el-form-item
        v-if="state.formData.menuType === 1"
        label="路由名称"
        prop="name"
        :rules="[
          {
            required: state.formData.menuType === 1,
            message: '请输入路由名称',
          },
        ]"
      >
        <el-input
          v-model.trim="state.formData.name"
          placeholder="backmanagement(路由名称唯一)"
        />
      </el-form-item>
      <el-form-item
        v-if="state.formData.menuType === 1"
        label="路由地址"
        prop="path"
        :rules="[
          {
            required: state.formData.menuType === 1,
            message: '请输入路由地址',
          },
        ]"
      >
        <el-input
          v-model.trim="state.formData.path"
          placeholder="/backmanagement"
        />
      </el-form-item>
      <el-form-item
        v-if="state.formData.menuType === 1"
        label="组件路径"
        prop="component"
        :rules="[{ required: true, message: '请输入组件路径' }]"
      >
        <el-input
          v-model.trim="state.formData.component"
          placeholder="views/backmanagement/menu/index.vue"
        />
      </el-form-item>
      <el-form-item
        v-if="state.formData.menuType === 1"
        label="默认跳转"
        prop="redirect"
      >
        <el-input
          v-model.trim="state.formData.redirect"
          placeholder="路由redirect的指向"
        />
      </el-form-item>
      <el-form-item
        v-if="state.formData.menuType === 0"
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
          v-model.trim="state.formData.perm"
          placeholder="admin:user:add"
        />
      </el-form-item>
      <el-form-item
        v-if="state.formData.menuType === 1"
        label="图标"
        prop="icon"
        :rules="[
          {
            required: true,
            message: '请输入图标',
          },
        ]"
      >
        <el-input
          v-model.trim="state.formData.icon"
          placeholder="IF-icon-zlunbotu"
        />
      </el-form-item>
      <el-form-item
        v-if="state.formData.menuType === 1"
        label="排序"
        prop="ord"
        :rules="[
          {
            required: true,
            message: '请输入排列顺序',
          },
        ]"
      >
        <el-input v-model.number="state.formData.ord" placeholder="请输入" />
      </el-form-item>
      <el-form-item
        v-if="state.formData.menuType === 0"
        label="处理按钮权限"
        prop="flagHandle"
        :rules="[
          {
            required: true,
            message: '请选择后端处理权限',
          },
        ]"
      >
        <el-select v-model="state.formData.flagHandle" placeholder="请选择">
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
            message: '请选择该按钮是否具备数据权限',
          },
        ]"
      >
        <el-select
          v-model="state.formData.flagDataPerm"
          placeholder="请选择该按钮是否具备数据权限"
        >
          <el-option label="具备" :value="1" />
          <el-option label="不具备" :value="0" />
        </el-select>
      </el-form-item>
      <!-- 仅按钮展示 -->
      <el-form-item
        v-if="state.formData.menuType === 0"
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
          v-model="state.formData.permDataType"
          placeholder="请选择对应数据权限表单样式"
        >
          <el-option label="样式1：常规样式" :value="1" />
          <el-option label="样式2：二手房源-商圈" :value="2" />
          <el-option label="样式3：二手房源-常规+商圈" :value="3" />
          <el-option label="样式4：二手房源-tab页+无人员选择" :value="4" />
          <el-option label="样式5：二手房源-tab页+有人员选择" :value="5" />
          <el-option label="样式6：新房-仅楼盘" :value="6" />
          <el-option label="样式7：新房" :value="7" />
          <el-option
            label="样式8：交易模块(交易创建人+业务项目单创建人+业务项目单分成人)"
            :value="8"
          />
          <el-option label="样式9：新房平台" :value="9" />
          <el-option
            label="样式10：限时闪卖交易(交易创建人+投资人)"
            :value="10"
          />
          <el-option label="样式11：交易(仅交易创建人)" :value="11" />
          <el-option
            label="样式12：交易(交易创建人+业务项目单分成人)"
            :value="12"
          />
          <el-option label="样式13：交易(仅业务项目单创建人)" :value="13" />
          <el-option
            label="样式14：交易(业务项目单创建人+业务项目单分成人)"
            :value="14"
          />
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
