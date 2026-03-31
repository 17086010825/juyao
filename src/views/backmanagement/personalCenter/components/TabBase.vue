<!--
 * @Description: 个人中心-基本信息Tab
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-20 10:51:57
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-20 11:23:14
-->
<script setup lang="ts">
import useTabInfo from '@/views/backmanagement/personalCenter/hook/useTabInfo'

const { init, tabState } = useTabInfo()
onMounted(() => {
  init('TabBase')
})
const basicData = {} as any

const handleTip = () => {
  alert('暂未开放!')
}
</script>

<template>
  <div class="base-info-card">
    <el-row>
      <el-col :span="24">
        <TextItem label="现居住地址">吉林省长春市朝阳区湖西路1222号</TextItem>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="8">
        <TextItem label="户口性质">本地</TextItem>
      </el-col>
      <el-col :span="8">
        <TextItem label="籍贯">中国</TextItem>
      </el-col>
      <el-col :span="8">
        <TextItem label="血型">AB型</TextItem>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="8">
        <TextItem label="婚姻状态">已婚</TextItem>
      </el-col>
      <el-col :span="8">
        <TextItem label="政治面貌">无</TextItem>
      </el-col>
      <el-col :span="8">
        <TextItem label="最高学历">
          <span>初中 (住房宝认证: 无)</span>
          <el-button type="primary" link size="small" @click="handleTip"
            >去认证</el-button
          ></TextItem
        >
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="8">
        <TextItem label="民族">汉</TextItem>
      </el-col>
      <el-col :span="8">
        <TextItem label="钉钉">-</TextItem>
      </el-col>
      <el-col :span="8">
        <TextItem label="微信">1802252552255</TextItem>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="24">
        <TextItem label="房产经纪人证"
          ><span>无 (住房宝认证: 无) </span
          ><el-button type="primary" link size="small" @click="handleTip"
            >去认证</el-button
          ></TextItem
        >
      </el-col>
    </el-row>
  </div>
</template>

<style lang="scss" scoped>
.base-info-card {
  .el-row {
    padding: 20px 10px;
  }
}
</style>
