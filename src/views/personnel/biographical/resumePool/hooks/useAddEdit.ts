import { ElMessage } from 'element-plus';
import moment from 'moment';
import useRules from '@/hook/useRules'
import { resumeEditLook, idCardValid } from '@/api/personnel'
import { getTreeNodePath } from '@/utils/utils'
import {
  checkEmail,
  checkIdCard,
  checkTel,
} from '@/utils/form'


const useAddEdit = () => {
  const formRule = useRules()
  const state = reactive({
    visible: true,
    form: {
      id: '',//简历id
      version: 0,//版本号
      hopeSalaryMin: '',//期望薪资（小）
      hopeSalaryMax: '',//期望薪资（大）
      startSchoolDate: '',//入学时间
      endSchoolDate: '',//离校时间
      recruitType: '',//招聘渠道
      remark: '',//备注
      userNick: '',//姓名
      userSex: '',//性别
      userAge: '',//年龄
      workExperience: '',//工作经验
      userVirtualPhone: '',//虚拟电话
      userPhone: '',//真实电话
      userEmail: '',//邮箱
      weChatCode: '',//微信号
      politicalOutlook: '',//政治面貌
      idCard: '',//身份证号
      resumeUserBirthday: '',//出生日期
      resumeUserNative: '',//籍贯
      contactAddress: '',//联系地址
      schoolName: '',//学校名称
      speciality: '',//专业
      educationType: '',//学历
      deptList: [],//岗位
      jobIds: '',//岗位(提交，逗号分割)
      jobNames: '',//岗位名称
      annexVOList: [],//简历附件
    },
    fileList: [],//修改文件中间数组
  })
  const rules = {
    deptList: [{ required: true, message: '请选择', trigger: 'change' }],
    hopeSalaryMin: [{ required: true, message: '请填写最低期望薪资', trigger: 'blur' }],
    hopeSalaryMax: [{ required: true, message: '请填写最高期望薪资', trigger: 'blur' }],
    userNick: [{ required: true, message: '请填写姓名', trigger: 'blur' }],
    userSex: [{ required: true, message: '请选择性别', trigger: 'change' }],
    userAge: [{ required: true, message: '请填写年龄', trigger: 'blur' }],
    workExperience: [{ required: true, message: '请填写工作经验', trigger: 'blur' }],
    schoolName: [{ required: true, message: '请填写学校名称', trigger: 'blur' }],
    speciality: [{ required: true, message: '请填写专业名称', trigger: 'blur' }],
    educationType: [{ required: true, message: '请选择学历', trigger: 'change' }],
    idCard: [{
      validator: checkIdCard,
      trigger: 'change',
    },],
    userPhone: [{
      validator: checkTel,
      trigger: 'change',
    },],
    userEmail: [{
      validator: checkEmail,
      trigger: 'change',
    },],
  }
  const treeList = ref([])//应聘岗位树

  // 获取修改反显数据
  const getEditData = async () => {
    const res = await resumeEditLook(state.form.id)
    state.form = res.data
    const deptArr = res.data.jobIds.split(',')
    state.form.deptList = []
    deptArr.forEach(i => {
      state.form.deptList.push(getTreeNodePath(treeList.value, Number(i), 'id'))
    });
    state.form.annexVOList.forEach(i => {
      i.name = i.annexName
      i.url = i.annexUrl
    })

  }
  // 薪资大小比较
  const checkdCompare = () => {
    const salaryMax = Number(state.form.hopeSalaryMax)
    const salaryMin = Number(state.form.hopeSalaryMin)
    if (salaryMax !== 0 && salaryMin !== 0 && salaryMax < salaryMin) {
      ElMessage.error('期望薪资最大值不能小于最小值')
    }
  }
  // 上传附件
  const handleUpload = (file) => {
    state.fileList = []
    if (state.form.id) {
      // 编辑
      file.forEach(i => {
        if (i.url) {
          const obj = {
            version: state.form.version,
            annexName: i.name,
            annexUrl: i.url
          }
          state.fileList.push(obj)
        } else {
          state.form.annexVOList.forEach(j => {
            if (j.annexName === i.name) {
              const obj = {
                version: state.form.version,
                annexName: j.annexName,
                annexUrl: j.annexUrl
              }
              state.fileList.push(obj)
            }
          })
        }

      });
    } else {
      // 新增
      file.forEach(i => {
        if (i.url) {
          const obj = {
            version: state.form.version,
            annexName: i.name,
            annexUrl: i.url
          }
          state.fileList.push(obj)
        }

      });
    }
  }

  // 时间段最大值不可大于最小值
  watch(() => [state.form.startSchoolDate, state.form.endSchoolDate], (nVal, oVal) => {
    if (moment(nVal[0]) > moment(nVal[1])) {
      ElMessage.error('开始日期不得大于结束日期')
    }
  })
  // 获取出生年月
  watch(() => state.form.idCard, (nVal) => {
    if (nVal.length === 18) {
      state.form.resumeUserBirthday = nVal.substring(6, 10) + "-" + nVal.substring(10, 12) + "-" + nVal.substring(12, 14);
    } else {
      state.form.resumeUserBirthday = ''
    }
  })

  // 获取应聘岗位树
  const handleTree = (e) => {
    treeList.value = e
  }

  // 递归获取部门或人员名字(公共)
  const getTreeName = (list, id) => {
    for (let i = 0; i < list.length; i++) {
      const a = list[i]
      if (a.id === id) {
        return a.deptName
      } else {
        if (a.children && a.children.length > 0) {
          const res = getTreeName(a.children, id)
          if (res) {
            return res
          }
        }
      }
    }
  }

  // 应聘岗位
  watch(() => state.form.deptList, (nVal) => {
    let arr = []
    let nameArr = []
    state.form.jobNames = ''
    nVal?.forEach(i => {
      const len = i.length
      arr.push(i[len - 1])
      nameArr.push(getTreeName(treeList.value, i[len - 1]))
    })
    state.form.jobIds = arr.join(',')
    state.form.jobNames = nameArr.join(',')
  })
  return {
    state,
    rules,
    handleUpload,
    checkdCompare,
    getEditData,
    handleTree,
    getTreeName
  }
}
export default useAddEdit