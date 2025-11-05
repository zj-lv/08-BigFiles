// 导入 express 模块
import express from "express"
//导入cors模块
import cors from "cors"
//导入验证表单数据模块
import joi from 'joi'
//导入解析token的中间件和config.js
import expressJwt from 'express-jwt'
import config from './config.js'
// 创建 express 的服务器实例
const app = express()
//注册cors全局中间件
app.use(cors())
//配置解析 `application/x-www-form-urlencoded` 格式的表单数据的中间件
app.use(express.urlencoded({ extended: false }))
//配置静态资源
app.use(express.static('../my-big'))
//响应数据中间件
app.use(function (req, res, next) {
  // status = 0 为成功； status = 1 为失败； 默认将 status 的值设置为 1，方便处理失败的情况
  res.errc = (err, status = 1) => {
    res.send({
      status,
      message: err instanceof Error ? err.message : err
    })
  }
  next()
})

// 使用 .unless({ path: [/^\/api\//] }) 指定哪些接口不需要进行 Token 的身份认证
app.use(expressJwt({ secret: config.jwtSecretKey }).unless({ path: [/^\/api\//] }))

// 导入并注册用户路由模块
import userRouter from "./router/user.js"
app.use('/api', userRouter)
// 导入并注册个人中心路由模块
import userinfoRouter from "./router/userinfo.js"
app.use('/my', userinfoRouter)
// 导入并注册文章分类管理路由模块
import artCateRouter from "./router/artcate.js"
app.use('/my/article', artCateRouter)
// 导入并注册文章分类管理路由模块
import articleRouter from "./router/articles.js"
app.use('/my/article', articleRouter)

//全局错误中间件
app.use((err, req, res, next) => {
  // 数据验证失败
  if (err instanceof joi.ValidationError) return res.errc(err)
  //捕获身份认证失败的错误
  if (err.name === 'UnauthorizedError') return res.errc('身份认证失败！')
  // 未知错误
  res.errc(err)
})

// 调用 app.listen 方法，指定端口号并启动web服务器
app.listen(3007, function () {
  console.log('api服务器运行在http://127.0.0.1:3007')
})