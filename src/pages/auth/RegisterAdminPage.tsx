import React, { useState } from 'react';
import { Button, Input, Typography, message } from 'antd';
import { UserOutlined, MailOutlined, LockOutlined, EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import axios from 'axios';

const { Title, Text, Link } = Typography;

const RegisterPage: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const isFullNameValid = validateFullName(fullName);
    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);
    const isConfirmValid = validateConfirmPassword(confirmPassword);

    if (!isFullNameValid || !isEmailValid || !isPasswordValid || !isConfirmValid) {
      return;
    }

    setLoading(true);

    try {
      // Bước 1: Lấy danh sách user hiện tại để tính id mới
      const getResponse = await axios.get('http://localhost:3001/user');
      const users = getResponse.data;

      const newId = users.length > 0 ? Math.max(...users.map((u: any) => u.id)) + 1 : 0;

      // Bước 2: Tạo user mới
      const newUser = {
        id: newId,
        username: fullName.trim(),  // Lưu họ tên vào username
        password: password,         // Lưu mật khẩu (trong thực tế nên hash!)
      };

      // Bước 3: POST user mới vào db.json
      await axios.post('http://localhost:3001/user', newUser);

      message.success('Đăng ký thành công! Bạn có thể đăng nhập ngay.');
      
      // Reset form
      setFullName('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');

      // Có thể redirect về trang login
      // navigate('/admin-login');

    } catch (error: any) {
      console.error('Lỗi đăng ký:', error);
      if (error.response?.status === 400) {
        message.error('Dữ liệu không hợp lệ!');
      } else {
        message.error('Đã có lỗi xảy ra. Vui lòng thử lại!');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#ffffff' }}>
      {/* Header */}
      <header
        style={{
          height: '90px',
          padding: '0 60px',
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #f0f0f0',
        }}
      >
        <img src="../img/logo-auth.png" alt="RikkeiEdu" style={{ height: '60px', width: 'auto' }} />
      </header>

      {/* Nội dung chính */}
      <div style={{ flex: 1, display: 'flex', minHeight: 'calc(100vh - 90px)' }}>
        <div
          style={{
            flex: 1,
            padding: '70px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            backgroundColor: '#ffffff',
            borderRight: '1px solid #e0e0e0',
          }}
        >
          <Title level={3} style={{ fontSize: '30px', fontWeight: 600, color: '#333333', lineHeight: '1.4', margin: '0 0 40px 0' }}>
            ADMIN CV MANAGEMENT
          </Title>

          <form onSubmit={handleSubmit} style={{ maxWidth: '400px', width: '100%' }} noValidate>
            {/* Họ tên */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500, color: '#333333', fontSize: '14px' }}>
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
              />
              {fullNameError && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '6px' }}>{fullNameError}</div>}
            </div>

            {/* Email (hiện tại không lưu vào db.json, nhưng vẫn giữ để validate) */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500, color: '#333333', fontSize: '14px' }}>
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
              />
              {emailError && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '6px' }}>{emailError}</div>}
            </div>

            {/* Password */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500, color: '#333333', fontSize: '14px' }}>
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
              />
              {passwordError && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '6px' }}>{passwordError}</div>}
            </div>

            {/* Confirm Password */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500, color: '#333333', fontSize: '14px' }}>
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
              />
              {confirmPasswordError && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '6px' }}>{confirmPasswordError}</div>}
            </div>

            {/* Nút Đăng ký */}
            <div style={{ marginBottom: '24px' }}>
              <Button
                type="primary"
                htmlType="submit"
                block
                size="large"
                loading={loading}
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

            {/* Link đăng nhập */}
            <div style={{ textAlign: 'center', marginTop: '32px', fontSize: '14px', color: '#666666' }}>
              <Text>
                Bạn đã có tài khoản?{' '}
                <Link href="/admin-login" style={{ color: '#BC2228' }}>
                  Đăng nhập
                </Link>
              </Text>
            </div>
          </form>
        </div>

        {/* Hình minh họa */}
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
            src="../img/image-admin-auth.png"
            alt="Admin Registration"
            style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
          />
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;