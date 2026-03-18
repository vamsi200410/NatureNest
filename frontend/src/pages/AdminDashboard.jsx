import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { useStore } from '../store/useStore';

const AdminDashboard = () => {
    const { token } = useStore();
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);

    // New Product Form State
    const [editingProductId, setEditingProductId] = useState(null);
    const [newProduct, setNewProduct] = useState({ name: '', description: '', price: '', category: '', image_url: '' });
    const [imageFile, setImageFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef(null);

    // Tab State
    const [activeTab, setActiveTab] = useState('products'); // 'products', 'orders', 'queries'

    // Filters and Grouping State
    const [orderStatusFilter, setOrderStatusFilter] = useState('All');
    const [contactEmailFilter, setContactEmailFilter] = useState('');

    // Computed Values
    const filteredOrders = orders.filter(o => orderStatusFilter === 'All' || o.status === orderStatusFilter);
    const groupedOrders = filteredOrders.reduce((acc, order) => {
        if (!acc[order.user_email]) acc[order.user_email] = [];
        acc[order.user_email].push(order);
        return acc;
    }, {});

    const filteredContacts = contacts.filter(c => c.email.toLowerCase().includes(contactEmailFilter.toLowerCase()));

    const fetchData = async () => {
        try {
            const [prodRes, ordRes, contRes] = await Promise.all([
                axios.get(`${import.meta.env.VITE_API_URL}/products`),
                axios.get(`${import.meta.env.VITE_API_URL}/orders/admin/orders`, { headers: { Authorization: `Bearer ${token}` } }),
                axios.get(`${import.meta.env.VITE_API_URL}/contacts/admin`, { headers: { Authorization: `Bearer ${token}` } })
            ]);
            if (prodRes.data.success) setProducts(prodRes.data.products);
            if (ordRes.data.success) setOrders(ordRes.data.orders);
            if (contRes.data.success) setContacts(contRes.data.contacts);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleSubmitProduct = async (e) => {
        e.preventDefault();
        if (!editingProductId && !imageFile) return alert('Please select an image');

        setUploading(true);
        let imageUrl = newProduct.image_url;

        if (imageFile) {
            try {
                const formData = new FormData();
                formData.append('image', imageFile);
                const uploadRes = await axios.post(`${import.meta.env.VITE_API_URL}/products/upload`, formData, {
                    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' }
                });
                if (uploadRes.data.success) imageUrl = uploadRes.data.url;
            } catch (err) {
                alert('Image upload failed');
                setUploading(false);
                return;
            }
        }

        try {
            if (editingProductId) {
                await axios.put(`${import.meta.env.VITE_API_URL}/products/${editingProductId}`, { ...newProduct, image_url: imageUrl }, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            } else {
                await axios.post(`${import.meta.env.VITE_API_URL}/products`, { ...newProduct, image_url: imageUrl }, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            }
            cancelEdit();
            fetchData();
        } catch (err) {
            alert('Failed to save product');
        }
        setUploading(false);
    };

    const handleEditProduct = (product) => {
        setEditingProductId(product.id);
        setNewProduct({
            name: product.name,
            description: product.description,
            price: product.price,
            category: product.category,
            image_url: product.image_url
        });
        setImageFile(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const cancelEdit = () => {
        setEditingProductId(null);
        setNewProduct({ name: '', description: '', price: '', category: '', image_url: '' });
        setImageFile(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const updateOrderStatus = async (id, status) => {
        try {
            await axios.patch(`${import.meta.env.VITE_API_URL}/orders/admin/orders/${id}`, { status }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchData();
        } catch (err) {
            alert('Failed to update status');
        }
    };

    const deleteProduct = async (id) => {
        if (!window.confirm('Delete product?')) return;
        try {
            await axios.delete(`${import.meta.env.VITE_API_URL}/products/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchData();
        } catch (err) {
            alert('Failed to delete product');
        }
    };

    if (loading) return <div className="text-center py-20 text-green-800 font-bold">Loading dashboard...</div>;

    const navTabs = [
        { id: 'products', label: 'Manage Products', count: products.length },
        { id: 'orders', label: 'Manage Orders', count: orders.length },
        { id: 'queries', label: 'Customer Queries', count: contacts.length },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-12 pt-28">
            <h1 className="text-3xl font-extrabold text-green-900 mb-8">Admin Dashboard</h1>

            {/* Admin Navbar */}
            <div className="flex space-x-2 border-b-2 border-green-100 mb-8 overflow-x-auto pb-2">
                {navTabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-6 py-3 font-bold rounded-t-xl transition-colors whitespace-nowrap flex items-center gap-2 ${activeTab === tab.id
                            ? 'bg-green-800 text-white'
                            : 'bg-green-50 text-green-800 hover:bg-green-100'
                            }`}
                    >
                        {tab.label}
                        <span className={`text-xs px-2 py-0.5 rounded-full ${activeTab === tab.id ? 'bg-white text-green-900' : 'bg-green-200 text-green-900'
                            }`}>
                            {tab.count}
                        </span>
                    </button>
                ))}
            </div>

            <div className="w-full">

                {/* PRODUCTS TAB */}
                {activeTab === 'products' && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Add Product Form */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-green-50 lg:col-span-1 h-fit">
                            <h2 className="text-xl font-bold text-gray-900 mb-6 border-b border-green-50 pb-2">{editingProductId ? 'Edit Product' : 'Add New Product'}</h2>
                            <form onSubmit={handleSubmitProduct} className="space-y-4">
                                <input type="text" placeholder="Product Name" required value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} className="w-full px-4 py-2 rounded-xl border-2 border-green-100 focus:border-green-500 outline-none" />
                                <textarea placeholder="Description" rows="3" value={newProduct.description} onChange={e => setNewProduct({ ...newProduct, description: e.target.value })} className="w-full px-4 py-2 rounded-xl border-2 border-green-100 focus:border-green-500 outline-none" />
                                <div className="flex gap-4">
                                    <input type="number" placeholder="Price (₹)" required value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} className="w-1/2 px-4 py-2 rounded-xl border-2 border-green-100 focus:border-green-500 outline-none" />
                                    <input type="text" placeholder="Category" required value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })} className="w-1/2 px-4 py-2 rounded-xl border-2 border-green-100 focus:border-green-500 outline-none" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 mb-1">{editingProductId ? 'Upload new image (optional)' : 'Upload image (required)'}</p>
                                    <input type="file" accept="image/*" ref={fileInputRef} onChange={e => setImageFile(e.target.files[0])} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100" />
                                </div>

                                <div className="flex gap-2">
                                    <button type="submit" disabled={uploading} className={`flex-1 font-bold py-3 rounded-xl transition-all ${uploading ? 'bg-gray-300' : 'bg-green-800 text-white hover:bg-green-900'}`}>
                                        {uploading ? 'Saving...' : editingProductId ? 'Update Product' : 'Add Product'}
                                    </button>
                                    {editingProductId && (
                                        <button type="button" onClick={cancelEdit} className="px-4 py-3 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200">
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </form>
                        </div>

                        {/* Products List */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-2xl shadow-sm border border-green-50 overflow-hidden">
                                <table className="w-full text-left text-sm text-gray-600">
                                    <thead className="bg-green-50 text-green-900 font-bold">
                                        <tr>
                                            <th className="p-4">Image</th>
                                            <th className="p-4">Name</th>
                                            <th className="p-4">Price</th>
                                            <th className="p-4 text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {products.map(product => (
                                            <tr key={product.id} className="border-b border-gray-50 last:border-0">
                                                <td className="p-4"><img src={product.image_url} alt="img" className="w-10 h-10 object-cover rounded shadow-sm" /></td>
                                                <td className="p-4 font-semibold text-gray-900">{product.name}</td>
                                                <td className="p-4 text-green-700 font-bold">₹{product.price}</td>
                                                <td className="p-4 text-right whitespace-nowrap">
                                                    <button onClick={() => handleEditProduct(product)} className="text-blue-600 hover:text-blue-800 font-semibold px-2 mr-2">Edit</button>
                                                    <button onClick={() => deleteProduct(product.id)} className="text-red-500 hover:text-red-700 font-semibold px-2">Delete</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {/* ORDERS TAB */}
                {activeTab === 'orders' && (
                    <div className="space-y-6">
                        <div className="flex bg-white p-4 rounded-2xl shadow-sm border border-green-50 justify-between items-center mb-6">
                            <h2 className="font-bold text-gray-800">Filter Orders</h2>
                            <select
                                className="bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded outline-none p-2"
                                value={orderStatusFilter}
                                onChange={e => setOrderStatusFilter(e.target.value)}
                            >
                                <option value="All">All Statuses</option>
                                <option value="Pending">Pending</option>
                                <option value="Paid">Paid</option>
                                <option value="Shipped">Shipped</option>
                                <option value="Delivered">Delivered</option>
                            </select>
                        </div>

                        {Object.keys(groupedOrders).length === 0 ? (
                            <div className="bg-white p-8 text-center rounded-2xl text-gray-500 shadow-sm border border-green-50">No orders found to display.</div>
                        ) : (
                            Object.entries(groupedOrders).map(([email, userOrders]) => (
                                <div key={email} className="bg-white rounded-2xl shadow-sm border border-green-50 overflow-hidden mb-6">
                                    <div className="bg-green-50/50 p-4 border-b border-green-100 flex justify-between items-center">
                                        <h3 className="font-bold text-green-900">{email}</h3>
                                        <span className="text-sm font-semibold text-green-700 bg-white px-3 py-1 rounded-full border border-green-100">{userOrders.length} Order(s)</span>
                                    </div>
                                    <table className="w-full text-left text-sm text-gray-600">
                                        <thead className="bg-white text-gray-500 font-semibold border-b border-gray-100">
                                            <tr>
                                                <th className="p-4">Order ID & Date</th>
                                                <th className="p-4">Customer Name</th>
                                                <th className="p-4">Amount</th>
                                                <th className="p-4">Status</th>
                                                <th className="p-4 text-right">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {userOrders.map(order => (
                                                <tr key={order.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">
                                                    <td className="p-4">#{order.id}<br /><span className="text-xs text-gray-400">{new Date(order.created_at).toLocaleDateString()}</span></td>
                                                    <td className="p-4 text-gray-900 font-medium">{order.user_name}</td>
                                                    <td className="p-4 font-bold text-green-700">₹{order.total_amount}</td>
                                                    <td className="p-4">
                                                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${order.status === 'Paid' ? 'bg-green-100 text-green-800' : order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' : order.status === 'Delivered' ? 'bg-gray-100 text-gray-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                            {order.status}
                                                        </span>
                                                    </td>
                                                    <td className="p-4 text-right">
                                                        <select
                                                            className="bg-white border text-xs font-bold border-gray-200 text-gray-700 rounded outline-none p-1.5 focus:border-green-500"
                                                            value={order.status}
                                                            onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                                        >
                                                            <option value="Pending">Pending</option>
                                                            <option value="Paid">Paid</option>
                                                            <option value="Shipped">Shipped</option>
                                                            <option value="Delivered">Delivered</option>
                                                        </select>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ))
                        )}
                    </div>
                )}

                {/* QUERIES TAB */}
                {activeTab === 'queries' && (
                    <div className="space-y-6">
                        <div className="flex bg-white p-4 rounded-2xl shadow-sm border border-blue-50 justify-between items-center">
                            <h2 className="font-bold text-gray-800">Filter Queries</h2>
                            <input
                                type="text"
                                placeholder="Search by email..."
                                className="bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded outline-none px-4 py-2 w-64 focus:border-blue-400"
                                value={contactEmailFilter}
                                onChange={e => setContactEmailFilter(e.target.value)}
                            />
                        </div>
                        <div className="bg-white rounded-2xl shadow-sm border border-blue-50 overflow-hidden">
                            <table className="w-full text-left text-sm text-gray-600">
                                <thead className="bg-blue-50/50 text-blue-900 font-bold border-b border-blue-100">
                                    <tr>
                                        <th className="p-4">Date</th>
                                        <th className="p-4">Customer</th>
                                        <th className="p-4">Subject & Message</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredContacts.length > 0 ? filteredContacts.map(contact => (
                                        <tr key={contact.id} className="border-b border-gray-50 last:border-0 align-top hover:bg-gray-50/30">
                                            <td className="p-4 whitespace-nowrap"><span className="text-xs text-gray-500">{new Date(contact.created_at).toLocaleDateString()}</span></td>
                                            <td className="p-4">
                                                <div className="font-semibold text-gray-900">{contact.name}</div>
                                                <a href={`mailto:${contact.email}`} className="text-xs text-blue-600 hover:underline">{contact.email}</a>
                                            </td>
                                            <td className="p-4">
                                                <div className="font-bold text-gray-900 mb-1">{contact.subject || 'No Subject'}</div>
                                                <div className="text-gray-600 max-h-40 overflow-y-auto pr-2">{contact.message}</div>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td colSpan="3" className="p-8 text-center text-gray-500">No queries found matching the filter.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
