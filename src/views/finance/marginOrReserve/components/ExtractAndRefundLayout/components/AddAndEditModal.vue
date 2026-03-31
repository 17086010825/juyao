<!--
 * @Author: bowen
 * @Date: 2022-09-21 10:24:17
 * @LastEditors: bowen
 * @LastEditTime: 2022-10-10 11:26:10
 * @Description: 新增/编辑modal
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import moment from 'moment'
import {
  beginBondUserList,
  getBeginBondShareDetail,
  getPaymentBondShareDetail,
  listAllBondUser,
  saveBegin,
  updateBegin,
} from '@/api/bond'
import {
  bondTypeEnum,
  extractSave,
  listByDealCode,
  listHappenBondByUserName,
  newQueryById,
} from '@/api/relation'
import useBank from '@/hook/useBank'

const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  title: {
    type: String,
    required: true,
    default() {
      return ''
    },
  },
  type: {
    type: String,
    required: true,
    default() {
      return 'add'
    },
  },
  page: {
    type: String,
    required: true,
  },
  data: {
    type: Object,
    required: true,
    default() {
      return {}
    },
  },
})

const emits = defineEmits(['close', 'after-modal-submit'])

const submitloading = ref(false)

const modalFormRef = ref(null)
const form = reactive({
  id: null,
  contractNo: null,
  happenDeptId: null,
  happenDate: moment(moment().startOf('day').valueOf()).format('YYYY-MM-DD'),
  relationId: '', // 关联id
  relationCode: '', // 关联code
  relationType: '', // 关联类型
  happenReturnType: props.page === 'extract' ? 0 : 1, // 0：提取单；1：退还单
  flagRestitution: 0, // 返还状态 1已返 0未返
  bondType: null, // 1-从保证金扣，2-从储备金扣
  happenBond: '', // 发生金额
  happenUserId: '', // 发生人id
  happenUserName: '', // 发生人编号
  happenUserRealName: '', // 发生人名称或昵称
  finalTermBond: '',
  departmentName: '',
  depParentName: '',
})
const validatehappenBond = (rule, value, callback) => {
  if (Number(form.finalTermBond) > 0) {
    if (Number(value) > Number(form.finalTermBond)) {
      const str = form.bondType === 1 ? '保证金余额' : '储备金余额'
      return callback(new Error(`发生金额不能大于${str}`))
    } else {
      callback()
    }
  } else {
    return callback(new Error('请输入金额'))
  }
  callback()
}
const rules = reactive({
  relationCode: [
    { required: true, message: '合同编号不能为空', trigger: 'blur' },
  ],
  happenUserRealName: [
    { required: true, message: '用户姓名不能为空', trigger: 'blur' },
  ],
  happenBond: [{ validator: validatehappenBond, trigger: 'blur' }],
})
const visible = computed(() => props.visible)
const loadingSelect = ref(false)
const contractCode = ref([])
const bondTypeList = ref([])

/**
 * @description: 用户姓名搜索联想
 * @param {*} queryString
 * @param {*} cb
 * @return {*}
 */
const onSyncSearch = (queryString, cb) => {
  if (queryString.length === 0) cb([])
  queryString.length > 0 &&
    listHappenBondByUserName({ username: queryString })
      .then((res) => {
        if (res.code === 200) {
          if (!res.data.length) {
            form.relationCode = ''
            form.happenUserId = ''
            form.happenUserName = ''
            form.happenDeptId = ''
            form.departmentName = ''
            form.depParentName = ''
            form.finalTermBond = ''
            form.bondType = ''
            cb(res.data)
          } else {
            // 调用 callback 返回建议列表的数据
            cb(res.data)
          }
        }
      })
      .catch(() => {
        cb()
      })
}

// 查询合同编号
const remoteMethod = (query) => {
  if (query !== '') {
    loadingSelect.value = true
    listByDealCode(query).then((res) => {
      loadingSelect.value = false
      if (res.code === 200) {
        contractCode.value = res.data
      }
    })
  }
}
// 新增-处理合同编号远程搜索的选中
const handleSelectChange = (val) => {
  const index = contractCode.value.findIndex((item) => item.dealCode === val)
  if (index !== -1) {
    form.relationCode = contractCode.value[index].dealCode
    form.relationId = contractCode.value[index].dealId
  }
}
/**
 * @description: 根据选择的人员设置数据
 * @param {*} row
 * @return {*}
 */
const setFormData = (row) => {
  form.happenUserId = row.userId
  form.happenUserName = row.userName
  form.happenUserRealName = row.userRealName
  form.happenDeptId = row.departmentId
  form.departmentName = row.department
  form.depParentName = row.parentDepartment
  form.finalTermBond =
    row.optionalType === 1
      ? row.mayRelationSecurityBond
      : row.mayRelationReserveBond
  form.bondType = row.optionalType
}

const getBoundTypeList = () => {
  bondTypeEnum().then((res) => {
    if (res.code === 200) {
      bondTypeList.value = res.data || []
    }
  })
}
getBoundTypeList()

