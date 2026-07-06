import React, { useEffect } from 'react';
import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export function Login() {
  const { signInWithGoogle, user, profile, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && profile) {
      if (profile.status === 'AKTIF') navigate('/');
      else if (profile.status === 'PENDING') navigate('/pending');
    } else if (user && !profile && !loading) {
      navigate('/complete-profile');
    }
  }, [user, profile, loading, navigate]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        <ShieldCheck className="h-16 w-16 text-blue-600 mb-4" />
        <h2 className="text-center text-3xl font-extrabold text-gray-900">
          Login ke HACCP Pro
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Silakan masuk dengan akun Google Anda
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 flex flex-col items-center">
          <button
            onClick={signInWithGoogle}
            className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
            Lanjutkan dengan Google
          </button>
        </div>
      </div>
    </div>
  );
}
