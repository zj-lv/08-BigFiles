import express from 'express'

const router = express.Router()

// 导入文章分类的路由处理函数模块
import * as artcate_handler from '../router-handler/artcate.js'
//导入数据验证模块
import expressJoi from '@escook/express-joi'
import * as artcateSchema from '../schema/artcate.js'

//获取文章分类
router.get('/cates', artcate_handler.getArticleCates)
//新增文章分类
router.post('/addcates', expressJoi(artcateSchema.add_cate_schema), artcate_handler.addArticleCates)
//删除文章分类
router.get('/deletecate/:id', expressJoi(artcateSchema.delete_cate_schema), artcate_handler.deleteCateById)
//根据id获取文章分类数据
router.get('/cates/:id', expressJoi(artcateSchema.get_cate_schema), artcate_handler.getArticleById)
//根据id更新文章分类数据
router.post('/updatecate', expressJoi(artcateSchema.update_cate_schema), artcate_handler.updateCateById)

export default router
