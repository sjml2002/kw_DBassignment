var writeModel = require('../models/writeModels');
var express = require('express');
var path = require('path');


exports.writeForm = (req, res) => {
    res.render('write', { title: "게시판 글 쓰기" });
}

exports.writeData = (req, res) => {
    var creator_id = req.body.creator_id;
    var title = req.body.title;
    var content = req.body.content;
    var passwd = req.body.passwd;

    let imgpath = null;
    if (req.file) {
        imgpath = req.file.filename;
    }

    var datas = [creator_id, title, content, passwd, imgpath];

    writeModel.insertData(datas, () => {
        res.redirect('/board');
    });
}
