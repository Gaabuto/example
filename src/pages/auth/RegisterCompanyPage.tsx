import React, { useState } from 'react';
import { Button, Input, Typography, Select } from 'antd';
import { UserOutlined, MailOutlined, LockOutlined, EyeInvisibleOutlined, EyeTwoTone, BankOutlined, EnvironmentOutlined, PhoneOutlined } from '@ant-design/icons';

const { Title, Text, Link } = Typography;
const { Option } = Select;

const RegisterEmployerPage: React.FC = () => {
  // Thông tin tài khoản (trái)
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Thông tin doanh nghiệp (phải)
  const [companyName, setCompanyName] = useState('');
  const [location, setLocation] = useState('');
  const [phone, setPhone] = useState('');
  const [companyEmail, setCompanyEmail] = useState('');

  // Error states (có thể mở rộng nếu cần)
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!fullName.trim()) newErrors.fullName = 'Vui lòng nhập họ tên!';
    if (!email) newErrors.email = 'Vui lòng nhập email!';
    if (!password) newErrors.password = 'Vui lòng nhập mật khẩu!';
    if (password !== confirmPassword) newErrors.confirmPassword = 'Mật khẩu xác nhận không khớp!';
    if (!companyName.trim()) newErrors.companyName = 'Vui lòng nhập tên công ty!';
    if (!location) newErrors.location = 'Vui lòng chọn địa điểm!';
    if (!phone.trim()) newErrors.phone = 'Vui lòng nhập số điện thoại!';
    if (!companyEmail) newErrors.companyEmail = 'Vui lòng nhập email công ty!';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      console.log('Đăng ký doanh nghiệp thành công:', {
        fullName, email, password,
        companyName, location, phone, companyEmail
      });
      // Gọi API đăng ký doanh nghiệp ở đây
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
     
      {/* Nội dung chính */}
      <div style={{ flex: 1, padding: '0px 60px', backgroundColor: '#ffffff' }}>
        <Title
          level={3}
          style={{
            fontSize: '28px',
            fontWeight: 600,
            color: '#333333',
            marginBottom: '40px',
            textAlign: 'left',
          }}
        >
          Đăng kí để có thể tiếp cận nguồn nhân lực chất lượng cao
        </Title>

        <form onSubmit={handleSubmit} noValidate>
          <div style={{ display: 'flex', gap: '60px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {/* Cột trái: Thông tin tài khoản */}
            <div style={{ flex: '1', minWidth: '380px', borderRight: '1px solid black', paddingRight: '30px' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
                <div style={{ width: '6px', height: '30px', backgroundColor: '#c41d3d', marginRight: '12px' }} />
                <Title level={4} style={{ margin: 0, color: '#c41d3d', fontWeight: 600 }}>
                  Thông tin tài khoản
                </Title>
              </div>

              {/* Họ tên */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500, color: '#333' }}>Họ tên</label>
                <Input
                  placeholder="Nhập họ tên"
                  size="large"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  status={errors.fullName ? 'error' : ''}
                />
                {errors.fullName && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>{errors.fullName}</div>}
              </div>

              {/* Email */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500, color: '#333' }}>Email</label>
                <Input
                  placeholder="abc@gmail.com"
                  size="large"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  status={errors.email ? 'error' : ''}
                />
                {errors.email && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>{errors.email}</div>}
              </div>

              {/* Password */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500, color: '#333' }}>Password</label>
                <Input.Password
                  placeholder="************"
                  size="large"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  status={errors.password ? 'error' : ''}
                  iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                />
                {errors.password && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>{errors.password}</div>}
              </div>

              {/* Confirm Password */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500, color: '#333' }}>Confirm password</label>
                <Input.Password
                  placeholder="************"
                  size="large"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  status={errors.confirmPassword ? 'error' : ''}
                  iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                />
                {errors.confirmPassword && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>{errors.confirmPassword}</div>}
              </div>
            </div>

            {/* Cột phải: Thông tin doanh nghiệp */}
            <div style={{ flex: '1', minWidth: '380px' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
                <div style={{ width: '6px', height: '30px', backgroundColor: '#c41d3d', marginRight: '12px' }} />
                <Title level={4} style={{ margin: 0, color: '#c41d3d', fontWeight: 600 }}>
                  Thông tin doanh nghiệp
                </Title>
              </div>

              {/* Tên công ty */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500, color: '#333' }}>Công ty</label>
                <Input
                  placeholder="Tên công ty"
                  size="large"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  status={errors.companyName ? 'error' : ''}
                />
                {errors.companyName && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>{errors.companyName}</div>}
              </div>

              {/* Địa điểm làm việc */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500, color: '#333' }}>Địa điểm làm việc</label>
                <Select
                  placeholder="Chọn tỉnh/thành phố"
                  size="large"
                  style={{ width: '100%' }}
                  value={location}
                  onChange={(value) => setLocation(value)}
                  status={errors.location ? 'error' : ''}
                >
                  <Option value="hanoi">Hà Nội</Option>
                  <Option value="hcm">TP. Hồ Chí Minh</Option>
                  <Option value="danang">Đà Nẵng</Option>
                  <Option value="other">Khác</Option>
                </Select>
                {errors.location && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>{errors.location}</div>}
              </div>

              {/* Số điện thoại liên hệ */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500, color: '#333' }}>Số điện thoại liên hệ</label>
                <Input
                  placeholder="0123456789"
                  size="large"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  status={errors.phone ? 'error' : ''}
                />
                {errors.phone && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>{errors.phone}</div>}
              </div>

              {/* Email công ty */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500, color: '#333' }}>Email công ty</label>
                <Input
                  placeholder="abc@company.com"
                  size="large"
                  value={companyEmail}
                  onChange={(e) => setCompanyEmail(e.target.value)}
                  status={errors.companyEmail ? 'error' : ''}
                />
                {errors.companyEmail && <div style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '4px' }}>{errors.companyEmail}</div>}
              </div>
            </div>
          </div>

          {/* Nút Đăng ký */}
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              style={{
                backgroundColor: '#c41d3d',
                borderColor: '#c41d3d',
                height: '50px',
                padding: '0 60px',
                fontSize: '16px',
                fontWeight: 500,
                borderRadius: '8px',
              }}
            >
              Đăng ký
            </Button>
          </div>

          {/* Link đăng nhập */}
          <div style={{ textAlign: 'center', marginTop: '30px', fontSize: '14px', color: '#666' }}>
            <Text>
              Đã có tài khoản?{' '}
              <Link href="#" style={{ color: '#c41d3d', fontWeight: 500 }}>
                Đăng nhập ngay
              </Link>
            </Text>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterEmployerPage;