<!-- 简历详情 -->
<script setup lang="ts">
import useLocation from '@/hook/useLocation'
import useEnum from '@/hook/useEnum'
import biographicalImg from '@/assets/biographical.png'
import noBiographical from '@/assets/no_biographical.png'
import AddEdit from '@/views/personnel/biographical/resumePool/dialog/AddEdit.vue'
import Invitation from '@/views/personnel/biographical/resumePool/dialog/Invitation.vue'
import Entry from '@/views/personnel/biographical/resumePool/dialog/Entry.vue'
import VisitReturn from '@/views/personnel/biographical/resumePool/dialog/VisitReturn.vue'
import FileUploadVue from '@/components/ReUpload/FileUpload.vue'
import { PERM } from '@/directives/permission/Perm'
import { useResumDetailStore } from '@/views/personnel/biographical/resumePool/store/useResumDetailStore'

const {
  detailState,
  openFile,
  handleUpload,
  downLoad,
  getEditData,
  changeState,
  getFollowList,
  returnVisit,
  dialog,
  openDialog,
  closeDialog,
  EditSubmit,
  deleteClick,
} = useResumDetailStore()
const { params } = useLocation()
const { initEnum, enumMap } = useEnum()

onBeforeMount(() => {
  detailState.id = params.id
  detailState.version = params.version
  initEnum()
  getEditData()
  getFollowList()
})

const state = ref(1)
const print = ref({})
const dayin = (path) => {
  print.value = {
    url: path,
    preview: true,
  }
}
</script>

