<!--
 * @Description:联系房主
 * @Date: 2023-01-11 15:31:38
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-09 13:23:52
 * @FilePath: \juyao-business\src\views\house\second\detail\dialog\baseInfo\HomeownerPhone.vue
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import {
  queryCainCall,
  queryRealNumber,
  queryRelationOwner,
} from '@/api/house/second/detail'
const props = defineProps({
  id: String, //房源id
  info: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const emit = defineEmits(['onCancel'])
const visible = ref(true)
const showPhone = ref(false)

const info = ref({
  contactName: '',
  contactList: [],
  truePhoneList: [],
  buttonType1: false, //是否可以查看电话
  buttonType2: false, //是否有隐号通话按钮权限
  failCount: '', //不可查看电话原因
})

// 获取房主信息
watchEffect(() => {
  info.value = props.info
  info.value.truePhoneList = props.info.contactList
})
// 查看电话
const truPhone = () => {
  lookTruePhone()
}
// 查看真实号码
const lookTruePhone = () => {
  showPhone.value = true
  queryRealNumber(props.id).then((res) => {
    info.value.truePhoneList = res.data.contactList
  })
}
// 获取隐号
const getYktTel = (row, index) => {
  queryCainCall({ id: props.id, contactsId: row.contactsId }).then((res) => {
    if (res.data.flagSucceed) {
      info.value.contactList[index].contactTel = res.data.yktTel
    } else {
      ElMessage.warning(res.data.failCount)
    }
  })
}
const onCancel = () => {
  emit('onCancel')
}
</script>
<template>
  <el-dialog v-model="visible" width="400px" :before-close="onCancel">
    <div class="phone">
      <div class="title">房主电话</div>
      <div>
        <span class="small-title">{{ info.contactName }}</span>
        <span v-if="info.buttonType1" class="mr11" @click="truPhone"
          >查看真实号码</span
        >
      </div>
      <div v-if="showPhone">
        <div
          v-for="(item, index) in info.truePhoneList"
          :key="index"
          class="phone"
        >
          {{ item.ownerRelation }}：{{ item.contactTel }}
        </div>
      </div>
    </div>
    <div class="hide-phone">
      <div class="title">房主隐号</div>
      <div v-for="(item, index) in info.contactList" :key="item.contactsId">
        <span class="small-title hide-small-title"
          >{{ item.ownerRelation }}：{{ item.contactTel }}</span
        >
        <span
          class="mr11"
          v-if="info.buttonType2"
          @click="getYktTel(item, index)"
          >通话</span
        >
      </div>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="onCancel">关闭</el-button>
      </span>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
@import '@/views/house/second/detail/components/BaseInfoClip/baseInfo.scss';

.title {
  color: #333333;
  font-size: 14px;
  font-weight: 400;
  margin-bottom: 12px;
}

.hide-phone {
  margin-top: 32px;
}

.phone {
  margin-top: 8px;
}

.small-title {
  margin-right: 20px;
  color: #1f2329;
  font-weight: 400;
}

.hide-small-title {
  margin-right: 40px;
}
</style>
