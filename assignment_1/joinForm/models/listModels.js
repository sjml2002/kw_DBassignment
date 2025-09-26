var mysql = require('mysql');
var connection = mysql.createPool({
  connectionLimit: 5,
  host: 'localhost',
  user: 'root',
  password: '1234',
  database: 'tutorial',
})

module.exports = { getList(callback) {
    connection.query('select idx, creator_id, title, hit from board', (err, rows, fileds) => {
        if (err) throw err;
        callback(rows);
    });
}}