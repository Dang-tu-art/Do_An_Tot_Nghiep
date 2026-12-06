import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { User, Lock, Mail, Phone, LogIn, UserPlus, ArrowRight, X } from 'lucide-react';
import './AuthPage.css';
import authBg from '../assets/auth-bg.jpg';
import logo from '../assets/logo.png';
const API_URL = import.meta.env.VITE_API_URL || 'https://phone-store-backend-1cz5.onrender.com';
export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    full_name: '',
    email: '',
    phone: '',
    role: 'CUSTOMER' // Mặc định là khách hàng
  });
  const [message, setMessage] = useState({ text: '', type: '' });
  const [isLoading, setIsLoading] = useState(false);

  // State cho chức năng Quên mật khẩu
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotData, setForgotData] = useState({
    username: '',
    email: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [forgotMessage, setForgotMessage] = useState({ text: '', type: '' });
  const [isForgotLoading, setIsForgotLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleForgotChange = (e) => {
    setForgotData({ ...forgotData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });
    setIsLoading(true);
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';

    try {
      const res = await axios.post(`${API_URL}${endpoint}`, formData);

      if (isLogin) {
        const userObj = res.data.user;
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(userObj));

        setMessage({ text: ' Đăng nhập thành công! Đang chuyển hướng...', type: 'success' });
        setTimeout(() => {
          const userRole = userObj?.role?.toUpperCase();

          if (userRole === 'ADMIN') {
            navigate('/admin');
          } else if (userRole === 'STAFF' || userRole === 'EMPLOYEE') {
            navigate('/employee');
          } else {
            navigate('/shop');
          }
        }, 1200);
      } else {
        setMessage({ text: ' Đăng ký thành công! Hãy chuyển sang Đăng nhập.', type: 'success' });
        setTimeout(() => {
          setIsLogin(true);
          setMessage({ text: '', type: '' });
        }, 2000);
      }
    } catch (err) {
      setMessage({
        text: `❌ ${err.response?.data?.message || 'Có lỗi xảy ra, vui lòng thử lại!'}`,
        type: 'error'
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Xử lý gửi form Quên mật khẩu
  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setForgotMessage({ text: '', type: '' });

    if (forgotData.newPassword !== forgotData.confirmPassword) {
      setForgotMessage({ text: '❌ Mật khẩu xác nhận không khớp!', type: 'error' });
      return;
    }

    setIsForgotLoading(true);
    try {
      const res = await axios.post(`${API_URL}/api/auth/forgot-password`, {
        username: forgotData.username,
        email: forgotData.email,
        newPassword: forgotData.newPassword
      });

      setForgotMessage({
        text: ` ${res.data.message || 'Đặt lại mật khẩu thành công!'}`,
        type: 'success'
      });

      setTimeout(() => {
        setShowForgotModal(false);
        setForgotMessage({ text: '', type: '' });
        setForgotData({ username: '', email: '', newPassword: '', confirmPassword: '' });
      }, 1500);
    } catch (err) {
      setForgotMessage({
        text: ` ${err.response?.data?.message || 'Không thể đặt lại mật khẩu!'}`,
        type: 'error'
      });
    } finally {
      setIsForgotLoading(false);
    }
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-container">

        {/* Bên trái: Hình ảnh & Giới thiệu */}
        <div className="auth-side-info">
          <img src={authBg} alt="Cửa hàng" className="auth-bg-img" />
          <div className="auth-side-overlay"></div>

          <div className="info-content">
            <img src={logo} alt="PhoneStore Logo" className="auth-logo" />
            <div className="text-group">
              <h1>{isLogin ? 'Chào mừng trở lại!' : 'Khám phá ngay!'}</h1>
              <p>
                {isLogin
                  ? 'Đăng nhập để trải nghiệm không gian mua sắm công nghệ đỉnh cao và nhận ưu đãi độc quyền.'
                  : 'Tạo tài khoản ngay hôm nay để sở hữu những siêu phẩm công nghệ mới nhất với mức giá tốt nhất.'}
              </p>
            </div>
            <div className="feature-dots">
              <span className="dot active"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </div>
        </div>

        {/* Bên phải: Form Đăng nhập / Đăng ký */}
        <div className="auth-side-form">
          <div className="form-content">
            <div className="form-header">
              <h2>{isLogin ? 'Đăng Nhập' : 'Đăng Ký Tài Khoản'}</h2>
              <p>{isLogin ? 'Vui lòng nhập thông tin tài khoản của bạn' : 'Điền các thông tin dưới đây để bắt đầu'}</p>
            </div>

            {message.text && (
              <div className={`auth-message ${message.type}`}>
                {message.text}
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">
              {!isLogin && (
                <>
                  <div className="input-group">
                    <User className="input-icon" size={20} />
                    <input type="text" name="full_name" placeholder="Họ và tên" value={formData.full_name} onChange={handleChange} required />
                  </div>
                  <div className="input-group">
                    <Mail className="input-icon" size={20} />
                    <input type="email" name="email" placeholder="Địa chỉ Email" value={formData.email} onChange={handleChange} required />
                  </div>
                  <div className="input-group">
                    <Phone className="input-icon" size={20} />
                    <input type="text" name="phone" placeholder="Số điện thoại" value={formData.phone} onChange={handleChange} />
                  </div>

                  {/* Lựa chọn vai trò Tài khoản khi Đăng ký */}
                  <div className="input-group">
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      style={{
                        width: '100%',
                        padding: '12px 14px 12px 42px',
                        borderRadius: '8px',
                        border: '1px solid #cbd5e1',
                        outline: 'none',
                        backgroundColor: '#ffffff',
                        cursor: 'pointer',
                        fontSize: '14px',
                        color: '#334155'
                      }}
                    >
                      <option value="CUSTOMER">Tài khoản Khách hàng</option>
                      <option value="EMPLOYEE">Tài khoản Nhân viên</option>
                    </select>
                  </div>
                </>
              )}

              <div className="input-group">
                <User className="input-icon" size={20} />
                <input type="text" name="username" placeholder="Tên đăng nhập" value={formData.username} onChange={handleChange} required />
              </div>
              <div className="input-group">
                <Lock className="input-icon" size={20} />
                <input type="password" name="password" placeholder="Mật khẩu" value={formData.password} onChange={handleChange} required />
              </div>

              {isLogin && (
                <div className="form-options">
                  <label className="remember-me">
                    <input type="checkbox" /> Nhớ mật khẩu
                  </label>
                  <button
                    type="button"
                    className="forgot-password"
                    onClick={() => {
                      setForgotMessage({ text: '', type: '' });
                      setShowForgotModal(true);
                    }}
                    style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                  >
                    Quên mật khẩu?
                  </button>
                </div>
              )}

              <button type="submit" className={`btn-submit ${isLoading ? 'loading' : ''}`} disabled={isLoading}>
                {isLoading ? (
                  <span className="spinner"></span>
                ) : (
                  <>
                    {isLogin ? 'Đăng Nhập Ngay' : 'Tạo Tài Khoản'}
                    {isLogin ? <LogIn size={20} /> : <UserPlus size={20} />}
                  </>
                )}
              </button>
            </form>

            <div className="form-footer">
              <p>
                {isLogin ? 'Bạn chưa có tài khoản?' : 'Bạn đã có tài khoản rồi?'}
                <button
                  type="button"
                  className="btn-toggle"
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setMessage({ text: '', type: '' });
                    setFormData({
                      username: '',
                      password: '',
                      full_name: '',
                      email: '',
                      phone: '',
                      role: 'CUSTOMER'
                    });
                  }}
                >
                  {isLogin ? 'Đăng ký ngay' : 'Đăng nhập'}
                  <ArrowRight size={16} />
                </button>
              </p>
            </div>

          </div>
        </div>

      </div>

      {/* Modal Quên mật khẩu */}
      {showForgotModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '16px'
          }}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              padding: '28px',
              width: '100%',
              maxWidth: '420px',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25)',
              position: 'relative'
            }}
          >
            <button
              type="button"
              onClick={() => setShowForgotModal(false)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#64748b'
              }}
            >
              <X size={20} />
            </button>

            <h3 style={{ margin: '0 0 6px', fontSize: '20px', color: '#1e293b' }}>
              Đặt Lại Mật Khẩu
            </h3>
            <p style={{ margin: '0 0 18px', fontSize: '13.5px', color: '#64748b' }}>
              Nhập tên đăng nhập và email đã đăng ký để tạo mật khẩu mới.
            </p>

            {forgotMessage.text && (
              <div className={`auth-message ${forgotMessage.type}`} style={{ marginBottom: '14px' }}>
                {forgotMessage.text}
              </div>
            )}

            <form onSubmit={handleForgotSubmit} className="auth-form">
              <div className="input-group">
                <User className="input-icon" size={20} />
                <input
                  type="text"
                  name="username"
                  placeholder="Tên đăng nhập"
                  value={forgotData.username}
                  onChange={handleForgotChange}
                  required
                />
              </div>

              <div className="input-group">
                <Mail className="input-icon" size={20} />
                <input
                  type="email"
                  name="email"
                  placeholder="Email đã đăng ký"
                  value={forgotData.email}
                  onChange={handleForgotChange}
                  required
                />
              </div>

              <div className="input-group">
                <Lock className="input-icon" size={20} />
                <input
                  type="password"
                  name="newPassword"
                  placeholder="Mật khẩu mới (tối thiểu 6 ký tự)"
                  value={forgotData.newPassword}
                  onChange={handleForgotChange}
                  required
                />
              </div>

              <div className="input-group">
                <Lock className="input-icon" size={20} />
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Xác nhận mật khẩu mới"
                  value={forgotData.confirmPassword}
                  onChange={handleForgotChange}
                  required
                />
              </div>

              <button type="submit" className="btn-submit" disabled={isForgotLoading}>
                {isForgotLoading ? 'Đang cập nhật...' : 'Xác Nhận Đổi Mật Khẩu'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}