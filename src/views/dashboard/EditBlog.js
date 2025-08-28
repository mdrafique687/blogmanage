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
  const { id } = useParams();
  const navigate = useNavigate();

  // State for form inputs
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [url, setUrl] = useState('');
  const [price, setPrice] = useState('');
  const [status, setStatus] = useState('active');
  const [editorData, setEditorData] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [currentThumbnail, setCurrentThumbnail] = useState('');
  
  // Errors state
  const [errors, setErrors] = useState({});

  const addby = ckadmin;

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await fetch(`http://192.168.9.115:5000/api/getBlog/${id}`);
        if (!response.ok) {
          throw new Error('Failed to fetch blog');
        }

        const blog = await response.json();
        setTitle(blog.title);
        setAuthor(blog.author);
        setUrl(blog.url);
        setPrice(blog.price);
        setStatus(blog.publishStatus);
        setEditorData(blog.content);
        setCurrentThumbnail(blog.thumbnail);
      } catch (error) {
        alert(error.message);
      }
    };

    fetchBlog();
  }, [id]);

  // Validation function
  const validate = () => {
    const newErrors = {};
    if (!title.trim()) newErrors.title = 'Title is required';
    if (!author.trim()) newErrors.author = 'Author is required';
    if (!editorData.trim()) newErrors.content = 'Content is required';
    if (!price.trim()) newErrors.pirce ='Price is required';
   if (!url) newErrors.url = 'URL is required';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});

    const formData = new FormData();
    formData.append('title', title);
    formData.append('author', author);
    formData.append('url', url);
    formData.append('price', price);
    formData.append('status', status);
    formData.append('content', editorData);
    formData.append('addby', addby);
    formData.append('currentThumbnail', currentThumbnail);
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
      navigate('/dashboard/viewblog');
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} encType="multipart/form-data">
      <CFormLabel htmlFor="title">Title</CFormLabel>
      <CInputGroup className="mb-1">
        <CFormInput
          id="title"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-describedby="titleError"
        />
      </CInputGroup>
      {errors.title && (
        <div id="titleError" style={{ color: 'red', marginBottom: '10px' }}>
          {errors.title}
        </div>
      )}

      <CFormLabel htmlFor="author">Author</CFormLabel>
      <CInputGroup className="mb-1">
        <CFormInput
          id="author"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          aria-describedby="authorError"
        />
      </CInputGroup>
      {errors.author && (
        <div id="authorError" style={{ color: 'red', marginBottom: '10px' }}>
          {errors.author}
        </div>
      )}

      <CFormLabel htmlFor="url">URL</CFormLabel>
      <CInputGroup className="mb-3">
        <CFormInput
          id="url"
          placeholder="URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
      </CInputGroup>
      {errors.url && (
        <div style={{ color: 'red', marginBottom: '10px' }}>{errors.url}</div>
      )}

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
       {errors.pirce && (
        <div style={{ color: 'red', marginBottom: '10px' }}>{errors.pirce}</div>
      )}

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
        {currentThumbnail && (
          <img
            src={currentThumbnail}
            alt="Current Thumbnail"
            style={{ width: '100px', marginTop: '10px' }}
          />
        )}
      </CInputGroup>

      <CFormLabel>Blog Content</CFormLabel>
      <div className="mb-1">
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
      {errors.content && (
        <div style={{ color: 'red', marginBottom: '10px' }}>{errors.content}</div>
      )}

      <CButton type="submit" color="primary">
        Update Blog
      </CButton>
    </form>
  );
};

export default EditBlog;