<template>
  <div class="detail">
    <div class="top">
      <div class="name">张三三简历</div>
      <div>
        <!-- v-auth="[detailState.info.butPcPerm, PERM.pool_view_liaison]" -->
        <el-button link type="primary" @click="detailState.haveContact = true">
          <!-- TODO:     ● 虚拟电话    ● 真实电话    ● 邮箱    ● 微信号    ● 简历附件模块有悬浮效果显示-->
          <IconifyIconOffline icon="view" class="icon" />
          查看联系方式
        </el-button>
        <el-button
          v-auth="[detailState.info.butPcPerm, PERM.edit]"
          link
          type="primary"
          @click="
            openDialog('addEditDialog', {
              id: params.id.toString(),
              version: params.version,
            })
          "
        >
          <IconifyIconOffline icon="edit" class="icon" />
          编辑
        </el-button>
        <el-button
          link
          type="primary"
          v-auth="[detailState.info.butPcPerm, PERM.pool_invite_interview]"
          @click="openDialog('InvitationDialog', { id: params.id.toString() })"
        >
          <IconifyIconOffline icon="document-remove" class="icon" />
          邀请面试
        </el-button>
        <el-button
          link
          v-auth="[detailState.info.butPcPerm, PERM.pool_entry]"
          type="primary"
          @click="openDialog('EntryDialog', { id: params.id.toString() })"
        >
          <IconifyIconOffline icon="user" class="icon" />
          办理入职
        </el-button>
        <el-button
          link
          type="primary"
          @click="deleteClick"
          v-auth="[detailState.info.butPcPerm, PERM.delete]"
        >
          <IconifyIconOffline icon="delete" class="icon" />
          删除
        </el-button>
      </div>
    </div>

    <div class="post">
      <div class="info">
        <div class="title">
          <span class="text">岗位信息</span>
          <el-switch
            v-model="detailState.info.status"
            inline-prompt
            active-text="正常"
            inactive-text="失效"
            :active-value="0"
            :inactive-value="1"
            @change="changeState"
          />
        </div>
        <el-row>
          <el-col class="info-box" :span="12">
            <div class="info-title must">应聘岗位:</div>
            <div>{{ detailState.info.jobNames || '-' }}</div>
          </el-col>
          <el-col class="info-box" :span="12">
            <div class="info-title no-must">期望薪资:</div>
            <div>
              {{ detailState.info.hopeSalaryMin }}-{{
                detailState.info.hopeSalaryMin
              }}
            </div>
          </el-col>
          <el-col class="info-box" :span="12">
            <div class="info-title no-must">招聘渠道:</div>
            <div>
              {{
                enumMap['recruitType']?.find(
                  (i) => i.codde === detailState.info.recruitType,
                )?.label || '-'
              }}
            </div>
          </el-col>
          <el-col class="info-box" :span="12">
            <div class="info-title no-must">备注:</div>
            <div>{{ detailState.info.remark || '-' }}</div>
          </el-col>
        </el-row>
      </div>

      <div class="file">
        <div class="file-title">
          简历附件
          <FileUploadVue
            file-type="voucher_deal"
            accept="application/pdf,image/jpeg,image/png,image/jpeg,image/gif"
            tip=""
            :limit="1"
            title="上传附件"
            @upload="handleUpload"
          />
        </div>
        <el-popover
          v-if="detailState.info.annexVOList?.length"
          :teleported="true"
          placement="right"
          :width="300"
          trigger="hover"
        >
          <template #reference>
            <div class="file-box">
              <img :src="biographicalImg" class="file-img" />
              <div>
                <div>附件已上传</div>
                <div class="file-num">
                  附件数量：{{ detailState.info.annexVOList?.length }}
                </div>
              </div>
            </div>
          </template>
          <div class="file-list" v-for="item in detailState.info.annexVOList">
            <img :src="biographicalImg" class="file-img" />
            <div>
              <div>{{ item.annexName }}</div>
              <div>{{ item.createTime }}</div>
              <div>
                <el-button link type="primary" @click="openFile(item.annexUrl)"
                  >预览</el-button
                >
                <el-button
                  link
                  type="primary"
                  @click="dayin(item.annexUrl)"
                  v-print="print"
                  >打印</el-button
                >
                <el-button link type="primary" @click="downLoad(item)"
                  >下载</el-button
                >
                <el-button link type="primary">删除</el-button>
              </div>
            </div>
          </div>
        </el-popover>
        <div class="no-img-box" v-else>
          <img :src="noBiographical" class="no-img" />
          <div class="text">暂无简历信息</div>
        </div>
      </div>
    </div>

    <div class="base">
      <div class="title">
        <span class="text">基本信息</span>
      </div>
      <el-row>
        <el-col class="info-box" :span="12">
          <div class="info-title must">姓名:</div>
          <div>{{ detailState.info.userNick || '-' }}</div>
        </el-col>
        <el-col class="info-box" :span="12">
          <div class="info-title must">性别:</div>
          <div>
            {{
              enumMap['UserSexEnum']?.find(
                (i) => i.code === detailState.info.userSex,
              )?.label || '-'
            }}
          </div>
        </el-col>
        <el-col class="info-box" :span="12">
          <div class="info-title must">年龄:</div>
          <div>{{ detailState.info.userAge || '-' }}</div>
        </el-col>
        <el-col class="info-box" :span="12">
          <div class="info-title must">工作经验:</div>
          <div>{{ detailState.info.workExperience || '-' }}</div>
        </el-col>
        <el-col class="info-box" :span="12">
          <div class="info-title no-must">虚拟电话:</div>
          <div>
            {{
              detailState.haveContact
                ? detailState.info.userVirtualPhone
                : '*******'
            }}
          </div>
        </el-col>
        <el-col class="info-box" :span="12">
          <div class="info-title no-must">真实电话:</div>
          <div>
            {{
              detailState.haveContact ? detailState.info.userPhone : '*******'
            }}
          </div>
        </el-col>
        <el-col class="info-box" :span="12">
          <div class="info-title no-must">邮箱:</div>
          <div>
            {{
              detailState.haveContact ? detailState.info.userEmail : '*******'
            }}
          </div>
        </el-col>
        <el-col class="info-box" :span="12">
          <div class="info-title no-must">微信号:</div>
          <div>
            {{
              detailState.haveContact ? detailState.info.weChatCode : '*******'
            }}
          </div>
        </el-col>
        <el-col class="info-box" :span="12">
          <div class="info-title no-must">政治面貌:</div>
          <div>
            {{
              enumMap['politics_type']?.find(
                (i) => i.code === detailState.info.politicalOutlook,
              )?.label || '-'
            }}
          </div>
        </el-col>
        <el-col class="info-box" :span="12">
          <div class="info-title no-must">身份证号:</div>
          <div>{{ detailState.info.idCard || '-' }}</div>
        </el-col>
        <el-col class="info-box" :span="12">
          <div class="info-title no-must">出生日期:</div>
          <div>{{ detailState.info.resumeUserBirthday || '-' }}</div>
        </el-col>
        <el-col class="info-box" :span="12">
          <div class="info-title no-must">籍贯:</div>
          <div>{{ detailState.info.resumeUserNative || '-' }}</div>
        </el-col>
        <el-col class="info-box" :span="12">
          <div class="info-title no-must">联系地址:</div>
          <div>{{ detailState.info.contactAddress || '-' }}</div>
        </el-col>
        <el-col class="info-box" :span="12">
          <div class="info-title must">工作经验:</div>
          <div>{{ detailState.info.workExperience || '-' }}</div>
        </el-col>
      </el-row>
    </div>

    <div class="education">
      <div class="title">
        <span class="text">教育信息</span>
      </div>
      <el-row>
        <el-col class="info-box" :span="12">
          <div class="info-title must">学校名称:</div>
          <div>{{ detailState.info.schoolName || '-' }}</div>
        </el-col>
        <el-col class="info-box" :span="12">
          <div class="info-title must">专业:</div>
          <div>{{ detailState.info.speciality || '-' }}</div>
        </el-col>
        <el-col class="info-box" :span="12">
          <div class="info-title no-must">学历:</div>
          <div>
            {{
              enumMap['education_type']?.find(
                (i) => i.code === detailState.info.educationType,
              )?.label || '-'
            }}
          </div>
        </el-col>
        <el-col class="info-box" :span="12">
          <div class="info-title no-must">时间段:</div>
          <div>
            {{ detailState.info.startSchoolDate }} -
            {{ detailState.info.endSchoolDate }}
          </div>
        </el-col>
      </el-row>
    </div>
    <div class="visit">
      <div class="title">
        <span class="text">回访记录</span>
        <el-button
          link
          type="primary"
          @click="openDialog('VisitReturnDialog', { id: params.id.toString() })"
        >
          <IconifyIconOffline icon="circle-plus" class="icon" />
          新增
        </el-button>
      </div>
      <div class="content">
        <div class="box" v-for="item in detailState.visitList" :key="item.id">
          <div class="visit-top">
            <span class="top-text">{{
              enumMap['follow_type']?.find((i) => i.code === item.followType)
                ?.label
            }}</span>
            <span class="top-text">{{ item.followUserName }}</span>
            <span class="top-text">{{ item.followUserDeptName }}</span>
            <span class="top-text">{{ item.followDate }}</span>
          </div>
          <div>{{ item.followContent }}</div>
        </div>
      </div>
    </div>
    <!-- 新增，编辑 -->
    <AddEdit
      v-if="dialog['addEditDialog']"
      :id="dialog.row.id"
      :version="dialog.row.version"
      @on-cancel="closeDialog('addEditDialog')"
      @on-submit="EditSubmit"
    />
    <!-- 邀请面试 -->
    <Invitation
      v-if="dialog['InvitationDialog']"
      :id="dialog.row.id"
      @on-cancel="closeDialog('InvitationDialog')"
    />
    <!-- 办理入职 -->
    <Entry
      v-if="dialog['EntryDialog']"
      :id="dialog.row.id"
      type="pool"
      @on-cancel="closeDialog('EntryDialog')"
      @on-submit="returnVisit"
    />
    <!-- 回访 -->
    <VisitReturn
      v-if="dialog['VisitReturnDialog']"
      :id="dialog.row.id"
      @on-cancel="closeDialog('VisitReturnDialog')"
      @on-submit="returnVisit"
    />
  </div>
