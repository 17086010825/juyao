<!--人员清单 选择人员弹窗-->
<template>
  <div class="wrap">
    <main class="main">
      <el-cascader-panel v-if="hasType" :props="props2" class="type-list" :options="typeList" @change="chooseType" />
      <el-cascader-panel class="per-list" :props="props1" :options="list" @change="choosePer" />
    </main>

    <footer class="footer">
      <el-button size="" @click="$emit('close')">关闭</el-button>
      <el-button size="" type="primary" @click="onCommit">添加</el-button>
    </footer>
  </div>
</template>

<script lang="ts" setup>
import { errorMessage } from '@/utils/message'
const emits = defineEmits(['commit'])
const props = defineProps({
  hasType: {
    type: Boolean,
    default: false,
  },
  list: {
    type: Array,
    required: true,
  },
  perType: {
    // 人员类型
    type: [Number, String],
    required: true,
  },
})
const state = reactive({
  per: '',
  typeList: [
    { userId: 1, userName: '主材文员' },
    { userId: 2, userName: '轻辅文员' },
    { userId: 3, userName: '人工文员' },
  ],
  perList: [],
  typeCode: '',
  props: {
    label: 'userName',
    value: 'userId',
    multiple: true,
  } as any,
  props2: {
    label: 'userName',
    value: 'userId',
  } as any,
})
const { per, typeList, typeCode, props: props1, props2 } = toRefs(state)
// 选择人员
const choosePer = (data) => {
  state.perList = data.map((e) => e[0])
}
// 选择人员类型
const chooseType = (data) => {
  state.typeCode = data[0]
}
const onCommit = () => {
  const data = {
    perList: state.perList,
    perType: props.perType,
  }
  if (props.hasType) {
    if (!state.typeCode) {
      return errorMessage('请选择文员类型')
    }
    data.type = state.typeCode
  }
  console.log(data)
  emits('commit', data)
}
</script>

<style scoped lang="scss">
.wrap {
  background: #ffffff;
  box-shadow: 0px 4px 8px 0px rgba(148, 162, 192, 0.3);
  border-radius: 0px 0px 2px 2px;
  border: 1px solid #dfe1e6;
  .header {
    padding: 10px 20px;
  }
  .main {
    display: flex;
    border-top: 1px solid #dfe1e6;
    border-bottom: 1px solid #dfe1e6;
    font-size: 14px;
    font-family: PingFangSC-Regular, PingFang SC;
    color: #646a73;
    .per-list {
      width: 100%;
      border-right: 1px solid #dfe1e6;
      max-height: 200px;
      min-height: 100px;
      overflow: auto;
    }
    .type-list {
    }
    .item {
      cursor: pointer;
      padding: 0 16px;
      height: 36px;
      line-height: 36px;
      &.active {
        background-color: #e1eaff;
        color: #1f2329;
      }
    }
  }
  .footer {
    padding: 10px 20px;
    text-align: right;
  }
}
</style>
