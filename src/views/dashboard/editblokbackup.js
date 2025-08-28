import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import {
  CFormInput,
  CFormLabel,
  CInputGroup,
  CInputGroupText,
  CFormSelect,
  CButton,
} from '@coreui/react';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

const EditBlog = () => {
  const { ckadmin } = useContext(AuthContext);
  const { id } = useParams(); // Get blog ID from the URL params
  const navigate = useNavigate(); // Initialize useNavigate for redirection

  // State for form inputs
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [url, setUrl] = useState('');
  const [price, setPrice] = useState('');
  const [status, setStatus] = useState('active');
  const [editorData, setEditorData] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [currentThumbnail, setCurrentThumbnail] = useState('');
  const addby = ckadmin;

  useEffect(() => {
    // Fetch blog details when the component mounts
    const fetchBlog = async () => {
      try {
        const response = await fetch(`http://192.168.9.115:5000/api/getBlog/${id}`);
        if (!response.ok) {
          throw new Error('Failed to fetch blog');
        }

        const blog = await response.json();
        // Set form values to the blog data
        setTitle(blog.title);
        setAuthor(blog.author);
        setUrl(blog.url);
        setPrice(blog.price);
        setStatus(blog.publishStatus);
        setEditorData(blog.content);
        setCurrentThumbnail(blog.thumbnail); // Store the current thumbnail URL
      } catch (error) {
        alert(error.message);
      }
    };

    fetchBlog();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !author || !editorData) {
      alert('Please fill in title, author, and content.');
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('author', author);
    formData.append('url', url);
    formData.append('price', price);
    formData.append('status', status);
    formData.append('content', editorData);
    formData.append('addby', addby);

    // Send the current thumbnail (if no new image is uploaded)
    formData.append('currentThumbnail', currentThumbnail);

    // If a new image is selected, append it to the form data
    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      const response = await fetch(`http://192.168.9.115:5000/api/updateBlogs/${id}`, {
        method: 'PUT',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to update blog');
      }

      const result = await response.json();
      alert('Blog updated successfully!');
      navigate('/dashboard/viewblog'); // Redirect after update
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} encType="multipart/form-data">
      <CFormLabel htmlFor="title">Title</CFormLabel>
      <CInputGroup className="mb-3">
        <CFormInput
          id="title"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </CInputGroup>

      <CFormLabel htmlFor="author">Author</CFormLabel>
      <CInputGroup className="mb-3">
        <CFormInput
          id="author"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />
      </CInputGroup>

      <CFormLabel htmlFor="url">URL</CFormLabel>
      <CInputGroup className="mb-3">
        <CFormInput
          id="url"
          placeholder="URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
      </CInputGroup>

      <CFormLabel htmlFor="price">Price</CFormLabel>
      <CInputGroup className="mb-3">
        <CInputGroupText>$</CInputGroupText>
        <CFormInput
          id="price"
          type="number"
          min="0"
          step="0.01"
          placeholder="Amount"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <CInputGroupText>.00</CInputGroupText>
      </CInputGroup>

      <CFormLabel htmlFor="status">Status</CFormLabel>
      <CInputGroup className="mb-3">
        <CFormSelect
          id="status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="active">Active</option>
          <option value="drop">Drop</option>
          <option value="deactive">De-Active</option>
        </CFormSelect>
      </CInputGroup>

      <CFormLabel htmlFor="image">Upload Image</CFormLabel>
      <CInputGroup className="mb-3">
        <CFormInput
          id="image"
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
        />
        {/* If there's already a thumbnail, display it */}
        {currentThumbnail && <img src={currentThumbnail} alt="Current Thumbnail" style={{ width: '100px', marginTop: '10px' }} />}
      </CInputGroup>

      <CFormLabel>Blog Content</CFormLabel>
      <div className="mb-3">
        <CKEditor
          editor={ClassicEditor}
          data={editorData}
          onReady={(editor) => {
            editor.ui.view.editable.element.style.height = '300px';
          }}
          onChange={(event, editor) => {
            const data = editor.getData();
            setEditorData(data);
          }}
        />
      </div>

      <CButton type="submit" color="primary">
        Update Blog
      </CButton>
    </form>
  );
};

export default EditBlog;
