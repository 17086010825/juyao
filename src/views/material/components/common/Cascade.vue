<template>
  <div>
    <header class="box">
      <!-- title -->
      <span style="color: #1f2329">类别选择:</span>
      <el-select v-model="areaValue" style="width: 90px" @change="areaChange">
        <el-option v-for="item in areaPullDownList" :key="item.code" :value="item.code" :label="item.name" />
      </el-select>
      <div class="dialogWrap">
        <!--       选择部分 -->
        <div class="selectBtn" @click="showDialog = !showDialog">
          <span v-if="!value" class="placeholder">请选择(可多选)</span>
          <div class="selectWrap">
            <div v-for="(item, i) in value.slice(0, 3)" :key="i" class="selectItem">
              {{ item.value }}
            </div>
            <div v-if="value && value.length > 3" class="selectItem">...</div>
          </div>
          <div
            :style="{
              transform: !showDialog ? 'translateY(-2px) rotate(45deg)' : 'translateY(2px) rotate(-135deg)',
            }"
          >
            <div class="icon" />
          </div>
        </div>
        <!--        弹出框-->
        <div v-if="showDialog" class="selectPanel">
          <div class="search">
            <el-input v-model="searchValue" placeholder="请输入" prefix-icon="el-icon-search" />
          </div>
          <div class="content">
            <div class="type">
              <ul>
                <li
                  v-for="item in firstPullDownList"
                  :key="item.id"
                  :class="secondPullDownList === item.subordinateList ? 'active' : ''"
                  @click="chooseType(item)"
                >
                  {{ item.name }}
                </li>
              </ul>
            </div>
            <div class="detail">
              <div class="ul">
                <el-checkbox v-model="checkAll" class="li" :indeterminate="isIndeterminate" @change="detailAllChange"
                  >不限
                </el-checkbox>
                <el-checkbox-group v-model="checkList" @change="detailChange">
                  <el-checkbox
                    v-for="item in secondPullDownList.filter((ele) => ele.name.includes(searchValue))"
                    :key="item.id"
                    class="li"
                    :label="item"
                    @change="(value) => itemChange(value, item)"
                  >
                    {{ item.name }}
                  </el-checkbox>
                </el-checkbox-group>
              </div>
            </div>
          </div>
          <div class="footer">
            <el-button size="small" type="warning" @click="reset">重置</el-button>
            <el-button size="small" @click="close">取消</el-button>
            <el-button size="small" type="primary" @click="commit">确定</el-button>
          </div>
        </div>
      </div>
      <!--      查询-->
      <el-button :disabled="showDialog" type="primary" @click="searchHandle">查询</el-button>
    </header>
  </div>
</template>

<script setup lang="ts">
import { getCurrentInstance } from 'vue'
const instance = getCurrentInstance()
const bus = instance.appContext.config.globalProperties.$bus
onMounted(() => {
  bus.on('resetAreaValue', () => {
    if (enums.areaPullDownList.length) {
      state.areaValue = enums.areaPullDownList[0].code
    }
  })
})
const emits = defineEmits(['search', 'areaChange', 'reset'])
const enums: any = inject('enums')
const props = defineProps({
  areaList: {
    type: Object,
    default() {
      return {}
    },
  },
})
const state = reactive({
  areaValue: ((enums.areaPullDownList || [{}])[0] || {}).code,
  searchValue: '', // 搜索框value
  value: [], // Array 选择结果 其实就是checkList
  showDialog: false, // 弹出框
  checkList: [], // 所选结果
  secondPullDownList: [], // 二级列表所有数据（第一次查询到的）
  checkAll: false, // 是否全选
  isIndeterminate: false, // 全选按钮不确定状态的样式控制（全选和全部选排除）
})
const { areaValue, searchValue, value, showDialog, checkList, secondPullDownList, checkAll, isIndeterminate } =
  toRefs(state)
// 一级左侧列表
const firstPullDownList = computed(() => enums.secondPullDownList)
// 功能列表
const areaPullDownList = computed(() => enums.areaPullDownList)
watch(toRef(state, 'areaValue'), (newCode, oldCode) => {
  emits('areaChange', {
    value: newCode,
    oldValue: oldCode,
    list: enums.areaPullDownList,
  })
})

/**
 * @desc 触发查询 将所选结果返回给父级
 */
const searchHandle = () => {
  const data = []
  enums.secondPullDownList.forEach((item) => {
    ;(item.subordinateList || []).forEach((ele) => {
      if (ele.pitchOn === 1) {
        data.push(ele.id)
      }
    })
  })

  emits('search', data)
}
/**
 * @desc 二级下拉 选中左侧列表
 * @param item {Object} 该条数据
 */
