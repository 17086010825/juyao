<!--
 * @Description: 列表配置项-配置
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-27 14:32:12
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-09 11:07:59
-->
<script setup lang="ts">
import draggable from "vuedraggable/src/vuedraggable"
import { useColumnsStore } from '@/views/backmanagement/columns/store/columnsStore'
import { isLoading as loading } from '@/utils/http'

const {
  columnsState,
  initEnums,
  setMaxHeight,
  handleUpdate,
  handleCancelUpdate,
  getList,
} = useColumnsStore()
const mode = ref(true)

initEnums()
getList()


const isDragEnable = computed(() => {
  return columnsState.isEditing && mode.value
})
</script>

<template>
  <div v-loading="loading" class="columns-container">
    <TableBox :pagination="false" :show-setting="false" show-toolbar @ready="setMaxHeight">
      <template #toolbarLeft>
        <div class="flex-row">
          <label class="flex-row-label">配置项：</label>
          <el-select v-model="columnsState.fieldType" placeholder="请选择" filterable class="jy-el-select" @change="getList">
            <el-option v-for="item in columnsState.fieldTypeList" :key="item.code" :label="item.label"
              :value="item.code" />
          </el-select>
        </div>
      </template>
      <template #toolbarRight>
        <el-switch v-model="mode" class="ml-2" inline-prompt active-text="简要模式" inactive-text="完整模式"
          style="margin-right: 10px" />
        <template v-if="columnsState.isEditing">
          <el-button class="button" type="default" @click="handleCancelUpdate">取消</el-button>
          <el-button class="button" type="danger" @click="handleUpdate">保存</el-button>
        </template>
        <template v-else>
          <el-button class="button" type="danger" @click="columnsState.isEditing = !columnsState.isEditing">编辑</el-button>
        </template>
      </template>
      <div class="drag-container" :class="columnsState.isEditing ? '' : 'space-disabled'">
        <draggable v-model="columnsState.list" :disabled="!isDragEnable" class="grid-container" item-key="id"
          animation="300" chosenClass="chosen" forceFallback="true">
          <template #item="{ element, index }">
            <div :class="isDragEnable ? 'drag-item' : ''">
              <el-card class="box-card">
                <template #header>
                  <div class="card-header">
                    <span class="card-header-title" :style="{
                      color: element.flagStatus === 1 ? '#303133' : '#9e9e9e',
                    }">
                      <span class="column-index">{{ index + 1 }}</span>
                      <span>{{ element.fieldName }} {{ element.fieldLabel ? `【${element.fieldLabel}】` : '' }}</span>
                    </span>
                    <!-- <el-button class="button" type="danger" text @click="handleDelete(element.id)">删除</el-button> -->
                  </div>
                </template>
                <div v-if="!mode" class="columns-wrap-body">
                  <div class="wrap-body-child">
                    <label class="child-label bold">字段名称：</label>
                    <el-input v-model="element.fieldLabel" placeholder="字段中文名称" />
                  </div>
                  <div class="wrap-body-child">
                    <label class="child-label">列宽：</label>
                    <el-input-number v-model="element.fieldWidth" :step="10" class="input-number" />
                  </div>
                  <div class="wrap-body-child">
                    <label class="child-label">是否启用：</label>
                    <el-radio-group v-model="element.flagStatus" class="radio-group">
                      <el-radio :label="1" size="large">启用</el-radio>
                      <el-radio :label="0" size="large">禁用</el-radio>
                    </el-radio-group>
                  </div>
                  <div class="wrap-body-child">
                    <label class="child-label">列配置项：</label>
                    <el-radio-group v-model="element.flagShow" class="radio-group">
                      <el-radio :label="1" size="large">展示</el-radio>
                      <el-radio :label="0" size="large">不展示</el-radio>
                    </el-radio-group>
                  </div>
                  <div class="wrap-body-child">
                    <label class="child-label">列是否可配：</label>
                    <el-radio-group v-model="element.flagRequired" class="radio-group">
                      <el-radio :label="1" size="large">固定列</el-radio>
                      <el-radio :label="0" size="large">可配置</el-radio>
                    </el-radio-group>
                  </div>
                  <div class="wrap-body-child">
                    <label class="child-label">是否参与排序：</label>
                    <el-radio-group v-model="element.flagSort" class="radio-group">
                      <el-radio :label="1" size="large">是</el-radio>
                      <el-radio :label="0" size="large">否</el-radio>
                    </el-radio-group>
                  </div>
                  <div class="wrap-body-child">
                    <label class="child-label">字数超出隐藏：</label>
                    <el-radio-group v-model="element.flagHide" class="radio-group">
                      <el-radio :label="1" size="large">隐藏</el-radio>
                      <el-radio :label="0" size="large">不隐藏</el-radio>
                    </el-radio-group>
                  </div>
                  <div class="wrap-body-child">
                    <label class="child-label">列固定：</label>
                    <el-radio-group v-model="element.fixed" class="radio-group">
                      <el-radio label="none" size="large">无需固定</el-radio>
                      <el-radio label="left" size="large">左固定</el-radio>
                      <el-radio label="right" size="large">右固定</el-radio>
                    </el-radio-group>
                  </div>
                  <div class="wrap-body-child">
                    <label class="child-label">内容位置：</label>
                    <el-radio-group v-model="element.position" class="radio-group">
                      <el-radio label="left" size="large">居左</el-radio>
                      <el-radio label="center" size="large">居中</el-radio>
                      <el-radio label="right" size="large">居右</el-radio>
                    </el-radio-group>
                  </div>
                </div>
              </el-card>
            </div>
          </template>
        </draggable>
      </div>
    </TableBox>
  </div>
</template>

<style lang="scss" scoped>
.columns-container {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .card-header-title {
      font-weight: bold;

      .column-index {
        width: 24px;
        display: inline-block;
        background: #f44336;
        height: 24px;
        text-align: center;
        border-radius: 12px;
        line-height: 24px;
        color: #fff;
        margin-right: 10px;
      }
    }
  }

  .flex-row {
    display: flex;
    justify-content: flex-start;
    align-items: center;

    .flex-row-label {
      min-width: 70px;
      font-weight: normal;
    }
  }
}

.space-disabled {
  pointer-events: none;
  cursor: not-allowed;
}

.wrap-body-child {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 10px;

  .child-label {
    min-width: 80px;
    font-size: 14px;
    font-weight: normal;
  }

  .bold {
    font-weight: bold;
  }

  .input-number {
    width: 180px;
  }

  .radio-group {
    display: inline-flex;
    align-items: center;
    flex-wrap: nowrap;
    // width: 180px;

    label {
      margin-right: 16px;
    }
  }
}

:deep(.el-card__header) {
  padding: 12px;
}

.grid-container {
  display: grid;
  gap: 10px;
  grid-template-columns: 25% 25% 25% 25%;
}


.drag-item {
  cursor: move;
}
</style>
