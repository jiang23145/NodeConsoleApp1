//调用mysql.js
const mysqlConnection = require('../dao/mysql');

async function getAllUsers() {
    return new Promise((resolve, reject) => {
        mysqlConnection.query('SELECT * FROM User', (err, results) => {
            if (err) {
                reject(err);
            } else {
                resolve(results);
            }
        });
    });
}

async function insertUser(name, mima) {
    return new Promise((resolve, reject) => {
        const sql = 'INSERT INTO User (name, password) VALUES (?, ?)';
        mysqlConnection.query(sql, [name, mima], (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result,"数据库注册成功");
            }
        });
    });
}
async function findName(name) {
    return new Promise((resolve, reject) => {
        const sql = 'SELECT * FROM User WHERE name = ?';
        mysqlConnection.query(sql, [name], (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
}

// 导出函数供其他文件使用
module.exports = {
    getAllUsers,
    insertUser,
    findName
};