const chooseType = (item) => {
  if (!item.subordinateList) {
    item.subordinateList = []
  }
  state.secondPullDownList = item.subordinateList
}
const close = () => {
  state.showDialog = false
}
/**
 * @desc 取消选择
 */
const reset = () => {
  state.showDialog = false
  state.checkList = []
  state.secondPullDownList = []
  state.isIndeterminate = false
  state.checkAll = false
  enums.secondPullDownList.forEach((ele) => {
    if (ele && ele.subordinateList) {
      ele.subordinateList.forEach((item) => {
        item.pitchOn = 0
      })
    }
  })
}
/**
 * @desc 提交选择
 */
const commit = () => {
  state.showDialog = false
}
/**
 * @desc 二级下拉 全选change
 * @param val {Boolean} 是否全选
 */
const detailAllChange = (val) => {
  state.secondPullDownList.forEach((ele) => {
    ele.pitchOn = val ? 1 : 0
  })
  state.checkList = val ? state.secondPullDownList : []
}
/**
 * @desc  二级下拉 按钮组值change
 * @param val {Array} 选中列表
 */
const detailChange = (val) => {
  state.checkList = val
  if (state.checkList.length === state.secondPullDownList.length) {
    state.checkAll = true
  } else {
    state.checkAll = false
  }
}
/**
 * @desc 二级下拉 勾选/反勾选
 * @param value {any}
 * @param item {Object} 对应数据
 */
const itemChange = (value, item) => {
  item.pitchOn = item.pitchOn == 1 ? 0 : 1
}
/**
 * @desc 功能区域切换
 * @param code {String} 功能区域 编码字段
 */
const areaChange = (code) => ({})

if (enums.areaPullDownList.length > 0) {
  state.areaValue = enums.areaPullDownList[0].code
}
</script>

<style lang="scss" scoped>
.box {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  grid-gap: 10px;
  padding-bottom: 20px;

  .dialogWrap {
    position: relative;

    .selectBtn {
      cursor: pointer;
      min-width: 300px;
      height: 32px;
      display: flex;
      justify-content: space-between;
      padding: 0 15px;
      align-items: center;
      border: 1px solid #dadee9;

      .placeholder {
        font-size: 14px;
        color: #c3ccd9;
      }

      .selectWrap {
        display: flex;
        height: 100%;
        padding: 5px 0;

        .selectItem {
          background-color: rgb(244, 244, 245);
          margin: 0 6px;
          padding: 5px 7px;
          border-radius: 10px;
          color: #aaa;
          border-radius: 2px;
          height: 100%;
          display: flex;
          align-items: center;
        }
      }

      .icon {
        width: 8px;
        height: 8px;
        background-image: linear-gradient(-45deg, #1f2329 50%, #fff 50%);
      }
    }

    .selectPanel {
      position: absolute;
      top: 40px;
      left: 0;
      display: flex;
      flex-direction: column;
      //width: 358px;
      height: 331px;
      background: #ffffff;
      box-shadow: 0px 4px 8px 0px rgba(148, 162, 192, 0.3);
      border-radius: 0px 0px 2px 2px;
      border: 1px solid #dfe1e6;
      z-index: 8888;

      .search {
        padding: 10px 20px;
      }

      .content {
        display: grid;
        grid-template-columns: auto auto auto;

        flex-grow: 1;
        border-top: 1px solid #dfe1e6;
        border-bottom: 1px solid #dfe1e6;

        ul,
        .ul {
          margin: 0;
          padding: 0;
          height: 220px;
          overflow: auto;
          li,
          .li {
            display: flex;
            align-items: center;
            padding: 0 20px;
            height: 36px;
            list-style: none;
            font-size: 14px;
            font-family: PingFangSC-Regular, PingFang SC;
            font-weight: 400;
            color: #646a73;
            cursor: pointer;

            &.active {
              background-color: #e1eaff;
            }
          }
        }

        .type {
          min-width: 180px;
        }

        .detail {
          min-width: 180px;
          border-left: 1px solid #dfe1e6;

          ul {
            li {
              display: flex;
              justify-content: space-between;

              .checkbox {
                //width: 14px;
                //height: 14px;
                //border:1px solid #B3B8BF;
              }
            }
          }
        }
      }

      .footer {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        padding: 10px 20px;
      }
    }
  }
}
</style>

<style lang="scss" scoped>
:deep(.el-checkbox__input.is-checked + .el-checkbox__label) {
  color: #646a73 !important;
}
</style>
