const mysql = require('mysql2'); // 确保引入 mysql2 模块

const mysqlConnection = mysql.createConnection({
    host: 'localhost',
    port: '3306',
    user: 'root',
    password: '123456',
    database: 'booklib'
});

// 连接 MySQL
mysqlConnection.connect(err => {
    if (err) {
        console.error('MySQL 连接失败:', err);
        process.exit(1);
    } else {
        console.log('MySQL 连接成功');
    }
});

module.exports = mysqlConnection;
