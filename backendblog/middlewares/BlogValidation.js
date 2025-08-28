const multer = require('multer');
const path = require('path');

// Set up Multer storage configuration for image uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // Folder where images will be saved
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); // Unique filename based on timestamp
  },
});

// Set file size and file type limits
const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // Limit file size to 5MB
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png|gif/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Error: Only image files are allowed!')); // File type not allowed
    }
  },
}).single('image');


//  if (!req.file) {

//   const uploadUpdatetime = multer({
//   storage: storage,
//   limits: { fileSize: 5 * 1024 * 1024 }, // Limit file size to 5MB
//   fileFilter: (req, file, cb) => {
//     const filetypes = /jpeg|jpg|png|gif/;
//     const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
//     const mimetype = filetypes.test(file.mimetype);

//     if (mimetype && extname) {
//       return cb(null, true);
//     } else {
//       cb(new Error('Error: Only image files are allowed!')); // File type not allowed
//     }
//   },
// }).single('image');
   
//   }


// Image validation middleware
const validateImage = (req, res, next) => {
  if (!req.file) {
    return res.status(400).json({ message: 'Blog image is required.' });
  }

  const file = req.file;

  // Multer's fileFilter already validates the file type and size, so no need for manual validation here.
  
  // If everything is okay, proceed to the next middleware
  next();
};

// Blog field validation middleware
const validateLoginField = (req, res, next) => {
    console.log(req.body);
  const { title, author, url, price, status, content } = req.body;

  // Validate blog fields
  if (!title) {
    return res.status(400).json({ message: 'Blog title is required.' });
  }
  if (!author) {
    return res.status(400).json({ message: 'Blog author is required.' });
  }
  if (!url) {
    return res.status(400).json({ message: 'Blog URL is required.' });
  }
  if (!price) {
    return res.status(400).json({ message: 'Blog price is required.' });
  }
  if (!status) {
    return res.status(400).json({ message: 'Blog status is required.' });
  }
  if (!content) {
    return res.status(400).json({ message: 'Blog content is required.' });
  }

  // If everything is valid, proceed to the next middleware
  next();
};

module.exports = { upload, validateImage, validateLoginField };
