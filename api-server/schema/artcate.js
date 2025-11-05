import joi from 'joi'
/**
 * string() 值必须是字符串
 * number() 值必须是数字
 * integer() 数字必须是整数（不能有小数部分）
 * alphanum() 值只能是包含 a-zA-Z0-9 的字符串
 * min(length) 最小长度
 * max(length) 最大长度
 * required() 值是必填项，不能为 undefined
 * pattern(正则表达式) 值必须符合正则表达式的规则
 * dataUri() 指的是如下格式的字符串数据：
 */

const name = joi.string().required()
const alias = joi.string().alphanum().required()

export const add_cate_schema = {
  body: {
    name,
    alias
  }
}

const id = joi.number().integer().min(1).required()

export const delete_cate_schema = {
  params: {
    id
  }
}

export const get_cate_schema = {
  params: {
    id
  }
}

export const update_cate_schema = {
  body: {
    Id: id,
    name,
    alias,
  },
}
