const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path')
const app = express();
const server = http.createServer(app);
const db = require('./utils/db');
const io = socketIo(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../client')));
// Routes
const routes = require('./routes/index');
app.get('/', (req, res) => {
  res.send('Customer Service Tool API');
});
app.use('/api', routes);

// Socket.io connection
io.on('connection', (socket) => {
  console.log('有新用户连接了 Socket:', socket.id);
  
  socket.on('send_message', (data) => {
    console.log('准备存入数据库:', data);
    
    let sql = '';
    let params = [];

    if (data.sender === '客服') {

      sql = `INSERT INTO chat_records (customer_nickname, query_content, reply_content, reply_type, status) 
             VALUES (?, ?, ?, ?, ?)`;
      params = ['未知客户', '', data.text, 'manual', 'handled'];
    } else {
      sql = `INSERT INTO chat_records (customer_nickname, query_content, reply_content, reply_type, status) 
             VALUES (?, ?, ?, ?, ?)`;
      params = [data.sender, data.text, '', 'none', 'unhandled'];
    }


    db.run(sql, params, function(err) {
      if (err) {
        return console.error('记录保存失败:', err.message);
      }

      socket.broadcast.emit('receive_message', data);
    });
  });

  socket.on('disconnect', () => {
    console.log('用户断开连接:', socket.id);
  });
});

// Start server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
