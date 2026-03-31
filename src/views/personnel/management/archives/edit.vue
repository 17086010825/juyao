<!--
 * @Description: 人事档案编辑页面
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-21 09:24:16
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-10-24 16:10:41
-->
<script setup lang="ts">
import UserInfo from '@/views/personnel/management/archives/components/UserInfo.vue'
import Personal from '@/views/personnel/management/archives/components/Personal.vue'
import JobInfo from '@/views/personnel/management/archives/components/JobInfo.vue'
import Contract from '@/views/personnel/management/archives/components/Contract.vue'
import Social from '@/views/personnel/management/archives/components/Social.vue'
import Experience from '@/views/personnel/management/archives/components/Experience.vue'
import Prove from '@/views/personnel/management/archives/components/Prove.vue'
import BankCard from '@/views/personnel/management/archives/components/BankCard.vue'
import Emergency from '@/views/personnel/management/archives/components/Emergency.vue'
import Family from '@/views/personnel/management/archives/components/Family.vue'
import { useEditArchivesStore } from '@/views/personnel/management/archives/store/editArchivesStore'
const { editArchivesState, handleTabClick } = useEditArchivesStore()
</script>

<template>
  <div class="archives-edit-container">
    <el-tabs v-model="editArchivesState.activeTab" class="demo-tabs" @tab-click="handleTabClick">
      <el-tab-pane label="用户信息" name="UserInfo" />
      <el-tab-pane label="个人信息" name="Personal" />
      <el-tab-pane label="工作信息" name="JobInfo" />
      <el-tab-pane label="合同信息" name="Contract" />
      <el-tab-pane label="社保信息" name="Social" />
      <el-tab-pane label="工作经历" name="Experience" />
      <el-tab-pane label="证明材料" name="Prove" />
      <el-tab-pane label="银行卡信息" name="BankCard" />
      <el-tab-pane label="紧急联系人" name="Emergency" />
      <el-tab-pane label="家庭信息" name="Family" />
    </el-tabs>

    <!-- 用户信息 -->
    <UserInfo v-if="editArchivesState.activeTab === 'UserInfo'" />

    <!-- 个人信息 -->
    <Personal v-if="editArchivesState.activeTab === 'Personal'" />

    <!-- 工作信息 -->
    <JobInfo v-if="editArchivesState.activeTab === 'JobInfo'" />

    <!-- 合同信息 -->
    <Contract v-if="editArchivesState.activeTab === 'Contract'" />

    <!-- 社保信息 -->
    <Social v-if="editArchivesState.activeTab === 'Social'" />

    <!-- 工作经历 -->
    <Experience v-if="editArchivesState.activeTab === 'Experience'" />

    <!-- 证明材料 -->
    <Prove v-if="editArchivesState.activeTab === 'Prove'" />

    <!-- 银行卡 -->
    <BankCard v-if="editArchivesState.activeTab === 'BankCard'" />

    <!-- 紧急联系人 -->
    <Emergency v-if="editArchivesState.activeTab === 'Emergency'" />

    <!-- 家庭信息 -->
    <Family v-if="editArchivesState.activeTab === 'Family'" />
  </div>
</template>

<style lang="scss" scoped>
.archives-edit-container {
  background: #fff;
  background: #fff;
  padding: 0 10px;
}
</style>
