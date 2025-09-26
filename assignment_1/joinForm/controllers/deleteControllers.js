var deleteModel = require('../models/deleteModels');
var express = require('express');
var url = require('url');
const path = require('path');
const fs = require('fs');

module.exports = {
    deleteData : function (req, res, next) {
        var queryData = url.parse(req.url, true).query;
        var idx = queryData.idx;
        var passwd = queryData.deletepasswd;

        deleteModel.checkPasswd(idx, passwd, (result) => {
            if (result.length === 0) {
                res.send("<script>alert('패스워드가 일치하지 않거나, 잘못된 요청으로 인해 삭제되지 않았습니다.');history.back();<\/script>");
            }
            else{
                //우선 이미지 삭제부터
                if (result[0].imgpath) {
                    const filePath = path.join(__dirname, '../assets', result[0].imgpath); // 실제 파일 경로 계산
                    fs.unlink(filePath, err => {
                        if (err) {
                            console.error('이미지 삭제 오류:', err);
                        }
                        //else -> 이미지 삭제 성공한거
                    });
                }

                //비밀번호 일치 -> 글 삭제 진행
                deleteModel.deleteData(idx, (row) => {
                    res.redirect('/board');
                })
            }
        })
    }
}
