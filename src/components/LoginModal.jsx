import { useState } from 'react';
import { login, register } from '../api/auth.js'

function LoginModal({ show, handleClose, onLogin }) {
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const toggleForm = () => {
    setIsLoginForm(!isLoginForm);
    setErrorMessage('');
    setSuccessMessage('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMessage('Por favor complete todos los campos');
      return;
    }
    try {
      const user = await login({ email, password })
      setSuccessMessage('Inicio de sesión exitoso')
      setTimeout(() => {
        handleClose();
        onLogin(user);
      }, 600)
    } catch (err) {
      setErrorMessage(err.message === 'invalid_credentials' ? 'Credenciales inválidas' : 'Error al iniciar sesión')
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword) {
      setErrorMessage('Por favor complete todos los campos');
      return;
    }
    
    if (password !== confirmPassword) {
      setErrorMessage('Las contraseñas no coinciden');
      return;
    }
    try {
      const resp = await register({ name, email, password })
      if (resp?.token) localStorage.setItem('auth_token', resp.token)
      setSuccessMessage('Registro exitoso. Ya puede iniciar sesión')
      setTimeout(() => {
        setIsLoginForm(true);
        setName('');
        setPassword('');
        setConfirmPassword('');
        setErrorMessage('');
      }, 1000)
    } catch (err) {
      setErrorMessage(err.message === 'email_taken' ? 'El correo ya está registrado' : 'Error al registrarse')
    }
  };

  if (!show) return null;

  return (
    <div className="modal show d-block" tabIndex="-1">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content bg-dark text-light">
          <div className="modal-header">
            <h5 className="modal-title">
              {isLoginForm ? 'Iniciar Sesión' : 'Registrarse'}
            </h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={handleClose}
              aria-label="Cerrar"
            ></button>
          </div>
          <div className="modal-body">
            {isLoginForm ? (
              <form onSubmit={handleLogin}>
                <div className="mb-3">
                  <label>Correo electrónico</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="mb-3">
                  <label>Contraseña</label>
                  <input
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                {errorMessage && (
                  <div className="text-danger mb-3">{errorMessage}</div>
                )}
                {successMessage && (
                  <div className="text-success mb-3">{successMessage}</div>
                )}

                <button type="submit" className="btn btn-primary w-100">
                  Iniciar Sesión
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegister}>
                <div className="mb-3">
                  <label>Nombre completo</label>
                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="mb-3">
                  <label>Correo electrónico</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="mb-3">
                  <label>Contraseña</label>
                  <input
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <div className="mb-3">
                  <label>Confirmar contraseña</label>
                  <input
                    type="password"
                    className="form-control"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>

                {errorMessage && (
                  <div className="text-danger mb-3">{errorMessage}</div>
                )}
                {successMessage && (
                  <div className="text-success mb-3">{successMessage}</div>
                )}

                <button type="submit" className="btn btn-success w-100">
                  Registrarse
                </button>
              </form>
            )}
          </div>
          <div className="modal-footer">
            <span
              onClick={toggleForm}
              style={{ cursor: 'pointer', textDecoration: 'underline' }}
            >
              {isLoginForm
                ? '¿No tienes cuenta? Regístrate'
                : '¿Ya tienes cuenta? Inicia sesión'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginModal;
