import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CButton } from '@coreui/react';
import axios from 'axios';
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react';

const Viewblog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

   const fetchBlogs = async () => {
      try {
        const response = await axios.get('http://192.168.9.115:5000/api/getBlogs'); // Adjust your API endpoint as needed
        setBlogs(response.data); // Axios returns data as response.data
      } catch (err) {
        setError('Failed to fetch blogs');
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
   

    fetchBlogs();
  }, []);

  const handleDelete = async (id) => {
  const confirm = window.confirm('Are you sure you want to delete this blog?');
  if (!confirm) return;

  try {
    const response = await axios(`http://192.168.9.115:5000/api/deleteBlog/${id}`, {
      method: 'DELETE',
    });
    //console.log(response.statusText==='OK');
    if (!response.statusText==='OK') {
      throw new Error('Failed to delete blog');
    }

    alert('Blog deleted successfully');
    fetchBlogs();
    // Optionally refresh the list after deletion
  } catch (err) {
    alert(err.message);
  }
};


  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  // Function to determine the background color based on the blog's publishStatus
  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-success'; // Green for active
      case 'drop':
        return 'bg-warning'; // Yellow for drop
      case 'deactive':
        return 'bg-danger'; // Red for deactive
      default:
        return 'bg-secondary'; // Default gray color
    }
  };

  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardHeader>
            <strong>Blog List</strong>
            <div className="d-grid gap-2 d-md-flex justify-content-md-end">
              <Link to="/dashboard/addblog">
                <CButton color="secondary" variant="outline" className="float-right">
                  Add Blog
                </CButton>
              </Link>
            </div>
          </CCardHeader>
          <CCardBody>
            <CTable striped>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell scope="col">#</CTableHeaderCell>
                  <CTableHeaderCell scope="col">Image</CTableHeaderCell>
                  <CTableHeaderCell scope="col">Title</CTableHeaderCell>
                  <CTableHeaderCell scope="col">Author</CTableHeaderCell>
                  <CTableHeaderCell scope="col">Price</CTableHeaderCell>
                  <CTableHeaderCell scope="col">Status</CTableHeaderCell>
                  <CTableHeaderCell scope="col">Actions</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {blogs.map((blog, index) => (
                  <CTableRow key={blog._id}>
                    <CTableHeaderCell scope="row">{index + 1}</CTableHeaderCell>
                    {/* Display Image */}
                    <CTableDataCell>
                      <img
                        src={blog.thumbnail} // Adjust the URL to your backend image path
                        alt={blog.title}
                        style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                      />
                    </CTableDataCell>
                    <CTableDataCell>{blog.title}</CTableDataCell>
                    <CTableDataCell>{blog.author}</CTableDataCell>
                    <CTableDataCell>{blog.price}</CTableDataCell>
                    {/* Status with background color */}
                    <CButton className={'btn -',getStatusColor(blog.publishStatus)}>
                      {blog.publishStatus}
                    </CButton>
                    <CTableDataCell>
                      <Link to={`/dashboard/editblog/${blog._id}`}>
                        <CButton color="primary" size="sm">Edit</CButton>
                      </Link>
                      <CButton
                        color="danger"
                        size="sm"
                        className="ms-2"
                        onClick={() => handleDelete(blog._id)} // Replace blogId with the actual ID
                      >
                        Delete
                      </CButton>
                    </CTableDataCell>
                  </CTableRow>
                ))}
              </CTableBody>
            </CTable>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  );
};

export default Viewblog;
