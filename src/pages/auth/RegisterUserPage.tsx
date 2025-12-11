import React, { useState } from 'react';
import { Button, Input, Typography } from 'antd';
import { UserOutlined, MailOutlined, LockOutlined, EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';

const { Title, Text, Link } = Typography;

const RegisterPage: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [fullNameError, setFullNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');

  const validateFullName = (value: string) => {
    if (!value.trim()) {
      setFullNameError('Vui lòng nhập họ tên!');
      return false;
    }
    setFullNameError('');
    return true;
  };

  const validateEmail = (value: string) => {
    if (!value) {
      setEmailError('Vui lòng nhập email!');
      return false;
    }
    if (!/^\S+@\S+\.\S+$/.test(value)) {
      setEmailError('Email không hợp lệ!');
      return false;
    }
    setEmailError('');
    return true;
  };

  const validatePassword = (value: string) => {
    if (!value) {
      setPasswordError('Vui lòng nhập mật khẩu!');
      return false;
    }
    if (value.length < 6) {
      setPasswordError('Mật khẩu phải có ít nhất 6 ký tự!');
      return false;
    }
    setPasswordError('');
    return true;
  };

  const validateConfirmPassword = (value: string) => {
    if (!value) {
      setConfirmPasswordError('Vui lòng xác nhận mật khẩu!');
      return false;
    }
    if (value !== password) {
      setConfirmPasswordError('Mật khẩu xác nhận không khớp!');
      return false;
    }
    setConfirmPasswordError('');
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const isFullNameValid = validateFullName(fullName);
    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);
    const isConfirmValid = validateConfirmPassword(confirmPassword);

    if (isFullNameValid && isEmailValid && isPasswordValid && isConfirmValid) {
      console.log('Đăng ký thành công:', { fullName, email, password });
      // Gọi API đăng ký ở đây
      // axios.post('/api/register', { fullName, email, password })
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#ffffff' }}>
      {/* Header với logo */}
      <header
              style={{
                height: '90px',
                padding: '0 60px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: '#ffffff',
                borderBottom: '1px solid #f0f0f0',
              }}
            >
              {/* Logo bên trái */}
              <img
                src="../img/logo-auth.png"
                alt="RikkeiEdu"
                style={{ height: '60px', width: 'auto' }}
              />
      
              {/* 3 button bên phải */}
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <Button
                  type="default"
                  size="large"
                  style={{
                    fontWeight: 500,
                    border: '2px solid #c41d3d',
                    color: '#c41d3d',
                    backgroundColor: '#ffffff',
                  }}
                  href="/admin-login"  // Thay bằng route thực tế hoặc onClick
                >
                  Admin
                </Button>
      
                <Button
                  type="default"
                  size="large"
                  style={{
                    fontWeight: 500,
                    border: '2px solid #c41d3d',
                    color: '#c41d3d',
                    backgroundColor: '#ffffff',
                  }}
                  href="/user-login"  // Thay bằng route thực tế
                >
                  User
                </Button>
      
                <Button
                  type="primary"
                  size="large"
                  style={{
                    fontWeight: 500,
                    backgroundColor: '#c41d3d',
                    borderColor: '#c41d3d',
                  }}
                  href="/company-login"  // Thay bằng route thực tế
                >
                  Company
                </Button>
              </div>
            </header>
      

      {/* Nội dung chính chia 2 cột */}
      <div style={{ flex: 1, display: 'flex', minHeight: 'calc(100vh - 90px)' }}>
        {/* Cột trái: Tiêu đề + Form đăng ký */}
        <div
          style={{
            flex: 1,
            padding: '70px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            backgroundColor: '#ffffff',
            borderRight:'1px solid black',
          }}
        >
          <Title
            level={3}
            style={{
              fontSize: '30px',
              fontWeight: 600,
              color: '#333333',
              lineHeight: '1.4',
              margin: '0 0 40px 0',
            }}
          >
            Cùng Rikkei Education xây dựng hồ sơ nổi bật và nhận được các cơ hội sự nghiệp lý tưởng
          </Title>

          <form onSubmit={handleSubmit} style={{ maxWidth: '400px', width: '100%' }} noValidate>
            {/* Họ tên */}
            <div style={{ marginBottom: '24px' }}>
              <label
                style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: 500,
                  color: '#333333',
                  fontSize: '14px',
                }}
              >
                Họ tên
              </label>
              <Input
                prefix={<UserOutlined />}
                placeholder="Nhập họ tên"
                size="large"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                onBlur={(e) => validateFullName(e.target.value)}
                status={fullNameError ? 'error' : ''}
                style={{ width: '100%' }}
              />
              {fullNameError && (
                <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '6px' }}>
                  {fullNameError}
                </div>
              )}
            </div>

            {/* Email */}
            <div style={{ marginBottom: '24px' }}>
              <label
                style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: 500,
                  color: '#333333',
                  fontSize: '14px',
                }}
              >
                Email
              </label>
              <Input
                prefix={<MailOutlined />}
                placeholder="abc@gmail.com"
                size="large"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={(e) => validateEmail(e.target.value)}
                status={emailError ? 'error' : ''}
                style={{ width: '100%' }}
              />
              {emailError && (
                <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '6px' }}>
                  {emailError}
                </div>
              )}
            </div>

            {/* Password */}
            <div style={{ marginBottom: '24px' }}>
              <label
                style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: 500,
                  color: '#333333',
                  fontSize: '14px',
                }}
              >
                Password
              </label>
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="************"
                size="large"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onBlur={(e) => validatePassword(e.target.value)}
                status={passwordError ? 'error' : ''}
                iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                style={{ width: '100%' }}
              />
              {passwordError && (
                <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '6px' }}>
                  {passwordError}
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div style={{ marginBottom: '24px' }}>
              <label
                style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: 500,
                  color: '#333333',
                  fontSize: '14px',
                }}
              >
                Confirm password
              </label>
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="************"
                size="large"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onBlur={(e) => validateConfirmPassword(e.target.value)}
                status={confirmPasswordError ? 'error' : ''}
                iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                style={{ width: '100%' }}
              />
              {confirmPasswordError && (
                <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '6px' }}>
                  {confirmPasswordError}
                </div>
              )}
            </div>

            {/* Nút Đăng ký */}
            <div style={{ marginBottom: '24px' }}>
              <Button
                type="primary"
                htmlType="submit"
                block
                size="large"
                style={{
                  backgroundColor: '#c41d3d',
                  borderColor: '#c41d3d',
                  height: '48px',
                  fontSize: '16px',
                  fontWeight: 500,
                }}
              >
                Đăng ký
              </Button>
            </div>

            {/* Link phụ */}
            <div
              style={{
                textAlign: 'center',
                marginTop: '32px',
                fontSize: '14px',
                color: '#666666',
              }}
            >
              <Text>
                Bạn đã có tài khoản?{' '}
                <Link href="#" style={{ color: '#BC2228' }}>
                  Đăng nhập
                </Link>
              </Text>
            </div>
          </form>
        </div>

        {/* Cột phải: Hình minh họa */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px',
          }}
        >
          <img
            src="../img/image-user-auth.png"  // Bạn có thể thay bằng hình khác nếu cần
            alt="RikkeiEdu"
            style={{
              maxWidth: '100%',
              maxHeight: '100%',
              objectFit: 'contain',
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;