<!--
 * @Description: 下拉多选检索
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-12-03 15:50:38
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-09-07 15:37:45
-->
<template>
  <div class="multiple-select">
    <el-select v-model="selectModel" :style="{ width: selectWidth + 'px', minWidth: '100px' }">
      <el-option
        v-for="(item, index) in Object.keys(options)"
        :key="index"
        class="el-option"
        :value="item"
        :label="options[item]"
      />
    </el-select>
    <el-input v-model="inputModel" :style="{ width: inputWidth + 'px' }" :placeholder="placeholder" />
  </div>
</template>

<script>
export default {
  props: {
    // v-model => => eg. search = { name: '' }
    value: {
      type: Object,
      required: true,
    },
    // eg. 'search'
    searchName: {
      type: String,
      default: 'search',
    },
    // enums => { name: '名称', sex: '性别' }
    enums: {
      type: Object,
      required: true,
    },
    selectWidth: {
      type: [String, Number],
      default: 100,
    },
    inputWidth: {
      type: [String, Number],
      default: 150,
    },
    placeholder: {
      type: String,
      default: '请输入检索内容',
    },
  },
  data() {
    return {
      selectModel: '',
      inputModel: '',
      options: this.enums,
    }
  },
  watch: {
    value: {
      handler(val) {
        let isNull = true
        Object.keys(this.options).forEach((v) => {
          if (Array.isArray(val[v]) && val[v] > 0) {
            isNull = false
          } else if (val[v] || val[v] === 0) {
            isNull = false
          }
        })

        // 根据search中的值重置默认检索
        if (isNull) {
          this.selectModel = ''
          this.inputModel = ''
        }

        this[this.searchName] = val
      },
      deep: true,
      immediate: true,
    },
    selectModel: {
      handler(val) {
        if (val) {
          const queryObj = this[`${this.searchName}`]
          Object.keys(this.options).forEach((key) => {
            if (key === val) {
              queryObj[`${key}`] = this.inputModel
            } else {
              queryObj[key] = ''
            }
          })
        }
      },
    },
    inputModel: {
      handler(val) {
        this[`${this.searchName}`][`${this.selectModel}`] = val || ''
      },
    },
  },
  methods: {
    needClear() {
      const unEmpty = Object.keys(this.options).some(
        (v) => this[`${this.searchName}`][`${v}`] || this[`${this.searchName}`][`${v}`] === 0
      )
      console.log('unEmpty:', unEmpty)
      const exitedForm = this.selectModel && (this.inputModel || this.inputModel === 0)
      console.log('exitedForm:', exitedForm)

      return exitedForm && !unEmpty
    },
  },
}
</script>

<style lang="scss" scoped>
.multiple-select {
  display: flex;
}
:deep(.el-select .el-input__inner) {
  border-right: none;
}
</style>
