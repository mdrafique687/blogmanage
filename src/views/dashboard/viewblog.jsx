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
  CFormSelect,
} from '@coreui/react';

const Viewblog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // <-- status filter state

  const fetchBlogs = async () => {
    try {
      const response = await axios.get('http://192.168.9.115:5000/api/getBlogs');
      setBlogs(response.data);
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
      const response = await axios.delete(`http://192.168.9.115:5000/api/deleteBlog/${id}`);
      if (response.status !== 200) {
        throw new Error('Failed to delete blog');
      }
      alert('Blog deleted successfully');
      fetchBlogs();
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-success';
      case 'drop':
        return 'bg-warning';
      case 'deactive':
        return 'bg-danger';
      default:
        return 'bg-secondary';
    }
  };

  // Filter blogs based on search term and status filter
  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.author.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || blog.publishStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardHeader>
            <strong>Blog List</strong>
            <strong> || </strong>
               <strong style={{color:"green"}}>   Total blogs: {filteredBlogs.length}</strong>
            <div className="d-grid gap-2 d-md-flex justify-content-md-end">
              <Link to="/dashboard/addblog">
                <CButton color="secondary" variant="outline" className="float-right">
                  Add Blog
                </CButton>
               
              </Link>
            </div>
          </CCardHeader>
          <CCardBody>
            {/* Filters */}
            <div className="d-flex mb-3 gap-3">
              <input
                type="text"
                className="form-control"
                placeholder="Search by title or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <CFormSelect
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="active">Active</option>
                <option value="drop">Drop</option>
                <option value="deactive">Deactive</option>
              </CFormSelect>
            
            </div>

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
                {filteredBlogs.map((blog, index) => (
                  <CTableRow key={blog._id}>
                    <CTableHeaderCell scope="row">{index + 1}</CTableHeaderCell>
                    <CTableDataCell>
                      <img
                        src={blog.thumbnail}
                        alt={blog.title}
                        style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                      />
                    </CTableDataCell>
                    <CTableDataCell>{blog.title}</CTableDataCell>
                    <CTableDataCell>{blog.author}</CTableDataCell>
                    <CTableDataCell>{blog.price}</CTableDataCell>
                    <CButton className={getStatusColor(blog.publishStatus)}>
                      {blog.publishStatus}
                    </CButton>
                    <CTableDataCell>
                      <Link to={`/dashboard/editblog/${blog._id}`}>
                        <CButton color="primary" size="sm">
                          Edit
                        </CButton>
                      </Link>
                      <CButton
                        color="danger"
                        size="sm"
                        className="ms-2"
                        onClick={() => handleDelete(blog._id)}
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
