import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AddAuctionForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    auctionDate: '',
    lotReferenceNumber: '',
    auctionPeriod: '',
    lotNumber: '',
    productionDate: '',
    pieceTitle: '',
    estimatePrice: '',
    dimensions: '',
    framed: '',
    artist: '',
    lotDescription: '',
    categoryID: '',
  });

  const [image, setImage] = useState(null);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    axios.get('http://localhost:8080/categories')
      .then((res) => setCategories(res.data))
      .catch((err) => {
        console.error('Error fetching categories:', err);
        setError('Failed to load categories.');
      });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });
    if (image) data.append('image', image);

    try {
      await axios.post('http://localhost:8080/auctions', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setSuccess('Auction created successfully!');
      setFormData({
        title: '',
        location: '',
        auctionDate: '',
        lotReferenceNumber: '',
        auctionPeriod: '',
        lotNumber: '',
        productionDate: '',
        pieceTitle: '',
        estimatePrice: '',
        dimensions: '',
        framed: '',
        artist: '',
        lotDescription: '',
        categoryID: '',
      });
      setImage(null);
    } catch (err) {
      console.error('Error during auction creation:', err.response);
      setError(`Failed to create auction: ${err.response?.data?.error || err.message}`);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-white p-6 shadow-md rounded-md mt-10 space-y-4">
      <h2 className="text-2xl font-bold mb-4 text-center">Create Auction</h2>

      {error && <p className="text-red-600 text-sm">{error}</p>}
      {success && <p className="text-green-600 text-sm">{success}</p>}

      {[
        { name: 'title', label: 'Auction Title' },
        { name: 'location', label: 'Auction Location' },
        { name: 'lotReferenceNumber', label: 'Lot Reference Number' },
        { name: 'auctionPeriod', label: 'Auction Period' },
        { name: 'lotNumber', label: 'Lot Number' },
        { name: 'pieceTitle', label: 'Piece Title' },
        { name: 'estimatePrice', label: 'Estimate Price' },
        { name: 'dimensions', label: 'Dimensions' },
        { name: 'framed', label: 'Framed' },
        { name: 'artist', label: 'Artist' },
      ].map(({ name, label }) => (
        <input
          key={name}
          type="text"
          name={name}
          value={formData[name]}
          onChange={(e) => setFormData({ ...formData, [name]: e.target.value })}
          placeholder={label}
          className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          required={name === 'title' || name === 'location'}
        />
      ))}

      <input
        type="date"
        name="auctionDate"
        value={formData.auctionDate}
        min={today}
        onChange={(e) => setFormData({ ...formData, auctionDate: e.target.value })}
        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        required
      />

      <input
        type="date"
        name="productionDate"
        value={formData.productionDate}
        onChange={(e) => setFormData({ ...formData, productionDate: e.target.value })}
        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <textarea
        name="lotDescription"
        value={formData.lotDescription}
        onChange={(e) => setFormData({ ...formData, lotDescription: e.target.value })}
        placeholder="Lot Description"
        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <select
        name="categoryID"
        value={formData.categoryID}
        onChange={(e) => setFormData({ ...formData, categoryID: e.target.value })}
        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        required
      >
        <option value="">Select Category</option>
        {categories.map((cat) => (
          <option key={cat.catID} value={cat.catID}>{cat.name}</option>
        ))}
      </select>

      <input
        type="file"
        name="image"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
        className="w-full px-2 py-1"
      />

      <button
        type="submit"
        className="w-full bg-blue-600 text-white font-medium py-2 rounded-md hover:bg-blue-700 transition"
      >
        Create Auction
      </button>
    </form>
  );
};

export default AddAuctionForm;