</template>

<style lang="scss" scoped>
.top {
  margin-bottom: 20px;
  .name {
    font-size: 16px;
    font-weight: bold;
  }
  display: flex;
  justify-content: space-between;
}

.post {
  display: flex;
  margin-bottom: 30px;
  .info {
    width: 65%;
  }
  .file {
    width: 30%;
    margin-left: 20px;
    .file-title {
      margin-bottom: 20px;
      display: flex;
      justify-content: space-between;
    }

    .file-box {
      display: flex;
      cursor: pointer;
      .file-num {
        color: #b1afaf;
      }
    }
    .no-img-box {
      position: relative;
      text-align: center;
      min-height: 140px;
      .no-img {
        width: 180px;
        height: 130px;
        position: absolute;
        left: 50%;
        margin-left: -90px;
      }
      .text {
        position: absolute;
        bottom: -30px;
        left: 50%;
        margin-left: -42px;
        color: #acacac;
      }
    }
  }
}
.file-img {
  width: 30px;
  height: 40px;
  margin-right: 20px;
}
.base,
.education {
  margin-bottom: 30px;
}
.info-box {
  display: flex;
  margin-bottom: 25px;
  .info-title {
    min-width: 100px;
    text-align: right;
    margin-right: 8px;
  }
}
.visit {
  .content {
    padding: 0 30px 20px 30px;
    .box {
      padding-bottom: 20px;
      border-bottom: 1px solid rgb(228 226 226);
      margin-top: 20px;
      .visit-top {
        margin-bottom: 20px;
        .top-text {
          margin-right: 40px;
        }
      }
    }
  }
}

.file-list {
  display: flex;
  margin-top: 15px;
}

.title {
  border-bottom: 1px solid rgb(204, 204, 204);
  justify-content: space-between;
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  padding: 0 30px 10px 30px;
}
.must::before {
  content: '*';
  color: red;
  margin-right: 5px;
}
.no-must {
  color: #a5a5a5;
}
.icon {
  color: #409eff;
  margin-right: 5px;
}
:deep(.file-upload-wrap) {
  width: auto !important;
}
:deep(.el-upload-list__item) {
  display: none;
}
</style>
