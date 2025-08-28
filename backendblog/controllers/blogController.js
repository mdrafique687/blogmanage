const Blog = require('../models/BlogModel')
const multer = require('multer');
const path = require('path');
const fs = require('fs');
exports.createBlog = async (req, res) => {
  try {
  
      const { title, author, content,url, status, addby } = req.body;
   
    // Handle image upload (check if the file exists)
    var thumbnail = '';
    if (req.file) {
      thumbnail = 'http://192.168.9.115:5000/uploads/' + req.file.filename ;
         // thumbnail = req.file ? req.file.originalname : '';
    }
    const newBlog = new Blog({
      title :title,
      author:author,
      content:content,
      url:url,
      addBy : addby, 
      publishStatus: status || 'deactive',
      thumbnail :thumbnail,
    });

    // Save the blog post in the database
    await newBlog.save();

    res.status(201).json({
      message: 'Blog created successfully!',
      blog: newBlog,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error creating blog', error: err.message });
  }
};

// Get all blogs (optionally with filters)
exports.getBlogs = async (req, res) => {
  try {
      const blogs =await Blog.find();
    // const blogs = await Blog.find()
    //   .populate('addBy', 'username')  // Populate user data (optional)
    //   .sort({ createdAt: -1 });       // Sort by creation date descending
    res.status(200).json(blogs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching blogs', error: err.message });
  }
};

exports.getsingleBlog = async (req, res) => {
  try {
       const { id } = req.params;
      const blogs =await Blog.findOne({ _id:id });
    // const blogs = await Blog.find()
    //   .populate('addBy', 'username')  // Populate user data (optional)
    //   .sort({ createdAt: -1 });       // Sort by creation date descending
    res.status(200).json(blogs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching blogs', error: err.message });
  }
};


exports.updateBlog = async (req, res) =>
   {
    console.log('Request Body:', req.body);
      const { title, author, content, url, price, status, addby, currentThumbnail } = req.body;
      const id = req.params.id;
      var thumbnailPath = currentThumbnail;
      // If a new image was uploaded, replace the thumbnail path
      if (req.file) {
    thumbnailPath = `http://192.168.9.115:5000/uploads/${req.file.filename}`; // or whatever path you're using
      }
  try {
    // Update blog logic (adjust based on your DB)
    const updated = await Blog.findByIdAndUpdate(id, {
      title,
      author,
      content,
      url,
      price,
      publishStatus: status,
      addby,
      thumbnail: thumbnailPath,
    });

    if (!updated) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    res.json({ message: 'Blog updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
 
};


exports.Deletblog = async (req, res) => {
  try {
    const _id = req.params.id;

    // Check if the blog exists
    const blog = await Blog.findById(_id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    // Delete the blog
    await Blog.findByIdAndDelete(_id);

    res.status(200).json({ message: 'Blog deleted successfully' });
  } catch (error) {
    console.error('Error deleting blog:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};








