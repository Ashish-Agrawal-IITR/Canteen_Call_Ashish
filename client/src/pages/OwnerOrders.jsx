import { useState, useEffect } from 'react';
import { getCanteenOrders, updateOrderStatus, verifyPayment, rejectPayment } from '../utils/api';
import { io } from 'socket.io-client';
import { useAuthStore } from '../store/useAuthStore';
import Navbar from '../components/Navbar';

const OwnerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('pending');
  const { user } = useAuthStore();

  useEffect(() => {
    fetchOrders();

    const socket = io('http://localhost:5000');

    if (user?.canteenId) {
      socket.emit('join-canteen', user.canteenId);

      socket.on('new-order', (newOrder) => {
        setOrders(prev => [newOrder, ...prev]);
        // Play notification sound or show alert
        new Audio('/notification.mp3').play().catch(() => {});
      });
    }

    return () => socket.disconnect();
  }, [user]);

  const fetchOrders = async () => {
    try {
      const response = await getCanteenOrders();
      setOrders(response.data);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      setOrders(prev =>
        prev.map(order =>
          order.id === orderId ? { ...order, status: newStatus } : order
        )
      );
    } catch (error) {
      alert('Failed to update order status: ' + (error.response?.data?.message || error.message));
    }
  };

  const handleVerifyPayment = async (orderId) => {
    try {
      const response = await verifyPayment(orderId);
      setOrders(prev =>
        prev.map(order =>
          order.id === orderId ? response.data : order
        )
      );
      alert('Payment verified! Order moved to pending.');
    } catch (error) {
      alert('Failed to verify payment: ' + (error.response?.data?.message || error.message));
    }
  };

  const handleRejectPayment = async (orderId) => {
    if (!confirm('Are you sure you want to reject this payment? This will cancel the order.')) {
      return;
    }
    try {
      const response = await rejectPayment(orderId);
      setOrders(prev =>
        prev.map(order =>
          order.id === orderId ? response.data : order
        )
      );
      alert('Payment rejected. Order cancelled.');
    } catch (error) {
      alert('Failed to reject payment: ' + (error.response?.data?.message || error.message));
    }
  };

  const statusColors = {
    payment_pending: 'bg-orange-100 text-orange-800',
    pending: 'bg-yellow-100 text-yellow-800',
    preparing: 'bg-blue-100 text-blue-800',
    ready: 'bg-green-100 text-green-800',
    completed: 'bg-gray-100 text-gray-800',
    cancelled: 'bg-red-100 text-red-800'
  };

  const filteredOrders = filter === 'all'
    ? orders
    : orders.filter(order => order.status === filter);

  const getNextStatus = (currentStatus) => {
    const statusFlow = {
      pending: 'preparing',
      preparing: 'ready',
      ready: 'completed'
    };
    return statusFlow[currentStatus];
  };

  const getActionLabel = (currentStatus) => {
    const labels = {
      pending: 'Start Preparing',
      preparing: 'Mark as Ready',
      ready: 'Complete Order'
    };
    return labels[currentStatus];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-6">Orders Management</h1>

        <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
          {['all', 'payment_pending', 'pending', 'preparing', 'ready', 'completed'].map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition-all duration-200 ${
                filter === status
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
              }`}
            >
              {status === 'payment_pending' ? 'Payment Pending' : status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-orange-500 mx-auto mb-4"></div>
            <div className="text-xl text-gray-600">Loading orders...</div>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md mx-auto">
              <svg className="w-24 h-24 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <div className="text-xl text-gray-600">No orders found</div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredOrders.map(order => (
              <div key={order.id} className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-xl font-bold text-2xl shadow-md">
                        #{order.tokenNumber}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${statusColors[order.status]}`}>
                        {order.status === 'payment_pending' ? 'Payment Pending' : order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700 mb-2">
                      <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <p className="font-medium">{order.student?.name}</p>
                    </div>
                    <p className="text-gray-500 text-sm mb-2">{order.student?.email}</p>
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p>{new Date(order.createdAt).toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">₹{order.totalAmount}</p>
                  </div>
                </div>

                {order.status === 'payment_pending' && (
                  <div className="mb-4 p-4 bg-gradient-to-br from-orange-50 to-yellow-50 border-2 border-orange-300 rounded-2xl">
                    <div className="flex items-start gap-2 mb-3">
                      <svg className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                      </svg>
                      <div className="flex-1">
                        <p className="font-semibold text-orange-800 mb-2">Transaction ID:</p>
                        <p className="text-orange-900 font-mono text-lg font-bold bg-white rounded-lg p-2 mb-2">{order.paymentId}</p>
                        <p className="text-sm text-orange-700">Verify this transaction ID in your UPI app before accepting the order.</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="border-t-2 border-gray-100 pt-4 mb-4">
                  <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                    Order Items:
                  </h3>
                  <div className="space-y-2">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-gray-700 bg-gray-50 p-3 rounded-xl">
                        <span className="font-medium">{item.name} <span className="text-gray-500">× {item.quantity}</span></span>
                        <span className="font-semibold text-gray-800">₹{(parseFloat(item.price) * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {order.status === 'payment_pending' && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleVerifyPayment(order.id)}
                      className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 rounded-xl transition-all duration-200 shadow-lg flex items-center justify-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Accept Payment
                    </button>
                    <button
                      onClick={() => handleRejectPayment(order.id)}
                      className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-3 rounded-xl transition-all duration-200 shadow-lg flex items-center justify-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      Reject Payment
                    </button>
                  </div>
                )}

                {order.status !== 'completed' && order.status !== 'cancelled' && order.status !== 'payment_pending' && (
                  <div className="flex gap-2">
                    {getNextStatus(order.status) && (
                      <button
                        onClick={() => handleStatusUpdate(order.id, getNextStatus(order.status))}
                        className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-3 rounded-xl transition-all duration-200 shadow-lg"
                      >
                        {getActionLabel(order.status)}
                      </button>
                    )}
                    {order.status === 'pending' && (
                      <button
                        onClick={() => handleStatusUpdate(order.id, 'cancelled')}
                        className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold px-6 py-3 rounded-xl transition-all duration-200 shadow-lg"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                )}

                {order.status === 'ready' && (
                  <div className="mt-4 p-4 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300 rounded-2xl">
                    <div className="flex items-center justify-center gap-2">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="text-green-800 font-bold text-center">
                        Order ready for pickup!
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OwnerOrders;