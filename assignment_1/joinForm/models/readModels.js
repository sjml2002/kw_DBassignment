var mysql = require('mysql');
var connection = mysql.createConnection({
    connectionLimit: 5,
    host: 'localhost',
    user: 'root',
    password: '1234',
    database: 'tutorial'
});

module.exports = {
    getData(idx, callback) {
        connection.query("select idx, creator_id, title, content, hit, imgpath from board where idx=?;", 
            idx, (err, row, fileds) => {
                if (err) throw err;
                callback(row);
            });
    }
}