const submit = async () => {
  if (!form.happenUserId) {
    ElMessage({ message: '请选择人员', type: 'error' })
    return
  }
  if (!form.relationId) {
    ElMessage({ message: '请选择合同编号', type: 'error' })
    return
  }
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      const res = await extractSave(form)
      if (res.code === 200) {
        if (res.code === 200) {
          ElMessage({ message: '操作成功！', type: 'success' })
          emits('after-modal-submit')
        }
      }
    }
  })
}

watch(
  () => props.type,
  (value) => {
    if (value === 'edit') {
      newQueryById(props.data.id).then((res) => {
        if (res.code === 200) {
          form.id = res.data.id
          form.relationId = res.data.relationId
          form.relationCode = res.data.relationCode
          form.relationType = res.data.relationType
          form.contractNo = res.data.contractNo
          form.happenReturnType = res.data.happenReturnType
          form.happenBond = res.data.happenBond
          form.bondType = res.data.bondType
          form.happenUserId = res.data.happenUserId
          form.happenUserName = res.data.happenUserName
          form.happenUserRealName = res.data.happenUserRealName
          form.finalTermBond =
            res.data.bondType === 1
              ? res.data.mayRelationSecurityBond
              : res.data.mayRelationReserveBond
        }
      })
    }
  },
)
</script>

<template>
  <el-dialog
    v-model="visible"
    :title="title"
    width="700px"
    @close="emits('close')"
  >
    <el-form ref="modalFormRef" :model="form" :rules="rules" label-width="96px">
      <el-form-item label="发生时间" prop="happenDate">
        <el-input v-model="form.happenDate" placeholder="发生时间" disabled />
      </el-form-item>
      <el-form-item label="用户姓名" prop="userRealName">
        <el-autocomplete
          v-model="form.happenUserRealName"
          :fetch-suggestions="onSyncSearch"
          placeholder="昵称或真实姓名"
          :trigger-on-focus="true"
          :debounce="1000"
          @select="setFormData"
        >
          <template #default="{ item }">
            <span> {{ item.displayContent.split('-')[1] }}</span>
          </template>
        </el-autocomplete>
      </el-form-item>

      <el-form-item label="用户编号">
        <el-input
          v-model="form.happenUserName"
          placeholder="用户编号"
          disabled
        />
      </el-form-item>

      <el-form-item label="合同编号">
        <el-select
          v-model="form.relationCode"
          style="width: 100%"
          class="my-autocomplete"
          placeholder="请输入合同编号"
          :remote-method="remoteMethod"
          filterable
          :remote="true"
          :loading="loadingSelect"
          @change="handleSelectChange"
        >
          <!-- '合同编号'+ item.dealCode + '-' + '-' + '合同时间' + item.signTime + '[' + '-' + item.flashUserName + ']' + '-' + '成交价' + item.dealPrice -->
          <el-option
            v-for="item in contractCode"
            :key="item.dealCode"
            :label="`[合同编号-${item.dealCode}]`"
            :value="item.dealCode"
          />
        </el-select>
        <!-- <el-autocomplete
              style="width: 100%"
              v-model="iscode"
              popper-class="my-autocomplete"
              :fetch-suggestions="querySearchContractNo"
              placeholder="请输入合同编号"
              :trigger-on-focus="false"
              @select="handleSelectContractNo"
            >
              <template #default="{ item }">
                <div style="text-overflow: ellipsis; overflow: hidden">
                  [合同编号-{{ item.dealCode }}] - [合同时间-{{
                    item.signTime
                  }}]
                </div>
                <span style="font-size: 12px; color: #b4b4b4"
                  >[闪卖人员-{{ item.flashUserName }}]-[小区-{{
                    item.villageName
                  }}]-[成交价-{{ item.dealPrice }}]</span
                >
              </template>
            </el-autocomplete> -->
      </el-form-item>

      <el-form-item label="提取退还类型" prop="bondType">
        <el-select
          v-model="form.bondType"
          disabled
          placeholder="请选择"
          style="width: 100%"
        >
          <el-option
            v-for="item in bondTypeList"
            :key="item.code"
            :label="item.name"
            :value="item.code"
          />
        </el-select>
      </el-form-item>

      <el-form-item :label="form.bondType === 1 ? '保证金余额' : '储备金余额'">
        <el-input v-model="form.finalTermBond" disabled />
      </el-form-item>

      <el-form-item label="发生金额" prop="happenBond">
        <el-input
          v-model="form.happenBond"
          :placeholder="form.bondType === 1 ? '保证金金额' : '储备金金额'"
          oninput="value=value.replace(/[^0-9.]/g,'')"
        >
          <template #append>元</template>
        </el-input>
      </el-form-item>
    </el-form>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitloading" @click="submit"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.info-container {
  padding-bottom: 10px;
  .divider {
    margin: 0 0px 12px 32px;
    width: 91%;
  }
  .content-wrap {
    color: var(--el-text-color-primary);
    background: var(--el-bg-color-page);
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 0 25px;
    .wrap-item {
      height: 30px;
      line-height: 30px;
      flex: 1;
    }
  }
}
</style>
