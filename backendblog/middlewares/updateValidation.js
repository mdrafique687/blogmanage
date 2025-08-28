//const multer = require('multer');
const path = require('path');
const updateValidateBlogFields = (req, res, next) => {
  const { title, author, content, url, price, status, addby, currentThumbnail } = req.body;

  if (!title) {
    return res.status(400).json({
      message: 'Missing required fields titile.'
    });
  }
    if ( !author ) {
    return res.status(400).json({
      message: 'Missing required fields author.'
    });
  }
   if (!content) {
    return res.status(400).json({
      message: 'Missing required fields content.'
    });
  }
  if (!url) {
    return res.status(400).json({
      message: 'Missing required fields url.'
    });
  }

   if ( !price) {
    return res.status(400).json({
      message: 'Missing required fields price.'
    });
  }
  if (!status) {
    return res.status(400).json({
      message: 'Missing required fields status.'
    });
  }
  if (!addby) {
    return res.status(400).json({
      message: 'Missing required fields addby.'
    });
  }
  next();
};

module.exports = { updateValidateBlogFields };
