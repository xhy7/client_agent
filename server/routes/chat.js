// server/routes/chat.js
const express = require('express');
const router = express.Router();
const db = require('../utils/db'); 

router.post('/login', (req, res) => {
  const { username, password } = req.body;

  const sql = 'SELECT * FROM service_agents WHERE username = ? AND password = ?';
  
  db.get(sql, [username, password], (err, row) => {
    if (err) {
      console.error('数据库查询报错:', err);
      return res.json({ status: 'error', message: '服务器内部错误' });
    }

    if (row) {
      res.json({
        status: 'success', 
        data: { message: '登录成功', user: row.username }
      });
    } else {
      res.json({ status: 'error', message: '用户名或密码不正确' });
    }
  });
});

module.exports = router;