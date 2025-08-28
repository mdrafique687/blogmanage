const mongoose = require('mongoose');
const { Schema } = mongoose;

const blogSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    author: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String, // CKEditor HTML content
      required: true,
    },
    url: {
      type: [String], // Optional array of tags or URLs
      default: [],
    },
    price: {
      type: String, // Price or another string-based field
      default: '',
    },
    thumbnail: {
      type: String, // Image URL or path for the blog's thumbnail
      default: '',
    },
    publishStatus: {
      type: String,
      enum: ['active', 'drop', 'deactive'], // Enum for publish status
      default: 'deactive',
    },
    addBy: {
      type: String,  // assuming `addBy` stores user ID as a string
      required: true, // Marking it as required
    },
  },
  {
    timestamps: true, // Automatically manage createdAt and updatedAt
  }
);

module.exports = mongoose.model('Blog', blogSchema);
