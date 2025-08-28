import React, { useContext, useState } from 'react';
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

const Addblog = () => {
  const { ckadmin } = useContext(AuthContext);

  // State for form inputs
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [url, setUrl] = useState('');
  const [price, setPrice] = useState('');
  const [status, setStatus] = useState('active');
  const [editorData, setEditorData] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [errors, setErrors] = useState({}); // <-- error messages state

  const addby = ckadmin;

  const validate = () => {
    const newErrors = {};
    if (!title.trim()) newErrors.title = 'Title is required';
    if (!author.trim()) newErrors.author = 'Author is required';
    if (!editorData.trim()) newErrors.content = 'Content is required';
    if (!price) newErrors.price = 'price is required';
     if (!url.trim()) newErrors.url = 'Url is required';
     if (!imageFile) newErrors.imageFile = 'Image is required';
    // You can add more validations here if needed
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({}); // Clear errors if validation passed

    const formData = new FormData();
    formData.append('title', title);
    formData.append('author', author);
    formData.append('url', url);
    formData.append('price', price);
    formData.append('status', status);
    formData.append('content', editorData);
    formData.append('addby', addby);
    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      const response = await fetch('http://192.168.9.115:5000/api/create', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to add blog');
      }

      const result = await response.json();
      alert('Blog added successfully!');

      // Reset form
      setTitle('');
      setAuthor('');
      setUrl('');
      setPrice('');
      setStatus('active');
      setEditorData('');
      setImageFile(null);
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
        {errors.price && (
        <div style={{ color: 'red', marginBottom: '10px' }}>{errors.price}</div>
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
      </CInputGroup>
         {errors.imageFile && (
        <div style={{ color: 'red', marginBottom: '10px' }}>{errors.imageFile}</div>
      )}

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
        Add Blog
      </CButton>
    </form>
  );
};

export default Addblog;
