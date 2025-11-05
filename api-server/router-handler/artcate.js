//导入数据库模块
import db from '../db/index.js'

//获取文章分类处理函数
export const getArticleCates = (req, res) => {
  const sql = 'select * from ev_article_cate where is_delete = 0 order by id asc'

  db.query(sql, (err, result) => {
    if (err) {
      return res.errc(err)
    }

    if (result.length === 0) {
      return res.errc('获取失败')
    }

    res.send({
      status: 0,
      message: '获取文章分类列表成功！',
      data: result,
    })
  })
}

//新增文章分类
export const addArticleCates = (req, res) => {
  const sql1 = 'select * from ev_article_cate where name = ? or alias = ?'
  db.query(sql1, [req.body.name, req.body.alias], (err, result) => {
    if (err)
      return res.errc(err)
    if (result.length === 2) {
      return res.erc('分类名称与别名被占用，请更换后重试！')
    } else if (result.length === 1 && result[0].name === req.body.name && result[0].alias === req.body.alias) {
      return res.errc('分类名称与别名被占用，请更换后重试！')
    } else if (result.length === 1 && result[0].name === req.body.name) {
      return res.errc('分类名称被占用，请更换后重试！')
    } else if (result.length === 1 && result[0].alias === req.body.alias) {
      return res.errc('分类别名被占用，请更换后重试！')
    }

    const sql2 = 'insert into ev_article_cate set ?'
    db.query(sql2, req.body, (err, result) => {
      if (err)
        return res.errc(err)

      if (result.affectedRows !== 1) {
        return res.errc('新增文章分类失败！')
      }

      res.errc('新增文章分类成功！', 0)
    })
  })
}

//删除文章分类
export const deleteCateById = (req, res) => {
  const sql = 'update ev_article_cate set is_delete = 1 where id = ?'
  db.query(sql, req.params.id, (err, result) => {
    if (err) {
      return res.errc(err)
    }

    if (result.affectedRows !== 1) {
      return res.errc('删除文章分类失败！')
    }

    res.errc('删除文章分类成功！', 0)
  })

}

//根据id获取文章分类数据
export const getArticleById = (req, res) => {
  const sql = 'select * from  ev_article_cate where Id=?'
  db.query(sql, req.params.id, (err, result) => {
    if (err) return res.errc(err)

    if (result.length !== 1) return res.errc('获取文章分类数据失败！')

    res.send({
      status: 0,
      message: '获取文章分类数据成功！',
      data: result[0]
    })
  })
}

//根据id更新文章分类数据
export const updateCateById = (req, res) => {
  const sql1 = 'select * from ev_article_cate where Id<>? and (name = ? or alias = ?)'
  db.query(sql1, [req.body.Id, req.body.name, req.body.alias], (err, result) => {
    if (err)
      return res.errc(err)
    if (result.length === 2) {
      return res.erc('分类名称与别名被占用，请更换后重试！')
    } else if (result.length === 1 && result[0].name === req.body.name && result[0].alias === req.body.alias) {
      return res.errc('分类名称与别名被占用，请更换后重试！')
    } else if (result.length === 1 && result[0].name === req.body.name) {
      return res.errc('分类名称被占用，请更换后重试！')
    } else if (result.length === 1 && result[0].alias === req.body.alias) {
      return res.errc('分类别名被占用，请更换后重试！')
    }

    const sql2 = 'update ev_article_cate set ? where Id = ?'
    db.query(sql2, [req.body, req.body.Id], (err, result) => {
      if (err)
        return res.errc(err)

      if (result.affectedRows !== 1) {
        return res.errc('更新文章分类失败！')
      }

      res.errc('更新文章分类成功！', 0)
    })
  })
}