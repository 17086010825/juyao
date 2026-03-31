const useEntry = () => {

  const state = reactive({
    visible: true,
    form: {
      name: '',
      userName: '',
      sex: '',
      idNumber: '',
      phone: '',
      email: '',
      deptIds: [],//部门数组
      ditch: '',
      statues: '',
      userStatues: '',
      date: '',
      salary: '',
      empower: [],//授权类型
    }
  })
  const rules = {
    name: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
    userName: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
    sex: [{ required: true, message: '请选择性别', trigger: 'change' }],
    deptIds: [{ required: true, message: '请选择地点', trigger: 'change' }],
    ditch: [{ required: true, message: '请选择招聘渠道', trigger: 'change' }],
    statues: [{ required: true, message: '请选择员工状态', trigger: 'change' }],
    userStatues: [{ required: true, message: '请选择用户状态', trigger: 'change' }],
    date: [{ required: true, message: '请选择入职日期', trigger: 'change' }],
    salary: [{ required: true, message: '请输入基础工资', trigger: 'blur' }],
    empower: [{ required: true, message: '请选择授权类型', trigger: 'change' }],
  }

  return {
    state,
    rules
  }
}
export default useEntry