import express from 'express'
// 创建路由对象
const router = express.Router()
// middleware/rateLimit.js
import rateLimit from 'express-rate-limit'

// 登录接口限流：5分钟内最多5次尝试
export const loginLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5分钟
  max: 5, // 最多5次请求
  message: {
    status: 1,
    message: '尝试次数过多，请5分钟后再试',
  },
  standardHeaders: true,
  legacyHeaders: false,
})

//导入user逻辑处理模块
import * as userHandler from '../router-handler/user.js'

// 1. 导入验证表单数据的中间件
import expressJoi from '@escook/express-joi'
// 2. 导入需要的验证规则对象
import { reg_login_schema } from '../schema/user.js'

// 注册新用户
// 3. 在注册新用户的路由中，声明局部中间件，对当前请求中携带的数据进行验证
// 3.1 数据验证通过后，会把这次请求流转给后面的路由处理函数
// 3.2 数据验证失败后，终止后续代码的执行，并抛出一个全局的 Error 错误，进入全局错误级别中间件中进行处理
router.post('/reguser', expressJoi(reg_login_schema), userHandler.regUser)

// 登录
router.post('/login', loginLimiter, expressJoi(reg_login_schema), userHandler.login)

// 将路由对象共享出去
export default router
