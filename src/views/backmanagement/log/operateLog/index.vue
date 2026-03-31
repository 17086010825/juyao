<!--
 * @Author: bowen
 * @Date: 2023-03-03 15:02:08
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-25 14:03:47
 * @Description: 操作日志
-->
<script setup lang="ts">
import TableVue from './components/Table.vue'
import { useListStore } from './store/useListStore'
import * as api from '@/api/backmanagement'
import useDate from '@/hook/useDate'
import { useRouter } from 'vue-router'

const { shortcuts } = useDate()
const router = useRouter()

const listStore = useListStore()
const secondModules = ref([])
const moduleType = ref([])

/**
 * @description:搜索
 * @return {*}
 */
const onSearch = () => {
  listStore.getList()
}
/**
 * @description: 重置
 * @return {*}
 */
const onReset = () => {
  listStore.listParamsReset()
  listStore.getList()
}

const handleCurrentChange = (current) => {
  listStore.listParams.current = current
  listStore.getList()
}

const handleSearchType = async (code) => {
  const res: any = await api.adminOperateModuleType({ code })
  moduleType.value = res.data
}

/** 加日志菜单时需要配置对应的name */
const module = [
  {
    code: 1,
    label: '管理后台',
  },
  {
    code: 2,
    name: 'personnel',
    label: '人事档案',
  },
  {
    code: 3,
    name: 'customer',
    label: '客源',
  },
  {
    code: 4,
    label: '进销存',
  },
  {
    code: 5,
    name: 'house',
    label: '房源',
  },
  {
    code: 6,
    label: '端口',
  },
  {
    code: 7,
    label: '财务',
  },
  {
    code: 8,
    label: '门店租赁',
  },
  {
    code: 9,
    name: 'trade',
    label: '交易中心',
  },
  {
    code: 10,
    label: '交易配置',
  },
  {
    code: 11,
    label: '商学院',
  },
  {
    code: 12,
    label: '海报管理',
  },
  {
    code: 13,
    label: '商户管理',
  },
  {
    code: 14,
    label: '楼盘管理',
  },
  {
    code: 15,
    label: '客户申请',
  },
  {
    code: 16,
    label: '商学院-总服务',
  },
  {
    code: 17,
    label: '建议与反馈',
  },
  {
    code: 18,
    label: '人事管理',
  },
]

onMounted(async () => {
  console.log(router.currentRoute.value.path.split('operateLog/'))
  const moduleName = router.currentRoute.value.path.split('operateLog/')[1]
  const moduleCode = module.find((v) => v.name === moduleName).code
  listStore.listParams.logModuleA = moduleCode
  listStore.getList()
  const res: any = await api.adminOperateFirstModule({ code: moduleCode })
  secondModules.value = res.data
})
</script>

<template>
  <div>
    <TableBox
      :loading="listStore.listLoadingStatus"
      :total="listStore.listTotal"
      :show-setting="false"
      @current-change="handleCurrentChange"
    >
      <template #header>
        <QueryBox
          :has-more="false"
          :has-add="false"
          @search="onSearch"
          @reset="onReset"
        >
          <template #show>
            <QueryItem label="二级模块">
              <el-select
                v-model="listStore.listParams.logModuleB"
                @change="handleSearchType"
              >
                <el-option
                  v-for="item in secondModules"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>

            <QueryItem label="类型">
              <el-select
                v-model="listStore.listParams.operationType"
                placeholder="请先选择二级模块"
              >
                <el-option
                  v-for="item in moduleType"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <!-- 海波说去掉三级 @date:2023/4/24 -->
            <!-- <QueryItem label="三级模块">
              <el-select v-model="listStore.listParams.logModuleC">
                <el-option
                  v-for="item in enumMap['LogModuleCEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem> -->
            <QueryItem label="操作内容">
              <el-input
                v-model="listStore.listParams.content"
                placeholder="模糊搜索"
              />
            </QueryItem>
            <QueryItem label="操作人">
              <PeopleSearch
                ref="peopleSearchRef"
                v-model="listStore.listParams.operationUserIds"
                multiple
                @update:modelValue="
                  (v) => {
                    listStore.listParams.operationUserId = v[v.length - 1]
                  }
                "
              />
            </QueryItem>
            <QueryItem label="操作部门">
              <DeptSearch
                ref="deptSearchRef"
                v-model="listStore.listParams.operationDeptIds"
                multiple
                @update:modelValue="
                  (v) => {
                    listStore.listParams.operationDeptId = v[v.length - 1]
                  }
                "
              />
            </QueryItem>
            <QueryItem label="操作时间">
              <el-date-picker
                v-model="listStore.listParams.operationTime"
                type="daterange"
                unlink-panels
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                :shortcuts="shortcuts"
                size="default"
                format="YYYY/MM/DD"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>

      <template #default="{ maxHeight }">
        <TableVue :data="listStore.list" :max-height="maxHeight" />
      </template>
    </TableBox>
  </div>
</template>

<style scoped></style>
