import React from 'react';
import { Space, Typography } from 'antd';

const { Link, Text } = Typography;

const MinimalFooter = () => {
  return (
    <footer
      style={{
        backgroundColor: '#ffffff',
        borderTop: '1px solid #f0f0f0',
        padding: '40px 16px',
        textAlign: 'center',
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
      }}
    >
      <Space size={32} wrap style={{ justifyContent: 'center', marginBottom: '12px' }}>
        <Link
          href="#dieu-khoan-dich-vu"
          style={{
            color: '#334155',
            fontSize: '14px',
            fontWeight: 400,
            textDecoration: 'none'
          }}
        >
          Điều khoản dịch vụ
        </Link>
        <Link
          href="#chinh-sach-bao-mat"
          style={{
            color: '#334155',
            fontSize: '14px',
            fontWeight: 400,
            textDecoration: 'none'
          }}
        >
          Chính sách bảo mật
        </Link>
        <Link
          href="#ho-tro-khach-hang"
          style={{
            color: '#334155',
            fontSize: '14px',
            fontWeight: 400,
            textDecoration: 'none'
          }}
        >
          Hỗ trợ khách hàng
        </Link>
      </Space>

      <div>
        <Text
          style={{
            color: '#9ca3af',
            fontSize: '13px'
          }}
        >
          © 2026 EYEWEAR. Bảo lưu mọi quyền.
        </Text>
      </div>
    </footer>
  );
};

export default MinimalFooter;