import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { useAuthStore } from '../store/useAuthStore';
import { googleLogin, ownerLogin, adminLogin } from '../utils/api';

const LoginPage = () => {
  const [loginType, setLoginType] = useState('student'); // 'student', 'owner', 'admin'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { setAuth, token } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      const user = useAuthStore.getState().user;
      if (user?.role === 'admin') navigate('/admin/dashboard');
      else if (user?.role === 'canteen_owner') navigate('/owner/dashboard');
      else navigate('/');
    }
  }, [token, navigate]);

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setLoading(true);
      setError('');
      const response = await googleLogin(credentialResponse.credential);
      setAuth(response.data.user, response.data.token);
      navigate('/');
    } catch (err) {
      setError('Failed to login with Google. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCredentialLogin = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');

      const response = loginType === 'admin'
        ? await adminLogin(email, password)
        : await ownerLogin(email, password);

      setAuth(response.data.user, response.data.token);

      if (loginType === 'admin') navigate('/admin/dashboard');
      else navigate('/owner/dashboard');
    } catch (err) {
      setError('Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-10 w-full max-w-md border border-gray-100">
        <div className="text-center mb-10">
          <div className="inline-block bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl px-6 py-3 mb-4">
            <h1 className="text-3xl font-bold">Canteen Call</h1>
          </div>
          <p className="text-gray-600 text-lg">Seamless food ordering experience</p>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-8 bg-gray-100 p-1 rounded-xl">
          <button
            onClick={() => setLoginType('student')}
            className={`py-3 rounded-lg font-semibold transition-all duration-200 ${
              loginType === 'student'
                ? 'bg-white text-gray-900 shadow-md'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Student
          </button>
          <button
            onClick={() => setLoginType('owner')}
            className={`py-3 rounded-lg font-semibold transition-all duration-200 ${
              loginType === 'owner'
                ? 'bg-white text-gray-900 shadow-md'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Owner
          </button>
          <button
            onClick={() => setLoginType('admin')}
            className={`py-3 rounded-lg font-semibold transition-all duration-200 ${
              loginType === 'admin'
                ? 'bg-white text-gray-900 shadow-md'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Admin
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded mb-6">
            <p className="font-medium">{error}</p>
          </div>
        )}

        {loginType === 'student' ? (
          <div className="flex justify-center bg-gray-50 p-6 rounded-xl">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => setError('Google login failed')}
              useOneTap
              theme="filled_blue"
              size="large"
              text="signin_with"
              shape="rectangular"
            />
          </div>
        ) : (
          <form onSubmit={handleCredentialLogin} className="space-y-5">
            <div>
              <label className="block text-gray-700 font-semibold mb-2 text-sm uppercase tracking-wide">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                placeholder="your.email@example.com"
                required
                disabled={loading}
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2 text-sm uppercase tracking-wide">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                placeholder="Enter your password"
                required
                disabled={loading}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Logging in...' : 'Sign In'}
            </button>
          </form>
        )}

        <div className="mt-8 pt-6 border-t border-gray-200 text-center text-sm text-gray-500 space-y-1">
          <p className="font-medium">Students: Sign in with institutional Gmail</p>
          <p>Owners & Admins: Use provided credentials</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;