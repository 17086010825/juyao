<!--装修 人员清单/项目相关人员-->
<template>
  <div class="bill">
    <div class="header">
      <TitleBar class="blue">
        <template #title>人员清单</template>
        <template #subtitle>({{ dealCode }})</template>
        <template #right>
          <el-button v-show="getHexAuth(buttonType, 2)" type="primary" @click="onCommit">提交</el-button>
        </template>
      </TitleBar>
    </div>
    <div class="weight-line" />
    <div class="line" />
    <main class="main">
      <div v-for="i in 4" :key="i" class="item">
        <div v-if="i === 1" class="title">项目施工人员</div>
        <div v-if="i === 2" class="title">文职相关人员</div>
        <div v-if="i === 3" class="title">请您选择监理</div>
        <div v-if="i === 4" class="title">请选择预算员</div>
        <el-select v-if="i === 3" v-model="onSupervisor" class="">
          <el-option
            v-for="item in dic.outerSupervisorList"
            :key="item.id"
            :value="item.userId"
            :label="item.userName"
          />
        </el-select>
        <el-select v-if="i === 4" v-model="onBudgeter" class="">
          <el-option v-for="item in dic.outerBudgeterList" :key="item.id" :value="item.userId" :label="item.userName" />
        </el-select>
        <!--        <div v-if="i===3" class="title">监理相关人员</div>-->
        <!--        <div v-if="i===4" class="title">预算相关人员</div>-->
        <!--        施工人员-->
        <ul v-if="i === 1" class="list">
          <li v-if="!dic.onWorkerList.length" style="color: #999">请添加施工人员</li>
          <li v-for="item in dic.onWorkerList" :key="item.userId">
            <div>{{ item.workName || '工种' }}-{{ item.userName }}</div>
            <div class="close-bar" @click="onDelete({ userId: item.userId, type: i })" />
          </li>
        </ul>
        <!--        文职人员-->
        <ul v-if="i === 2" class="list">
          <li v-if="!dic.onClerkList.length" style="color: #999">请添加文职人员</li>
          <li v-for="item in dic.onClerkList" :key="item.userId">
            <div>{{ (typeEnum.find((e) => e.code === item.clerkType) || {}).name }}-{{ item.userName }}</div>
            <div
              v-if="onClerkList.findIndex((e) => e.userId === item.userId) === -1"
              class="close-bar"
              @click="onDelete({ userId: item.userId, type: 2 })"
            />
          </li>
        </ul>
        <div v-if="[1, 2].includes(i)" class="add-btn">
          <div
            class="add-btn-wrap"
            @click="
              dialogChange({
                visible: dialog.type === i ? !dialog.visible : true,
                type: i,
              })
            "
          >
            <div class="before" />
            <div class="after" />
          </div>
          <div class="dialog">
            <PersonSearch
              v-if="dialog.visible && dialog.type === i"
              :has-type="i === 2"
              :per-type="i"
              :list="[dic.outerWorkerList, dic.outerClerkList][i - 1]"
              @commit="onAdd"
              @close="dialogChange({ visible: false })"
            />
          </div>
        </div>
      </div>
    </main>
    <div class="line" />
  </div>
</template>

<script setup lang="ts">
import '@/views/material/styles/index.scss'
import { deepClone } from '@hz_org/utils'
import { ElMessageBox } from 'element-plus'
import { getHexAuth } from '../../../../utils/material/utils'
import PersonSearch from '@/views/material/components/common/PersonSearch.vue'
import { projectBudgetingGetUserJobRoles, projectPeopleAddOrEdit, projectPeopleGetDetails } from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { errorMessage, successMessage } from '@/utils/message'
const {
  globalData: { dealId, dealCode, type },
} = useMaterialStore()
// 初始化页面所需数据

const state = reactive({
  dialog: {
    visible: false,
    type: 1,
  },
  onClerkList: [], // 文员已选 (初始值 未来版本可能不可改变)
  onWorkerList: [], // 施工已选 (初始值不可改变)
  onSupervisor: '', // 监理
  onBudgeter: '', // 预算员
  buttonType: '',
  dic: {
    onWorkerList: [], // 施工已选
    onClerkList: [], // 文员已选

    outerClerkList: [], // 文员未选
    outerWorkerList: [], // 施工未选
    outerSupervisorList: [], // 监理未选
    outerBudgeterList: [], // 预算员未选
  },
  showDialog: false,
  typeEnum: [
    { code: 1, name: '主材文员' },
    { code: 2, name: '轻辅文员' },
    { code: 3, name: '人工文员' },
  ],
})
const { dialog, onClerkList, onWorkerList, onSupervisor, onBudgeter, buttonType, dic, showDialog, typeEnum } =
  toRefs(state)
// 获取字典
/**
 * @desc 获取字典
 */
function getDic() {
  // 查询工程总监、文员、限时闪卖总监下拉list
  projectBudgetingGetUserJobRoles().then((res) => {
    console.log(res)
    if (res.code === 200) {
      state.dic = { ...state.dic, ...res.data }
    }
  })
}

