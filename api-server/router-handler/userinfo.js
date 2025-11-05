//导入数据库
import db from '../db/index.js'

//导入bcryptjs
import bcrypt from 'bcryptjs'

// 获取用户基本信息的处理函数
export const getUserInfo = (req, res) => {
  const sql1 = `select id, username, nickname, email, user_pic from ev_users where id=?`
  db.query(sql1, req.user.id, (err, result) => {
    if (err) {
      return res.errc(err)
    }
    if (result.length !== 1) {
      return res.errc('获取用户信息失败! ')
    }
    res.send({
      status: 0,
      message: '获取用户基本信息成功！',
      data: result[0],
    })
  })
}

// 更新用户基本信息的处理函数
export const updateUserInfo = (req, res) => {
  const sql1 = `update ev_users set ? where id=?`
  db.query(sql1, [req.body, req.user.id], (err, result) => {
    // 执行 SQL 语句失败
    if (err) return res.errc(err)

    // 执行 SQL 语句成功，但影响行数不为 1
    if (result.affectedRows !== 1) return res.errc('修改用户基本信息失败！')

    // 修改用户信息成功
    return res.errc('修改用户基本信息成功！', 0)
  })
}

//重置密码处理函数
export const updatePassword = (req, res) => {
  const sql1 = `select * from ev_users where id=?`
  db.query(sql1, req.user.id, (err, result) => {
    if (err) {
      return res.errc(err)
    }

    if (result.length !== 1) {
      return res.errc('用户不存在！')
    }

    const compareResult = bcrypt.compareSync(req.body.oldPwd, result[0].password)
    if (!compareResult) {
      return res.errc('原密码错误！')
    }

    const newPwd = bcrypt.hashSync(req.body.newPwd)
    const sql2 = 'update ev_users set password = ? where id = ?'
    db.query(sql2, [newPwd, req.user.id], (err, result) => {
      if (err) {
        return res.errc(err)
      }

      if (result.affectedRows !== 1) {
        return res.errc('更新密码失败！')
      }

      res.errc('更新密码成功！', 0)
    })
  })

}

//更新头像处理函数
export const updateAvatar = (req, res) => {
  const sql = 'update ev_users set user_pic = ? where id = ?'
  db.query(sql, [req.body.avatar, req.user.id], (err, result) => {
    if (err) {
      return res.errc(err)
    }
    if (result.affectedRows !== 1) {
      return res.errc('更新头像失败！')
    }
    res.errc('更新头像成功！', 0)
  })
}