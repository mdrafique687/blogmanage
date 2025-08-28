const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { upload, validateImage, validateLoginField } = require('../middlewares/BlogValidation');
const {updateValidateBlogFields } = require('../middlewares/updateValidation');
const { createBlog, getBlogs,getsingleBlog,updateBlog,Deletblog } = require('../controllers/blogController');

// Define multer storage inline or import from elsewhere
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  },
});
const uploadImage = multer({ storage });

router.post('/create',
  upload,                  // Handles file upload
  validateImage,           // Validates the uploaded image
  validateLoginField,      // Validates the blog fields
  createBlog               // Controller function to create the blog
);
router.get('/getBlogs',getBlogs);
router.get('/getBlog/:id',getsingleBlog);
router.put(
  '/updateBlogs/:id',
  uploadImage.single('image'),        // ✅ Handles multipart/form-data
  updateValidateBlogFields,          // ✅ Now req.body will be populated
  updateBlog
);
router.delete('/deleteBlog/:id',Deletblog)



module.exports = router;

