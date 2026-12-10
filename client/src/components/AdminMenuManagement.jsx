  import React, { useState, useEffect } from 'react';
  import axios from 'axios';
  import './AdminMenuManagement.css';
  import editIcon from '../assets/write-message.png';
  import DeleteIcon from '../assets/delete.png';
  import { toast, ToastContainer } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';
  import { FaSearch } from "react-icons/fa";

  const AdminMenuManagement = () => {
    const [searchQuery, setSearchQuery] = useState('');

    const [deleteModal, setDeleteModal] = useState({
      visible: false,
      dishId: null,
    });
    const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

    const [deletingId, setDeletingId] = useState(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [menuItems, setMenuItems] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [newMenuItem, setNewMenuItem] = useState({
      name: '',
      description: '',
      price: '',
      cuisine: '',
      image: null,
      imagePreview: '',
      category: '',
      tags: [],
    });
    const [editIndex, setEditIndex] = useState(null);

    useEffect(() => {
      fetchMenuItems();
    }, []);

    const fetchMenuItems = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/menu');
        setMenuItems(res.data);
      } catch (err) {
        console.error('Error fetching menu items:', err);
      }
    };

    const handleInputChange = (e) => {
      const { name, value } = e.target;
      setNewMenuItem({ ...newMenuItem, [name]: value });
    };

    const handleImageChange = (e) => {
      const file = e.target.files[0];
      if (file) {
        setNewMenuItem({
          ...newMenuItem,
          image: file,
          imagePreview: URL.createObjectURL(file),
        });
      }
    };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("name", newMenuItem.name);
      formData.append("description", newMenuItem.description);
      formData.append("price", newMenuItem.price);
      formData.append("cuisine", newMenuItem.cuisine);
      formData.append("category", newMenuItem.category);
      formData.append("tags", JSON.stringify(newMenuItem.tags));
      if (newMenuItem.image) {
        formData.append("image", newMenuItem.image);
      }

      if (editIndex !== null) {
        const itemId = menuItems[editIndex]._id;
        await axios.put(`http://localhost:5000/api/menu/${itemId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Dish updated successfully ");
        fetchMenuItems();
      } else {
        const response = await axios.post("http://localhost:5000/api/menu", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setMenuItems([...menuItems, response.data]);
        toast.success("Dish added successfully ");
      }

      resetForm();
      setEditIndex(null);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

    const handleEdit = (index) => {
      setNewMenuItem({
        ...menuItems[index],
        image: null,
        imagePreview: menuItems[index].image
      });
      setEditIndex(index);
      setShowForm(true);
    };

    const handleDeleteDish = async (id) => {
      if (!id) return;
      try {
        const res = await axios.delete(`http://localhost:5000/api/menu/${id}`);
        if (res.status === 200) {
          setMenuItems(menuItems.filter((item) => item._id !== id));
          toast.success("Dish deleted successfully");
        } else {
          toast.error("Failed to delete dish");
        }
      } catch (err) {
        console.error("Delete error:", err);
        toast.error("Something went wrong");
      }
    };
  const filteredItems = menuItems.filter((item) => {
    const query = searchQuery.toLowerCase();
    return (
      item.name.toLowerCase().includes(query) ||
      item.cuisine.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      (item.tags && item.tags.some(tag => tag.toLowerCase().includes(query)))
    );
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);


    return (
      <div className="admin-menu-management">
        <div className="menu-header">

          <h2>Menu Management</h2>
          <button className="add-dish-btn" onClick={() => { setShowForm(true); setEditIndex(null); }}>
            + Add New Dish
          </button>
  </div>
  <div className="search-wrapper">
    <input
      className="search-box1"
      type="text"
      placeholder="Search by name, cuisine, or category..."
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
    />
    <FaSearch className="search-icon" />
  </div>


        {showForm && (
          <div className="modal-overlay">
            <div className="modal">
              <button className="modal-close-btn" onClick={() => setShowForm(false)}>×</button>
  <form className="admin-menu-form" onSubmit={handleSubmit} encType="multipart/form-data">
                <h3 className="form-title">{editIndex !== null ? 'Edit Dish' : 'Add New Dish'}</h3>
                <div className="form-group">
                  <label>Upload Dish Image</label>
                  <input  className='field-box1' type="file" accept="image/*" onChange={handleImageChange} />
  {newMenuItem.imagePreview && (
    <img
      src={newMenuItem.imagePreview?.startsWith('http') || newMenuItem.imagePreview?.startsWith('blob:')
        ? newMenuItem.imagePreview
        : `/${newMenuItem.imagePreview}`}
      alt="Preview"
      className="image-preview"
    />
  )}
                </div>
                <div className="form-group">
                  <label>Food Name</label>
                  <input className='field-box1' type="text" name="name" value={newMenuItem.name} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea className='field-box1' name="description" value={newMenuItem.description} onChange={handleInputChange}></textarea>
                </div>
                <div className="form-group">
                  <label>Price ($)</label>
                  <input className='field-box1' type="number" name="price" value={newMenuItem.price} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                  <label>Cuisine</label>
                  <input className='field-box1' type="text" name="cuisine" value={newMenuItem.cuisine} onChange={handleInputChange} />
                </div>
                <div className="form-group">
                  <label >Category</label>
                  <select className='field-box1'value={newMenuItem.category} onChange={(e) => setNewMenuItem({ ...newMenuItem, category: e.target.value })}>
                    <option value="" >Select Category</option>
                    <option value="Appetizer">Starter</option>
                    <option value="Main course">Main Course</option>
                    <option value="Dessert">Dessert</option>
                    <option value="Beverage">Beverage</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Tags</label>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
                    {['vegetarian', 'non-vegetarian', 'spicy', 'gluten-free'].map((tag) => (
                      <label key={tag} style={{ display: "flex", alignItems: "center" }}>
                        <input
                          type="checkbox"
                          checked={newMenuItem.tags.includes(tag)}
                          onChange={(e) => {
                            const updatedTags = e.target.checked
                              ? [...newMenuItem.tags, tag]
                              : newMenuItem.tags.filter((t) => t !== tag);
                            setNewMenuItem({ ...newMenuItem, tags: updatedTags });
                          }}
                          style={{ marginRight: "6px" }}
                        />
                        {tag}
                      </label>
                    ))}
                  </div>
                </div>
                <button type="submit" className="submit-btn">
                  {editIndex !== null ? 'Update Dish' : 'Add Dish'}
                </button>
              </form>
            </div>
          </div>
        )}

        {menuItems.length === 0 && !showForm ? (
          <p className="empty1-text">No menu items yet. <br></br><br />Click "Add New Dish" to create your first menu item.</p>
        ) : (
          <div className="menu-table">
            <table>
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Price</th>
                  <th>Cuisine</th>
                  <th>Category</th>
                  <th>Tags</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
  {currentItems.map((item, index) => (
    <tr key={item._id}>
  <td>
  <img
    src={
      item.image?.startsWith("images/")
        ? `/${item.image}` 
        : item.image 
    }
    alt={item.name}
    className="thumb"
    style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "8px" }}
  />
  </td>
      <td>{item.name}</td>
      <td>{item.description}</td>
      <td>{item.price}</td>
      <td>{item.cuisine}</td>
      <td>{item.category || '-'}</td>
      <td>{item.tags?.length > 0 ? item.tags.join(', ') : '-'}</td>
      <td>
        <button className='food-btn' onClick={() => handleEdit(index + indexOfFirstItem)} style={{ marginRight: '10px' }}>
          <img src={editIcon} alt="Edit" style={{ width: "25px", height: "25px" }} />
        </button>
        <button className='food-btn' onClick={() => {
          setDeletingId(item._id);
          setShowDeleteConfirm(true);
        }}>
          <img src={DeleteIcon} alt="Delete" style={{ width: "22px", height: "22px" }} />
        </button>
      </td>
    </tr>
  ))}
              </tbody>
            </table>
  <div className="pagination-controls">
    <button className='page1'
      onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))} 
      disabled={currentPage === 1}
    >
      Prev
    </button>
    <span style={{fontFamily:"serif",color:"black",fontSize:"15px",fontWeight:"lighter"
    }}> {currentPage}  out of {totalPages}</span>
    <button className='page'
      onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))} 
      disabled={currentPage === totalPages}
    >
      Next 
    </button>
  </div>

            {showDeleteConfirm && (
              <div className="delete-modal-overlay">
                <div className="delete1-modal">
                  <p style={{fontSize:"21px"}}>Are you sure you want to delete this dish?</p>
                  <div className="modal-actions">
                    <button
                      className="confirm1-btn"
                      onClick={() => {
                        handleDeleteDish(deletingId);
                        setShowDeleteConfirm(false);
                      }}>
                      Yes, Delete
                    </button>
                    <button
                      className="cancel1-btn"
                      onClick={() => setShowDeleteConfirm(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  export default AdminMenuManagement;