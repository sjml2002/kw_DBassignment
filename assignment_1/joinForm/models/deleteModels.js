var mysql = require('mysql');
var connection = mysql.createConnection({
    connectionLimit: 5,
    host: 'localhost',
    user: 'root',
    password: '1234',
    database: 'tutorial'
});

module.exports = {
    deleteData(idx, callback) {
        connection.query("delete from board where idx=?;", 
            [idx], (err, row, fileds) => {
                if (err) throw err;
                callback(row);
            });
    },

    checkPasswd(idx, passwd, callback) {
        var sql="SELECT idx, imgpath from board WHERE idx=? AND passwd=?";
        connection.query(sql,[idx,passwd], function(err,result){
            if(err) console.error("글 삭제 에러: "+err);
            callback(result);
        });
    }
}
