import React from 'react';
import { Row, Col, Input, Button, Divider } from 'antd';
import {
  SendOutlined,
  SafetyCertificateOutlined,
  TrophyOutlined,
  ReloadOutlined,
  InstagramOutlined,
  TwitterOutlined,
  FacebookFilled
} from '@ant-design/icons';

const FullFooter = () => {
  return (
    <div style={{
      backgroundColor: '#171e29',
      color: '#ffffff',
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
      padding: '48px 24px 32px'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <Row gutter={[24, 24]} style={{ marginBottom: '56px' }}>
          <Col xs={24} sm={12} md={6}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                backgroundColor: '#1e2a3d',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#3b82f6',
                fontSize: '18px',
                flexShrink: 0
              }}>
                <SendOutlined />
              </div>
              <div>
                <p style={{ color: '#ffffff', fontSize: '14px', fontWeight: 600, lineHeight: 1.4, margin: 0 }}>
                  Miễn Phí Giao Hàng
                </p>
                <p style={{ color: '#8b96a5', fontSize: '12px', lineHeight: 1.4, margin: '2px 0 0' }}>
                  Giao nhanh toàn quốc &amp; quốc tế
                </p>
              </div>
            </div>
          </Col>

          <Col xs={24} sm={12} md={6}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                backgroundColor: '#1e2a3d',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#3b82f6',
                fontSize: '18px',
                flexShrink: 0
              }}>
                <SafetyCertificateOutlined />
              </div>
              <div>
                <p style={{ color: '#ffffff', fontSize: '14px', fontWeight: 600, lineHeight: 1.4, margin: 0 }}>
                  Chính Hãng 100%
                </p>
                <p style={{ color: '#8b96a5', fontSize: '12px', lineHeight: 1.4, margin: '2px 0 0' }}>
                  Cam kết nguồn gốc chính hãng
                </p>
              </div>
            </div>
          </Col>

          <Col xs={24} sm={12} md={6}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                backgroundColor: '#1e2a3d',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#3b82f6',
                fontSize: '18px',
                flexShrink: 0
              }}>
                <TrophyOutlined />
              </div>
              <div>
                <p style={{ color: '#ffffff', fontSize: '14px', fontWeight: 600, lineHeight: 1.4, margin: 0 }}>
                  Bảo Hành 1 Năm
                </p>
                <p style={{ color: '#8b96a5', fontSize: '12px', lineHeight: 1.4, margin: '2px 0 0' }}>
                  Bảo hành gọng &amp; tròng kính
                </p>
              </div>
            </div>
          </Col>

          <Col xs={24} sm={12} md={6}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                backgroundColor: '#1e2a3d',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#3b82f6',
                fontSize: '18px',
                flexShrink: 0
              }}>
                <ReloadOutlined />
              </div>
              <div>
                <p style={{ color: '#ffffff', fontSize: '14px', fontWeight: 600, lineHeight: 1.4, margin: 0 }}>
                  Đổi Trả 30 Ngày
                </p>
                <p style={{ color: '#8b96a5', fontSize: '12px', lineHeight: 1.4, margin: '2px 0 0' }}>
                  Hỗ trợ đổi trả dễ dàng
                </p>
              </div>
            </div>
          </Col>
        </Row>

        <Row gutter={[32, 32]} style={{ marginBottom: '32px' }}>
          <Col xs={24} md={8} lg={8}>
            <h3 style={{
              color: '#ffffff',
              fontSize: '20px',
              fontWeight: 700,
              letterSpacing: '0.5px',
              margin: '0 0 16px'
            }}>
              EYEWEAR.
            </h3>
            <p style={{
              color: '#8b96a5',
              fontSize: '13px',
              lineHeight: 1.6,
              margin: '0 0 20px',
              maxWidth: '280px'
            }}>
              Thương hiệu kính mắt cao cấp chế tác tinh xảo, đồng hành cùng thị lực mỗi ngày.
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <div style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                backgroundColor: '#232d3b',
                color: '#cbd5e1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '15px',
                cursor: 'pointer'
              }}>
                <InstagramOutlined />
              </div>
              <div style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                backgroundColor: '#232d3b',
                color: '#cbd5e1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '15px',
                cursor: 'pointer'
              }}>
                <TwitterOutlined />
              </div>
              <div style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                backgroundColor: '#232d3b',
                color: '#cbd5e1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '15px',
                cursor: 'pointer'
              }}>
                <FacebookFilled />
              </div>
            </div>
          </Col>

          <Col xs={12} sm={8} md={4} lg={4}>
            <h4 style={{ color: '#ffffff', fontSize: '14px', fontWeight: 600, margin: '0 0 16px' }}>
              Mua sắm
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '12px' }}>
                <a href="#kinh-mat" style={{ color: '#8b96a5', fontSize: '13px', textDecoration: 'none' }}>Kính mắt</a>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <a href="#kinh-can" style={{ color: '#8b96a5', fontSize: '13px', textDecoration: 'none' }}>Kính cận</a>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <a href="#chong-anh-sang-xanh" style={{ color: '#8b96a5', fontSize: '13px', textDecoration: 'none' }}>Chống ánh sáng xanh</a>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <a href="#hang-moi-ve" style={{ color: '#8b96a5', fontSize: '13px', textDecoration: 'none' }}>Hàng mới về</a>
              </li>
            </ul>
          </Col>

          <Col xs={12} sm={8} md={4} lg={4}>
            <h4 style={{ color: '#ffffff', fontSize: '14px', fontWeight: 600, margin: '0 0 16px' }}>
              Hỗ trợ
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '12px' }}>
                <a href="#thu-kinh-ao" style={{ color: '#8b96a5', fontSize: '13px', textDecoration: 'none' }}>Thử kính ảo</a>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <a href="#huong-dan-cat-kinh" style={{ color: '#8b96a5', fontSize: '13px', textDecoration: 'none' }}>Hướng dẫn cắt kính</a>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <a href="#giao-hang-doi-tra" style={{ color: '#8b96a5', fontSize: '13px', textDecoration: 'none' }}>Giao hàng &amp; Đổi trả</a>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <a href="#chinh-sach-bao-hanh" style={{ color: '#8b96a5', fontSize: '13px', textDecoration: 'none' }}>Chính sách bảo hành</a>
              </li>
            </ul>
          </Col>

          <Col xs={24} sm={8} md={8} lg={8}>
            <h4 style={{ color: '#ffffff', fontSize: '14px', fontWeight: 600, margin: '0 0 16px' }}>
              Bản tin
            </h4>
            <p style={{ color: '#8b96a5', fontSize: '13px', lineHeight: 1.5, margin: '0 0 16px' }}>
              Nhận thông tin sớm về các bộ sưu tập giới hạn và ưu đãi riêng.
            </p>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Input
                placeholder="Nhập email của bạn"
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #374151',
                  color: '#ffffff',
                  borderRadius: '6px',
                  height: '40px',
                  fontSize: '13px'
                }}
              />
              <Button
                style={{
                  backgroundColor: '#3b82f6',
                  borderColor: '#3b82f6',
                  color: '#ffffff',
                  height: '40px',
                  padding: '0 20px',
                  borderRadius: '6px',
                  fontSize: '13px',
                  fontWeight: 500
                }}
              >
                Đăng ký
              </Button>
            </div>
          </Col>
        </Row>

        <Divider style={{ borderColor: '#263142', margin: '0 0 24px' }} />

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          <div style={{ color: '#6b7685', fontSize: '12px' }}>
            © 2026 EYEWEAR. Bảo lưu mọi quyền.
          </div>
          <div style={{ color: '#6b7685', fontSize: '12px' }}>
            <a href="#bao-mat" style={{ color: '#6b7685', textDecoration: 'none' }}>
              Chính sách bảo mật
            </a>
            <span> · </span>
            <a href="#dieu-khoan" style={{ color: '#6b7685', textDecoration: 'none' }}>
              Điều khoản dịch vụ
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FullFooter;