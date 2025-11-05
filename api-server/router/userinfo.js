import express from 'express'

const router = express.Router()

//导入信息验证模块
import expressJoi from '@escook/express-joi'
import * as schema from '../schema/user.js'

//导入userinfoH逻辑处理模块
import * as userinfo_handler from '../router-handler/userinfo.js'

// 获取用户的基本信息
router.get('/userinfo', userinfo_handler.getUserInfo)
//更新用户基本信息
router.post('/userinfo', expressJoi(schema.update_userinfo_schema), userinfo_handler.updateUserInfo)
// 重置密码
router.post('/updatepwd', expressJoi(schema.update_password_schema), userinfo_handler.updatePassword)
// 更新用户头像
router.post('/update/avatar', expressJoi(schema.update_avatar_schema), userinfo_handler.updateAvatar)

export default router