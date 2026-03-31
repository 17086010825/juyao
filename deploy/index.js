const Client = require('ssh2').Client
const scpClient = require('scp2')
const ora = require('ora')
const chalk = require('chalk')

// 服务器配置
const config = require('./config')

const conn = new Client()

const readline = require('readline')
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

const questions = ['请输入用户名: ', '请输入用密码: ']
const lineLimit = 2
const inputArr = []
let index = 0
let server = null

function runQueLoop() {
  if (index === lineLimit) {
    server = process.env.npm_lifecycle_event === 'deploy:prod' ? config[`production`] : config[`development`]
    server.username = inputArr[0]
    server.password = inputArr[1]
    console.log('server:::', server)
    deployFile()
    return
  }
  rl.question(questions[index], (as) => {
    inputArr[index] = as
    index++
    runQueLoop()
  })
}

function getCurrentTime() {
  const date = new Date()
  const year = date.getFullYear()
  let month = date.getMonth() + 1
  if (month.toString().length !== 2) {
    month = `0${month}`
  }
  let day = date.getDate()
  if (day.toString().length !== 2) {
    day = `0${day}`
  }
  let hour = date.getHours()
  let minute = date.getMinutes()
  let seconds = date.getSeconds()
  hour = hour < 10 ? '0' + hour : hour
  minute = minute < 10 ? '0' + minute : minute
  seconds = seconds < 10 ? '0' + seconds : seconds
  return `${year}${month}${day}_${hour}${minute}${seconds}`
}


function deployFile() {
  const { serverPath, serverRootPath, serverFolder, localFolder } = server
  const currentTime = getCurrentTime()
  const cmd = `cd ${serverRootPath}\n
                mkdir -p _business_back/${serverFolder}_${currentTime}\n
                cp -r ${serverPath}* ${serverRootPath}_business_back/${serverFolder}_${currentTime}/\n`
  conn.on('ready', function() {
    conn.exec(cmd,
      function(err, stream) {
        const spinner = ora(chalk.yellow('正在发布到' + (server.id === 'prod' ? '生产' : '测试') + '服务器上...'))
        if (err) throw err
        stream.on('close', function(code, signal) {
          spinner.start()
          scpClient.scp(
            `${localFolder}/`,
            {
              host: server.host,
              port: server.port,
              username: server.username,
              password: server.password,
              path: `${serverRootPath}/${localFolder}/`
            },
            function(err) {
              spinner.stop()
              if (err) {
                console.log(chalk.red('Fail! 发布失败.\n'))
                throw err
              } else {
                const deleteCmd = `cd ${serverRootPath}\n rm -rf ${serverPath}\n mv ${localFolder} ${serverFolder}`
                conn.exec(deleteCmd, (err, stream) => {
                  if (err) throw err
                  console.log(chalk.green('Success! 成功发布到' + server.host + '服务器! \n'))
                  conn.end()
                })
              }
            }
          )
        })
      })
  })
    .on('error', function(err) {
      console.log(chalk.red('Fail! 服务器连接失败.\n'))
      throw err
    })
    .connect({
      host: server.host,
      port: server.port,
      username: server.username,
      password: server.password
    })
}

runQueLoop()
