var readModel = require('../models/readModels');
var express = require('express');


module.exports = {
    readData : function (req, res, next) {
        var idx = req.params.idx;
        readModel.getData(idx, (row) => {
            res.render('read', {title: "글 조회", row: row[0]});
        })
    }
}
