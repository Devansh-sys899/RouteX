const express = require('express');
const multer = require('multer');
const path = require('path');
const {fetchDocuments,uploadZip} = require('../controllers/documentControllers');

const router = express.Router();

const storage = multer.diskStorage({
    destination : (req,file,cb) => {
        const uploadPath = path.join(__dirname, '../uploads');
        cb(null, uploadPath);
    },
    filename : (req,file,cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
})

const upload = new multer({
    storage : storage,
    limits : {fileSize : 10 * 1024 * 1024 },
    fileFilter : (req,file,cb) => {
        if(file.mimetype === 'application/zip') {
            cb(null, true);
        } else {
            cb(new Error('Only Zip are allowed'));
        }
    }
})

router.get("/documents", fetchDocuments);
router.post('/upload-zip', upload.single('file'), uploadZip);

module.exports = router;