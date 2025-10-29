import React, { useState } from 'react';
import { Calendar, Eye, EyeOff, User, UserPlus } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { RegisterData } from '../../types';

const LoginForm: React.FC = () => {
  const { login, register } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [loginData, setLoginData] = useState({
    identificationNumber: '',
    password: ''
  });

  const [registerData, setRegisterData] = useState<RegisterData>({
    email: '',
    identificationNumber: '',
    fullName: '',
    phone: '',
    password: ''
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await login(
      loginData.identificationNumber,
      loginData.password
    );

    if (!result.success) {
      setError(result.error ?? 'No se pudo iniciar sesión. Inténtalo nuevamente.');
    }
    setLoading(false);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const trimmedData = {
      fullName: registerData.fullName.trim(),
      email: registerData.email.trim(),
      identificationNumber: registerData.identificationNumber.trim(),
      phone: registerData.phone.trim(),
      password: registerData.password
    };

    if (
      !trimmedData.fullName ||
      !trimmedData.email ||
      !trimmedData.identificationNumber ||
      !trimmedData.phone ||
      !trimmedData.password
    ) {
      setError('Todos los campos son obligatorios');
      setLoading(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedData.email)) {
      setError('Ingresa un correo electrónico válido.');
      setLoading(false);
      return;
    }

    const idNumberDigits = trimmedData.identificationNumber.replace(/\D/g, '');
    if (idNumberDigits.length < 6) {
      setError('El número de identificación debe tener al menos 6 dígitos.');
      setLoading(false);
      return;
    }

    const phoneDigits = trimmedData.phone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      setError('Ingresa un número de teléfono válido.');
      setLoading(false);
      return;
    }

    if (trimmedData.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      setLoading(false);
      return;
    }

    const result = await register(trimmedData);
    if (!result.success) {
      setError(result.error ?? 'No se pudo crear la cuenta.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-8 animate-fadeIn">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4 shadow-lg">
            <Calendar className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">
            Espacios Comunitarios
          </h1>
          <p className="text-neutral-600">
            Sistema de Reservas
          </p>
        </div>

        <div className="card p-8 animate-slideUp">
        <div className="text-center mb-6">
          <h2 className="text-xl font-semibold text-neutral-900">
            {isLogin ? 'Bienvenido de nuevo' : 'Crear cuenta'}
          </h2>
          <p className="text-sm text-neutral-600 mt-1">
            {isLogin ? 'Ingresa tus credenciales para continuar' : 'Completa tus datos para registrarte'}
          </p>
        </div>

        <div className="flex gap-2 p-1 mb-6 bg-neutral-100 rounded-lg">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-2.5 text-sm font-medium rounded-md transition-all duration-200 ${
              isLogin
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <User className="h-4 w-4 inline mr-2" />
            Iniciar Sesión
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-2.5 text-sm font-medium rounded-md transition-all duration-200 ${
              !isLogin
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <UserPlus className="h-4 w-4 inline mr-2" />
            Registrarse
          </button>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-start gap-3 animate-slideUp">
            <div className="flex-shrink-0 w-5 h-5 bg-red-100 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-red-600">×</span>
            </div>
            <p className="text-sm flex-1">{error}</p>
          </div>
        )}

        {isLogin ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Número de identificación
              </label>
              <input
                type="text"
                value={loginData.identificationNumber}
                onChange={(e) =>
                  setLoginData({ ...loginData, identificationNumber: e.target.value })
                }
                className="input"
                placeholder="Ingrese su número de identificación"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contraseña
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  className="input"
                  placeholder="Ingrese su contraseña"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-2.5"
            >
              {loading ? 'Ingresando...' : 'Iniciar Sesión'}
            </button>

          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre completo
              </label>
              <input
                type="text"
                value={registerData.fullName}
                onChange={(e) => setRegisterData({ ...registerData, fullName: e.target.value })}
                className="input"
                placeholder="Ej: Juan Pérez"
                autoComplete="name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Correo electrónico
              </label>
              <input
                type="email"
                value={registerData.email}
                onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                className="input"
                placeholder="correo@ejemplo.com"
                autoComplete="email"
                required
              />
              <p className="mt-1 text-xs text-gray-500">
                Se almacena solo como dato de contacto; la autenticación usa un correo sintético basado en la identificación.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Número de identificación
              </label>
              <input
                type="text"
                value={registerData.identificationNumber}
                onChange={(e) =>
                  setRegisterData({ ...registerData, identificationNumber: e.target.value })
                }
                className="input"
                placeholder="1234567890"
                inputMode="numeric"
                autoComplete="off"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Teléfono
              </label>
              <input
                type="tel"
                value={registerData.phone}
                onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })}
                className="input"
                placeholder="+57 300 123 4567"
                autoComplete="tel"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contraseña
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={registerData.password}
                  onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                  className="input"
                  placeholder="Mínimo 6 caracteres"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-2.5"
            >
              {loading ? 'Registrando...' : 'Crear Cuenta'}
            </button>
          </form>
        )}
        </div>
      </div>
    </div>
  );
};

export default LoginForm;