async function getList() {
  const res: any = await projectPeopleGetDetails({
    dealCode,
    dealId,
  })
  if (res.code === 200) {
    state.buttonType = res.data.buttonType

    state.dic.onClerkList = res.data.onClerkList || []
    state.dic.onWorkerList = res.data.onWorkerList || []
    state.onSupervisor = (res.data.onSupervisor || {}).userId
    state.onBudgeter = (res.data.onBudgeter || {}).userId
    state.onClerkList = deepClone(res.data.onClerkList || []) as any

    state.onClerkList = deepClone(res.data.onClerkList || []) as any
    state.onWorkerList = deepClone(res.data.onWorkerList || []) as any

    state.dic.outerClerkList = res.data.outerClerkList || []
    state.dic.outerWorkerList = res.data.outerWorkerList || []
    state.dic.outerSupervisorList = res.data.outerSupervisorList || [] // 监理未选
    state.dic.outerBudgeterList = res.data.outerBudgeterList || [] // 预算员未选

    if (res.data.onSupervisor) {
      state.dic.outerSupervisorList.push(res.data.onSupervisor)
    }
    if (res.data.onBudgeter) {
      state.dic.outerBudgeterList.push(res.data.onBudgeter)
    }
  }
}

// 提交
function onCommit() {
  if (!state.onSupervisor || !state.onBudgeter) {
    return errorMessage('必须选择监理和预算员')
  }
  ElMessageBox.confirm('确定要提交吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    const data = {
      onClerkList: state.dic.onClerkList,
      onWorkerList: state.dic.onWorkerList,
      onSupervisor: state.dic.outerSupervisorList.find((e) => e.userId === state.onSupervisor),
      onBudgeter: state.dic.outerBudgeterList.find((e) => e.userId === state.onBudgeter),
      buttonType: 2,
      editType: true,
    }
    const query = {
      dealCode,
      dealId,
    }
    projectPeopleAddOrEdit(data, query).then((res) => {
      if (res.code === 200) {
        successMessage('提交成功')
        getList()
      }
    })
  })
}
// 添加
function onAdd({ perList, type, perType }) {
  const outerList = [state.dic.outerWorkerList, state.dic.outerClerkList][perType - 1] || []
  const onList = [state.dic.onWorkerList, state.dic.onClerkList][perType - 1] || []

  perList.forEach((userId) => {
    const index = outerList.findIndex((e) => {
      return e.userId === userId
    })
    if (index !== -1) {
      const data = outerList.splice(index, 1)[0]
      perType === 2 && (data.clerkType = type)
      onList.push(data)
    }
  })
}
// 删除
function onDelete({ userId, type }) {
  const outerList = [state.dic.outerWorkerList, state.dic.outerClerkList][type - 1] || []
  const onList = [state.dic.onWorkerList, state.dic.onClerkList][type - 1] || []

  const index = onList.findIndex((e) => e.userId === userId)
  if (index !== -1) {
    outerList.push(onList.splice(index, 1)[0])
  }
}
function dialogChange({ type, visible }) {
  state.dialog.type = type
  state.dialog.visible = visible
}
getDic()
getList()
</script>

<style lang="scss" scoped>
.header {
  margin-top: 20px;
}
.main {
  color: #1f2329;
  font-size: 14px;

  .item {
    margin: 20px;
    display: flex;
    grid-gap: 20px;
    .title {
      flex-shrink: 0;
      padding: 10px 0;
    }
    .list {
      width: 100%;
      max-height: 200px;
      overflow: auto;
      display: flex;
      justify-content: flex-start;
      flex-wrap: wrap;
      padding: 0;
      margin: 0;
      border-radius: 2px;
      border: 1px solid #dadee9;
      grid-column-gap: 20px;
      li {
        display: flex;
        grid-gap: 10px;
        padding: 10px;
        align-items: center;
        list-style: none;
        .close-bar {
          position: relative;
          width: 13px;
          height: 13px;
          background-color: #989ea6;
          border-radius: 50%;
          cursor: pointer;
          &::before {
            position: absolute;
            width: 80%;
            top: 50%;
            left: 50%;

            content: '';
            height: 1px;
            background-color: #fff;
            display: block;
            visibility: visible;
            transform: translate(-50%, -50%) rotate(45deg);
          }
          &::after {
            position: absolute;
            width: 80%;
            top: 50%;
            left: 50%;

            content: '';
            height: 1px;
            background-color: #fff;
            display: block;
            visibility: visible;
            transform: translate(-50%, -50%) rotate(-45deg);
          }
        }
      }
    }
    .add-btn {
      flex-shrink: 0;
      width: 32px;
      height: 32px;
      border-radius: 2px;
      border: 1px solid #dadee9;
      position: relative;
      cursor: pointer;
      .add-btn-wrap {
        position: relative;
        width: 100%;
        height: 100%;
        .before,
        .after {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: #dadee9;
          &.before {
            width: 16px;
            height: 2px;
          }
          &.after {
            width: 2px;
            height: 16px;
          }
        }
      }
      .dialog {
        position: absolute;
        right: 50px;
        top: 40px;
      }
    }
  }
}
</style>
