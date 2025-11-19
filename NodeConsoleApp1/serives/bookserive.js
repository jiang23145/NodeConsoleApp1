const mysqlConnection = require('../dao/books');

function getAllbook() {
    return new Promise((resolve, reject) => {
        mysqlConnection.query('select * from book', (err, results) => {
            if (err) {
                reject(err);
            } else {
                resolve(results);
            }
        });
    });
}

function findBookBytitle(title) {
    return new Promise((resolve, reject) => {
        const sql = 'SELECT * FROM book WHERE title = ?';
        mysqlConnection.query(sql, [title], (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
}
function getBetweenBook(page, lastpage) {
    return new Promise((resolve, reject) => {
        const sql = 'SELECT * FROM book WHERE id between ? and ?';
        mysqlConnection.query(sql, [page,lastpage], (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });

}

module.exports = {
    getAllbook,
    findBookBytitle,
    getBetweenBook
};