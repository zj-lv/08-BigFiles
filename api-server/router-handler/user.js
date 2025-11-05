//导入数据库操作模块
import db from '../db/index.js'
//引入密码加密模块bcrypt
import bcrypt from 'bcryptjs'
//引入jwt
import jwt from 'jsonwebtoken'
//引入config.js文件
import config from '../config.js'

// 注册新用户
export const regUser = (req, res) => {
  const userinfo = req.body

  //判断用户名和密码是否为空
  if (!userinfo.username || !userinfo.password) {
    return res.errc('用户名或密码不能为空！')
  }
  //判断用户名是否存在
  const sql1 = 'select * from ev_users where username = ?'
  db.query(sql1, userinfo.username, (err, result) => {
    if (err) {
      return res.errc('数据库查询失败' + err.message)
    }
    //用户名已存在
    if (result.length > 0) {
      return res.errc('用户名被占用，请更换其他用户名！')
    }
    //用户名不存在，对密码加密后插入用户信息
    userinfo.password = bcrypt.hashSync(userinfo.password, 10)
    const sql2 = 'insert into ev_users set ?'
    db.query(sql2, userinfo, (err, result) => {
      if (err) {
        return res.errc('数据库插入失败' + err.message)
      }
      if (result.affectedRows !== 1) {
        return res.errc('注册用户失败，请稍后再试！')
      }
      else if (result.affectedRows === 1) {
        return res.send({ status: 0, message: '注册成功！' })
      }
    })
  })
}

// 登录
export const login = (req, res) => {
  const userinfo = req.body
  //判断用户名和密码是否为空
  if (!userinfo.username || !userinfo.password) {
    return res.send({ status: 1, message: '用户名或密码不能为空！' })
  }

  //根据用户名查询用户数据
  const sql1 = 'select * from ev_users where username = ?'
  db.query(sql1, userinfo.username, (err, result) => {
    if (err) {
      return res.errc('数据库查询失败' + err.message)
    }
    //查询数据条数不等于1，用户不存在
    if (result.length !== 1) {
      return res.errc('用户名不存在')
    }

    //判断密码是否正确
    const compareResult = bcrypt.compareSync(userinfo.password, result[0].password)
    if (!compareResult) {
      return res.errc('密码错误')
    }
    const user = { ...result[0], password: '', user_pic: '' }
    const token = jwt.sign(user, config.jwtSecretKey, { expiresIn: '10h' })
    res.send({
      status: 0,
      message: '登录成功！',
      // 为了方便客户端使用 Token，在服务器端直接拼接上 Bearer 的前缀
      token: 'Bearer ' + token,
    })
  })
}
