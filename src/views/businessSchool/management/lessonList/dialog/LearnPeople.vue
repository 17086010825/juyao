<script setup lang="ts">
import { getTreeNodePath } from '@/utils/utils'
import { courseManagementSetZFB } from '@/api/businessSchool'
import { classAddStore } from '@/views/businessSchool/management/lessonList/store/classAdd'
import { manageStore } from '@/views/businessSchool/management/lessonList/store/index'
const { manageState } = manageStore()
const { classAddState, getClassList } = classAddStore()
const emit = defineEmits(['onCancel'])
const state = reactive({
  visible: true,
  form: {
    learnType: 0,
    crowdVOList: [], //提交人群
  },
  selectPeopleList: [], //选择人群
  peopleTree: [], //人群所有树
})
const rules = {
  learnType: [{ required: true, message: '请选择学习人群', trigger: 'change' }],
}
async function onCreated() {
  await getClassList()
  state.form.crowdVOList = classAddState.form.crowdVOList
  state.form.learnType = classAddState.form.learnType
}
onCreated()

// 递归获取部门或人员名字(公共)
const getTreeName = (list, id) => {
  for (let i = 0; i < list.length; i++) {
    const a = list[i]
    if (a.id === id) {
      const obj = {
        type: a.children?.length ? 2 : 3,
        targetId: id,
        targetName: a.deptName,
        version: manageState.learnPeopleInfo.version,
      }
      return obj
    } else {
      if (a.children && a.children.length > 0) {
        const res = getTreeName(a.children, id)
        if (res) {
          return res
        }
      }
    }
  }
}

// 获取人员及部门所有树
const getTree = (tree) => {
  state.peopleTree = tree
  state.selectPeopleList = []
  state.form.crowdVOList.forEach((i) => {
    const path = getTreeNodePath(tree, i.targetId, 'id')
    state.selectPeopleList.push(path)
  })
}
const onSubmit = () => {
  console.log(
    'manageState.learnPeopleInfo.version',
    manageState.learnPeopleInfo,
  )
  courseManagementSetZFB({
    ...state.form,
    version: manageState.learnPeopleInfo.version,
    id: manageState.learnPeopleInfo.id,
  }).then((res) => {
    console.log(
      '🚀 ~ file: LearnPeople.vue:62 ~ courseManagementSetZFB ~ res:',
      res,
    )
  })
}
const onCancel = () => {
  emit('onCancel')
}

// 清除部门
const eliminateDepartment = () => {
  state.selectPeopleList = [] // 清空选择列表
  state.form.crowdVOList = []
}
// 展示部门，并获取提交数组
watch(
  () => state.selectPeopleList,
  (nVal) => {
    state.form.crowdVOList = []
    nVal.forEach((i) => {
      const deptObj = getTreeName(state.peopleTree, i[i.length - 1])
      state.form.crowdVOList.push(deptObj)
    })
  },
)
</script>

<template>
  <el-dialog
    v-model="state.visible"
    title="自定义学习人群"
    width="600px"
    :before-close="onCancel"
  >
    <el-form
      ref="formRef"
      :model="state.form"
      label-width="120px"
      :rules="rules"
    >
      <el-form-item label="学习人群" prop="learnType">
        <el-radio-group v-model="state.form.learnType">
          <el-radio :label="0">所有人</el-radio>
          <el-radio :label="1">部分人</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item
        v-if="state.form.learnType === 1"
        label=""
        prop="students"
        class="cascader-form"
      >
        <PeopleSearch
          v-model="state.selectPeopleList"
          multiple
          @ready="getTree"
          checkStrictly
        />
        <div v-if="state.form.crowdVOList.length > 0" class="select-people">
          <div class="select-title">
            <span>已选择</span>
            <el-link class="empty-link" @click="eliminateDepartment"
              >清空</el-link
            >
          </div>
          <div class="select-content">
            <div
              v-for="(item, index) in state.form.crowdVOList"
              :key="index"
              class="people"
            >
              {{ item.targetName }}
            </div>
          </div>
        </div>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="onCancel">取消</el-button>
      <el-button type="primary" @click="onSubmit(form)">提交</el-button>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
:deep(.people-cascader .el-cascader__tags .el-tag--light) {
  top: 0;
}
.select-people {
  background: rgb(237, 237, 237);
  padding: 10px 20px;
  margin-top: 10px;

  .select-title {
    display: flex;
    justify-content: space-between;
    color: rgb(16, 16, 16);
  }

  .empty-link {
    color: rgba(255, 50, 50, 1);

    &:hover {
      color: rgba(255, 50, 50, 1);

      &::after {
        display: none;
      }
    }
  }

  .select-content {
    display: flex;
    flex-wrap: wrap;

    .people {
      min-width: 20%;
      margin-top: 10px;
      text-align: center;
      border: 1px solid rgb(187, 187, 187);
      background: #fff;
      line-height: 24px;
      padding: 0 8px;
      border-radius: 3px;
      margin-right: 20px;
    }
  }
}
</style>
