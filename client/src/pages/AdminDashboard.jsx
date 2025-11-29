import { useState, useEffect } from 'react';
import { getCanteens, createCanteen, updateCanteen, deleteCanteen, registerOwner } from '../utils/api';
import Navbar from '../components/Navbar';

const AdminDashboard = () => {
  const [canteens, setCanteens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCanteenModal, setShowCanteenModal] = useState(false);
  const [showOwnerModal, setShowOwnerModal] = useState(false);
  const [editingCanteen, setEditingCanteen] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [canteenFormData, setCanteenFormData] = useState({
    name: '',
    location: '',
    description: '',
    image: '',
    openTime: '',
    closeTime: '',
    upiId: ''
  });
  const [ownerFormData, setOwnerFormData] = useState({
    name: '',
    email: '',
    password: '',
    canteenId: ''
  });

  useEffect(() => {
    fetchCanteens();
  }, []);

  const fetchCanteens = async () => {
    try {
      const response = await getCanteens();
      setCanteens(response.data);
    } catch (error) {
      console.error('Failed to fetch canteens:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCanteenSubmit = async (e) => {
    e.preventDefault();
    try {
      setUploading(true);

      if (editingCanteen) {
        await updateCanteen(editingCanteen.id, canteenFormData);
        alert('Canteen updated successfully!');
      } else {
        await createCanteen(canteenFormData);
        alert('Canteen created successfully!');
      }
      fetchCanteens();
      handleCloseCanteenModal();
    } catch (error) {
      alert('Failed to save canteen: ' + (error.response?.data?.message || error.message));
    } finally {
      setUploading(false);
    }
  };

  const handleOwnerSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerOwner(ownerFormData);
      alert('Canteen owner registered successfully!');
      handleCloseOwnerModal();
    } catch (error) {
      alert('Failed to register owner: ' + (error.response?.data?.message || error.message));
    }
  };

  const handleEditCanteen = (canteen) => {
    setEditingCanteen(canteen);
    setCanteenFormData({
      name: canteen.name,
      location: canteen.location,
      description: canteen.description || '',
      image: canteen.image || '',
      openTime: canteen.openTime || '',
      closeTime: canteen.closeTime || '',
      upiId: canteen.upiId || ''
    });
    setShowCanteenModal(true);
  };

  const handleDeleteCanteen = async (id) => {
    if (confirm('Are you sure you want to delete this canteen? This action cannot be undone.')) {
      try {
        await deleteCanteen(id);
        alert('Canteen deleted successfully!');
        fetchCanteens();
      } catch (error) {
        alert('Failed to delete canteen: ' + (error.response?.data?.message || error.message));
      }
    }
  };

  const handleCloseCanteenModal = () => {
    setShowCanteenModal(false);
    setEditingCanteen(null);
    setCanteenFormData({
      name: '',
      location: '',
      description: '',
      image: '',
      openTime: '',
      closeTime: '',
      upiId: ''
    });
  };

  const handleCloseOwnerModal = () => {
    setShowOwnerModal(false);
    setOwnerFormData({
      name: '',
      email: '',
      password: '',
      canteenId: ''
    });
  };

  const handleRegisterOwner = (canteenId) => {
    setOwnerFormData({ ...ownerFormData, canteenId });
    setShowOwnerModal(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Admin Dashboard</h1>
            <p className="text-gray-600 mt-2">Manage all canteens across campus</p>
          </div>
          <button
            onClick={() => setShowCanteenModal(true)}
            className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add New Canteen
            </span>
          </button>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-orange-500"></div>
            <p className="mt-4 text-gray-600">Loading canteens...</p>
          </div>
        ) : canteens.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-lg">
            <div className="w-24 h-24 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No canteens added yet</h3>
            <p className="text-gray-600 mb-6">Get started by adding your first canteen</p>
            <button
              onClick={() => setShowCanteenModal(true)}
              className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Add Your First Canteen
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {canteens.map((canteen) => (
              <div key={canteen.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                <div className="h-48 bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center relative overflow-hidden">
                  {canteen.image ? (
                    <img src={canteen.image} alt={canteen.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-white text-6xl font-bold opacity-20">{canteen.name.charAt(0)}</div>
                  )}
                </div>
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-3">{canteen.name}</h2>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-start gap-2 text-gray-600">
                      <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>{canteen.location}</span>
                    </div>
                    {canteen.description && (
                      <p className="text-gray-500 text-sm">{canteen.description}</p>
                    )}
                    {canteen.openTime && canteen.closeTime && (
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{canteen.openTime} - {canteen.closeTime}</span>
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <button
                      onClick={() => handleEditCanteen(canteen)}
                      className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2.5 rounded-lg transition-colors duration-200"
                    >
                      Edit Canteen
                    </button>
                    <button
                      onClick={() => handleRegisterOwner(canteen.id)}
                      className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2.5 rounded-lg transition-colors duration-200"
                    >
                      Register Owner
                    </button>
                    <button
                      onClick={() => handleDeleteCanteen(canteen.id)}
                      className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2.5 rounded-lg transition-colors duration-200"
                    >
                      Delete Canteen
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Canteen Modal */}
        {showCanteenModal && (
          <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  {editingCanteen ? 'Edit Canteen' : 'Add New Canteen'}
                </h2>
                <button
                  onClick={handleCloseCanteenModal}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <form onSubmit={handleCanteenSubmit} className="space-y-5">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm uppercase tracking-wide">Canteen Name *</label>
                  <input
                    type="text"
                    value={canteenFormData.name}
                    onChange={(e) => setCanteenFormData({ ...canteenFormData, name: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                    required
                    placeholder="Main Cafeteria"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm uppercase tracking-wide">Location *</label>
                  <input
                    type="text"
                    value={canteenFormData.location}
                    onChange={(e) => setCanteenFormData({ ...canteenFormData, location: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                    required
                    placeholder="Academic Block A"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm uppercase tracking-wide">Description</label>
                  <textarea
                    value={canteenFormData.description}
                    onChange={(e) => setCanteenFormData({ ...canteenFormData, description: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors resize-none"
                    rows="3"
                    placeholder="Brief description about this canteen"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 text-sm uppercase tracking-wide">Open Time</label>
                    <input
                      type="text"
                      value={canteenFormData.openTime}
                      onChange={(e) => setCanteenFormData({ ...canteenFormData, openTime: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                      placeholder="08:00 AM"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 text-sm uppercase tracking-wide">Close Time</label>
                    <input
                      type="text"
                      value={canteenFormData.closeTime}
                      onChange={(e) => setCanteenFormData({ ...canteenFormData, closeTime: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                      placeholder="10:00 PM"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm uppercase tracking-wide">Image URL</label>
                  <input
                    type="url"
                    value={canteenFormData.image}
                    onChange={(e) => setCanteenFormData({ ...canteenFormData, image: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm uppercase tracking-wide">UPI ID</label>
                  <input
                    type="text"
                    value={canteenFormData.upiId}
                    onChange={(e) => setCanteenFormData({ ...canteenFormData, upiId: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                    placeholder="canteen@paytm or 9876543210@ybl"
                  />
                  <p className="text-sm text-gray-500 mt-2">UPI ID for student payments</p>
                  {canteenFormData.upiId && (
                    <p className="text-sm text-green-600 mt-1 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      UPI payment link will be generated automatically
                    </p>
                  )}
                </div>
                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={handleCloseCanteenModal}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-xl transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={uploading}
                    className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {uploading ? 'Saving...' : (editingCanteen ? 'Update Canteen' : 'Create Canteen')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Owner Registration Modal */}
        {showOwnerModal && (
          <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Register Canteen Owner</h2>
                <button
                  onClick={handleCloseOwnerModal}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <form onSubmit={handleOwnerSubmit} className="space-y-5">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm uppercase tracking-wide">Owner Name *</label>
                  <input
                    type="text"
                    value={ownerFormData.name}
                    onChange={(e) => setOwnerFormData({ ...ownerFormData, name: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                    required
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm uppercase tracking-wide">Email *</label>
                  <input
                    type="email"
                    value={ownerFormData.email}
                    onChange={(e) => setOwnerFormData({ ...ownerFormData, email: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                    required
                    placeholder="owner@example.com"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm uppercase tracking-wide">Password *</label>
                  <input
                    type="password"
                    value={ownerFormData.password}
                    onChange={(e) => setOwnerFormData({ ...ownerFormData, password: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                    required
                    placeholder="Strong password"
                    minLength="6"
                  />
                </div>
                <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg p-4">
                  <p className="text-sm text-blue-800 font-medium">
                    Share these credentials with the canteen owner securely.
                  </p>
                </div>
                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={handleCloseOwnerModal}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-xl transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-lg"
                  >
                    Register
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;