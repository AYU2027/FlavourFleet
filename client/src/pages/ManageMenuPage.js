import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useRestaurantAuth } from '../context/RestaurantAuthContext';
import Alert from '../components/Alert';
import RestaurantSidebar from '../components/RestaurantSidebar';

const ManageMenuPage = () => {
  // --- STATE DECLARATIONS (FIX) ---
  // All state variables must be declared here at the top of the component.
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '', price: '', category: '', imageUrl: '' });
  const [ideaQuery, setIdeaQuery] = useState('');
  const [dishIdeas, setDishIdeas] = useState([]);
  const [ideaLoading, setIdeaLoading] = useState(false);
  
  // --- CONTEXT HOOKS (FIX) ---
  // We need to get the 'token' from our auth context.
  const { restaurantUser, token } = useRestaurantAuth();

  const fetchMenu = useCallback(async () => {
    try {
      const response = await axios.get(`/api/restaurants/${restaurantUser.restaurantId}`);
      setMenuItems(response.data.menu);
    } catch (err) {
      setError('Could not fetch menu.');
    } finally {
      setLoading(false);
    }
  }, [restaurantUser.restaurantId]);

  useEffect(() => {
    if (restaurantUser) {
      fetchMenu();
    }
  }, [restaurantUser, fetchMenu]);

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleAddItem = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const newItemData = { ...formData, price: parseFloat(formData.price) };
      await axios.post('/api/restaurant-dashboard/menu', newItemData, config);
      setFormData({ name: '', description: '', price: '', category: '', imageUrl: '' });
      fetchMenu();
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to add item.');
    }
  };

  const handleDeleteItem = async (itemId) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        const config = { headers: { Authorization: `Bearer ${token}` } };
        await axios.delete(`/api/restaurant-dashboard/menu/${itemId}`, config);
        fetchMenu();
      } catch (err) {
        setError(err.response?.data?.msg || 'Failed to delete item.');
      }
    }
  };
  
  const handleFetchIdeas = async (e) => {
    e.preventDefault();
    setIdeaLoading(true);
    setError(null);
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const { data } = await axios.get(`/api/restaurant-dashboard/menu/ideas?query=${ideaQuery}`, config);
      setDishIdeas(data);
    } catch (err) {
      setError('Could not fetch dish ideas.');
    } finally {
      setIdeaLoading(false);
    }
  };

  const handleImportIdea = (idea) => {
    setFormData({
      name: idea.name,
      description: idea.description,
      imageUrl: idea.imageUrl,
      price: '',
      category: ideaQuery,
    });
  };

  if (loading) return <p>Loading menu...</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      <div className="md:col-span-1">
        <RestaurantSidebar />
      </div>
      <div className="md:col-span-3">
        <h1 className="text-3xl font-bold mb-6">Manage Menu</h1>
        {error && <Alert message={error} type="error" />}

        {/* --- Smart Menu Import --- */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-bold mb-4">Import Menu Ideas</h2>
          <form onSubmit={handleFetchIdeas} className="flex gap-2">
            <input 
              type="text" 
              value={ideaQuery} 
              onChange={(e) => setIdeaQuery(e.target.value)} 
              placeholder="e.g., Pizza, Pasta, Tacos..."
              className="flex-grow px-4 py-2 border rounded-lg"
            />
            <button type="submit" disabled={ideaLoading} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg disabled:bg-gray-400">
              {ideaLoading ? 'Searching...' : 'Find Dishes'}
            </button>
          </form>
          {dishIdeas.length > 0 && (
            <div className="mt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-h-96 overflow-y-auto">
              {dishIdeas.map(idea => (
                <div key={idea.id} className="border rounded-lg p-2 text-center flex flex-col justify-between">
                  <img src={idea.imageUrl} alt={idea.name} className="w-full h-24 object-cover rounded-md mb-2"/>
                  <p className="text-sm font-semibold flex-grow">{idea.name}</p>
                  <button onClick={() => handleImportIdea(idea)} className="text-xs mt-2 text-indigo-600 hover:underline">Import</button>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {/* --- Add New Item Form --- */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-bold mb-4">Add New Menu Item</h2>
          <form onSubmit={handleAddItem} className="space-y-4">
            <input type="text" placeholder="Item Name" name="name" value={formData.name} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg" />
            <textarea placeholder="Description" name="description" value={formData.description} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg" />
            <input type="number" step="0.01" placeholder="Price" name="price" value={formData.price} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg" />
            <input type="text" placeholder="Category" name="category" value={formData.category} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg" />
            <input type="text" placeholder="Image URL" name="imageUrl" value={formData.imageUrl} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg" />
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg">Add Item</button>
          </form>
        </div>

        {/* --- Current Menu List --- */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">Current Menu</h2>
          <div className="space-y-4">
            {menuItems.map(item => (
              <div key={item._id} className="flex items-center justify-between border-b pb-4">
                <div className="flex items-center gap-4">
                  <img src={item.imageUrl} alt={item.name} className="w-16 h-16 rounded-md object-cover"/>
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-gray-600 text-sm">${item.price.toFixed(2)}</p>
                  </div>
                </div>
                <div className="space-x-2">
                  <button className="text-gray-400 cursor-not-allowed">Edit</button>
                  <button onClick={() => handleDeleteItem(item._id)} className="text-red-500 hover:text-red-700">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageMenuPage;