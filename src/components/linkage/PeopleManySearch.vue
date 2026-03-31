<!--
 * @Description: 人员选择器
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-11 09:41:49
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 19:55:04
-->
<script lang="ts" setup>
import { commonDeptList } from '@/api/common'
import { userGetDeptId, userLike } from '@/api/user'

const props = defineProps({
  // 用户反显名称
  name: {
    type: String,
    default: null,
  },
  placeholder: {
    type: String,
    default: '选择人员',
  },
  // 在职状态 0:查询全部用户, 1:在职, 2:离职
  inOffice: {
    type: [String, Number],
    default: 1,
  },
})

const emits = defineEmits(['change'])
const cascaderPanelRef = ref()
const popoverVisible = ref(false)
const isLoading = ref(false)
const searchValue = ref(null)
const invertName = ref('')
const cascaderModel = ref([])
const timer = ref(null)

// 级联数据源
const cascaderProps = {
  lazy: true,
  lazyLoad(node, resolve) {
    const { level, value, data } = node
    setTimeout(() => {
      getChildren(value, level)

      async function getChildren(val, level) {
        let res: any = {}
        let list = []

        // 根级部门
        if (level === 0) {
          res = await commonDeptList({ pid: val ? val : 0 })
          list = (res.data || []).map((v) => ({
            ...v,
            label: v.deptName,
            value: v.id,
          }))
        } else {
          // 当前为叶子节点时，代表当前部门没有子级部门，需要查询该部门下的所有人员，反之查询部门接口
          if (data.isLeaf === 1) {
            res = await userGetDeptId(val)
            list = (res.data || []).map((v) => ({
              ...v,
              label: v.userNick,
              value: v.id,
              leaf: true,
            }))
          } else {
            res = await commonDeptList({ pid: val ? val : 0 })
            list = (res.data || []).map((v) => ({
              ...v,
              label: v.deptName,
              value: v.id,
            }))
          }
        }
        const nodes = list
        resolve(nodes)
      }
    }, 0)
  },
}

/**
 * @description: popover 显示时触发
 * @return {*}
 */
const handleShowPopover = () => {
  popoverVisible.value = true
}

/**
 * @description: popover 隐藏时触发
 * @return {*}
 */
const handleHidePopover = () => {
  popoverVisible.value = false
}

/**
 * @description: el-autocomplete 远程搜索
 * @param {String} queryString 输入的关键字
 * @param {Array} cb 返回的数据
 * @return {*}
 */
const querySearchAsync = (queryString: string, cb: any) => {
  console.log(queryString)
  clearTimeout(timer.value)
  isLoading.value = true
  if (queryString) {
    timer.value = setTimeout(() => {
      userLike(queryString, props.inOffice).then((res: any) => {
        if (res.code === 200) {
          cb(res.data)
        }
      })
    }, 1000)
  } else {
    cb([])
  }
}

/**
 * @description: 搜索选择
 * @param {*} item
 * @return {*}
 */
const handleSelect = (item) => {
  invertName.value = `${item.deptName}-${item.userNick}`
  // cascaderModel.value = []
  popoverVisible.value = false
  emits('change', item)
}

/**
 * @description:cascader选中
 * @return {*}
 */
const handleChecked = () => {
  const data = cascaderPanelRef.value.getCheckedNodes()[0].data || {}
  invertName.value = cascaderPanelRef.value.getCheckedNodes()[0].pathLabels.slice(-2).join('-')
  // cascaderModel.value = []
  popoverVisible.value = false
  emits('change', data)
}

/**
 * @description: 清空
 * @return {*}
 */
const clear = () => {
  invertName.value = ''
  cascaderModel.value = []
}

// 监听清空逻辑
watchEffect(() => {
  if (!props.name && invertName.value) {
    clear()
  }
  if (props.name && !invertName.value) {
    invertName.value = props.name
  }
})
</script>
<template>
  <el-popover
    v-model="popoverVisible"
    placement="bottom-start"
    trigger="click"
    popper-class="popover"
    @before-enter="handleShowPopover"
    @before-leave="handleHidePopover"
  >
    <div>
      <div class="auto-input">
        <el-autocomplete
          v-model="searchValue"
          :fetch-suggestions="querySearchAsync"
          placeholder="搜索"
          :trigger-on-focus="false"
          @select="handleSelect"
        >
          <template #default="{ item }">
            <div class="flex-row-center" style="display: flex">
              <span class="f1">{{ item.userNick }}</span>
              <span class="addr">{{ item.deptName }}</span>
            </div>
          </template>
        </el-autocomplete>
      </div>
      <div v-if="!searchValue">
        <el-cascader-panel
          ref="cascaderPanelRef"
          v-model="cascaderModel"
          clearable
          :props="cascaderProps"
          placeholder="请选择"
          @change="handleChecked"
        />
      </div>
    </div>
    <template #reference>
      <div class="input-box">
        <div v-if="invertName" class="f1 overflow">
          {{ invertName || props.name }}
        </div>
        <div v-else class="f1 cddd">
          {{ props.placeholder }}
        </div>
        <IconifyIconOffline icon="arrow-down" :class="[!popoverVisible ? 'arrow-down' : 'arrow-up']" />
      </div>
    </template>
  </el-popover>
</template>
<style>
.popover {
  width: auto !important;
}
</style>
<style scoped lang="scss">
:deep(.el-autocomplete) {
  width: 100%;
}

.input-box {
  width: 100%;
  height: 32px;
  line-height: 32px;
  cursor: pointer;
  background-color: var(--el-fill-color-blank);
  background-image: none;
  border-radius: 2px;
  border: var(--el-border);
  box-sizing: border-box;
  color: #606266;
  display: flex;
  align-items: center;
  font-size: inherit;
  outline: none;
  padding: 0 8px 0 12px;
  transition: border-color 0.2s cubic-bezier(0.645, 0.045, 0.355, 1);
  width: 100%;
  user-select: none;
  &:active {
    border-color: var(--el-color-primary);
  }
  .text {
    color: var(--el-text-color-primary);
  }
}

.auto-input {
  margin-bottom: 10px;
}

.cddd {
  color: var(--el-text-color-placeholder);
  font-size: 14px;
}

.overflow {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 14px;
}

.f1 {
  flex: 1;
}
.arrow-down {
  transform: rotate(0deg);
  transition: all 0.3s;
}
.arrow-up {
  transform: rotate(180deg);
  transition: all 0.3s;
}
:deep(.el-icon) {
  position: absolute;
}
</style>
