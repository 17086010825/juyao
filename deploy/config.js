/**
 * 服务器相关配置
 */
const SERVER_CONFIG = {
  development: {
    id: 'dev',
    name: '测试环境',
    host: '192.168.0.4',
    port: 22,
    serverPath: '/home/work/vue/business/',
    serverRootPath: '/home/work/vue/',
    serverFolder: 'business',
    localFolder: 'dist'
  },
  production: {
    id: 'prod',
    name: '生产环境',
    host: '192.168.0.4',
    port: 22,
    serverPath: '/home/work/vue/business/',
    serverRootPath: '/home/work/vue/',
    serverFolder: 'business',
    localFolder: 'dist'
  }
}
module.exports = SERVER_CONFIG
