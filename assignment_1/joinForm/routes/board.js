var express = require('express')
var router = express.Router()
var listController = require('../controllers/listControllers');
var writeCotroller = require('../controllers/writeControllers');
var readController = require('../controllers/readControllers');
var updateController = require('../controllers/updateControllers');
var deleteController = require('../controllers/deleteControllers');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

/**
 * assets 폴더 생성
 */
const uploadDir = path.join(__dirname, '../assets');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

/**
 * Multer 설정 : 파일명 중복 안되게
 */
const storage = multer.diskStorage({
    destination: (req, file, callback) => {
        callback(null, 'assets');
    },
    filename: (req ,file, callback) => {
        const ext = path.extname(file.originalname);
        const basename = path.basename(file.originalname, ext);
        callback(null, basename + '-' + Date.now() + ext);
    }
});
const imgupload = multer({ storage });

router.get('/', listController.getListFirst);
router.get('/list/:idx', listController.getList);
router.get('/write', writeCotroller.writeForm);
router.post('/write', imgupload.single('image'), writeCotroller.writeData);
router.get('/read/:idx', readController.readData);
router.get('/update', updateController.updateForm);
router.post('/update', multer().none(), (req, res) => {
    updateController.updateData(req, res);
});
router.get('/delete', deleteController.deleteData);



module.exports = router;