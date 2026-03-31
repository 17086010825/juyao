<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-15 16:11:24
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-21 14:47:56
 * @FilePath: \juyao-platform\src\views\port\clerk\dialog\CherkDialog.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<script lang="ts" setup>
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useDialog } from '../hooks'
import { addClerk, getCheckedDept, updateClerk } from '@/api/port'
import { deptRootList } from '@/api/department'
const { state, onDeptSelect, handleCheckAllChange, handleCheckedChange } =
  useDialog()
const emit = defineEmits(['cancel', 'determine'])

const props = defineProps({
  type: {
    type: String,
    default: 'add',
  },
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
})

const initialize = async () => {
  if (props.type === 'update') {
    const { userId, userName } = props.data
    state.form.userId = userId
    state.form.userName = userName
    getCheckedShops()
  }
  deptRootListFun()
}
const getCheckedShops = async () => {
  const response = await getCheckedDept(props.data.setClerkPortId)
  if (response.code === 200) {
    const { deptList = [] } = response.data || {}
    deptList.forEach((i) => {
      state.checkedShops.push(`${i.depId}:${i.depName}`)
    })
    // state.checkedShops = deptList
  }
}

// 顶级部门列表
const deptRootListFun = async () => {
  const response = await deptRootList()
  if (response.code === 200) {
    state.deptList = response.data || []
  }
}

const onSubmit = () => {
  state.loading = true
  const { userId = [] } = state.form
  const checkedList = convertParams()
  const params = {
    userId: props.data.userId || userId[userId.length - 1],
    deptList: checkedList,
  }
  if (props.type === 'add') addClerkFun(params)

  if (props.type === 'update')
    updateClerkFun({ ...params, setClerkPortId: props.data.setClerkPortId })
}
const addClerkFun = (params) => {
  state.loading = true
  addClerk(params)
    .then((res) => {
      state.loading = false
      if (res.code === 200) {
        ElMessage.success('操作成功')
        emit('determine')
      }
    })
    .catch(() => {
      state.loading = false
    })
}
const updateClerkFun = (params) => {
  state.loading = true
  updateClerk(params)
    .then((res) => {
      state.loading = false
      if (res.code === 200) {
        ElMessage.success('操作成功')
        emit('determine')
      }
    })
    .catch(() => {
      state.loading = false
    })
}

const onCancel = () => {
  emit('cancel')
}
const convertParams = () => {
  const { checkedShops = [] } = state
  let obj = {}
  const list = []
  checkedShops.forEach((v) => {
    obj = { depId: v.split(':')[0], depName: v.split(':')[1] }
    list.push(obj)
  })
  return list
}
initialize()
</script>
<template>
  <el-dialog
    v-model="state.visible"
    :title="type === 'add' ? '新增门店审批' : '修改门店审批'"
    width="860px"
    :before-close="onCancel"
    top="40px"
  >
    <div class="cherk-dialog-container">
      <div class="container-flex">
        <div class="flex-item">
          <span>文职用户：</span>
          <PeopleSearch ref="peopleSearchRef" v-model="state.form.userId" />
        </div>
        <div class="flex-item ml20">
          <span>关联门店：</span>
          <el-select
            v-model="state.deptSelect"
            style="width: 150px"
            placeholder="请选择大区"
            filterable
            @change="onDeptSelect"
          >
            <el-option
              v-for="item in state.deptList"
              :key="item.depId"
              :label="item.depName"
              :value="item.depId"
            />
          </el-select>
        </div>
      </div>
      <div class="flex-row content">
        <div
          v-if="state.shopList.length"
          style="margin: 15px 0; width: 55%; border-right: 1px solid #ddd"
        >
          <el-checkbox
            v-model="state.checkAll"
            :indeterminate="state.isIndeterminate"
            @change="handleCheckAllChange"
            >全选</el-checkbox
          >
          <div class="check-tit">该大区下门店</div>
          <el-checkbox-group
            v-model="state.checkedShops"
            @change="handleCheckedChange"
          >
            <el-checkbox
              v-for="(item, index) in state.shopList"
              :key="index"
              class="check-css"
              :label="item.depId + ':' + item.depName"
              >{{ item.depName }}</el-checkbox
            >
          </el-checkbox-group>
        </div>
        <div v-if="state.checkedShops.length" class="check-box">
          <div class="check-tit">已选门店</div>
          <div class="flex-row">
            <div
              v-for="(item, index) in state.checkedShops"
              :key="index"
              class="check-css"
            >
              {{ item.split(':')[1] }}
            </div>
          </div>
        </div>
      </div>
    </div>
    <template #footer>
      <el-button @click="onCancel">取消</el-button>
      <el-button type="primary" :loading="state.loading" @click="onSubmit"
        >确定</el-button
      >
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
.cherk-dialog-container {
  position: relative;
  .container-flex {
    display: flex;
    :deep(.input-box) {
      width: 214px;
    }
    .flex-item {
      display: flex;
      justify-content: center;
      align-items: center;
      span {
        margin-right: 2px;
      }
    }
    .ml20 {
      margin-left: 20px;
    }
  }
  .content {
    max-height: calc(100vh - 310px);
    overflow: auto;
  }
}
.form-item {
  width: 214px;
}
.f1 {
  flex: 1;
}
.shop-css {
  font-size: 14px;
  color: #333;
  padding: 10px;
}
.flex-row {
  display: flex;
  flex-wrap: wrap;
}
.check-box {
  margin: 15px 0px;
  width: 45%;
  padding-left: 20px;
}
.check-tit {
  font-size: 14px;
  color: #333;
  font-weight: bold;
  padding-bottom: 17px;
}
.check-css {
  width: 120px;
  padding-bottom: 10px;
}
</style>
