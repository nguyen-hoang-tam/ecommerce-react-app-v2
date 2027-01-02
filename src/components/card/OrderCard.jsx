import React from 'react';
import { Card, Row, Col, Typography, Button, Tag, Divider } from 'antd';
import {
  EyeOutlined,
  CarOutlined,
  EnvironmentOutlined,
} from '@ant-design/icons';

const { Text } = Typography;

function OrderCard({ order}) {

  const item = order?.items?.map((item) => item)[0] || {};

const formatDate = (date) => {
  if (!date) return '--';

  const value = date?.seconds
    ? new Date(date.seconds * 1000)
    : new Date(date);

  if (Number.isNaN(value.getTime())) return '--';

  return value.toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

  return (
    <Card
      style={{
        borderRadius: 12,
        border: '1px solid #f0f0f0',
        overflow: 'hidden',
      }}
      styles={{
        body: {
          padding: 0,
        },
      }}
    >
      <div
        style={{
          padding: '16px 28px',
          background: '#fafafa',
          borderBottom: '1px solid #f0f0f0',
        }}
      >
        <Row align="middle" justify="space-between">
          <Col>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <Text
                strong
                style={{
                  fontSize: 16,
                  color: '#222',
                }}
              >
                {order?.id || 'Đơn hàng'}
              </Text>

              <Tag
                color={
                  order?.status === 'confirmed'
                    ? 'green'
                    : order?.status === 'shipping'
                      ? 'blue'
                      : 'orange'
                }
                style={{
                  margin: 0,
                  borderRadius: 8,
                  padding: '4px 10px',
                  fontSize: 14,
                }}
              >
                {order?.status}
              </Tag>
            </div>

            <div
              style={{
                marginTop: 8,
                color: '#999',
                fontSize: 14,
              }}
            >
              Đặt ngày {formatDate(order?.createdAt)}
            </div>
          </Col>

          <Col>
            <Button
              size="large"
              icon={<EyeOutlined />}
              style={{
                borderRadius: 10,
                padding: '0 18px',
              }}
            >
              Xem chi tiết
            </Button>
            
             {order?.status === 'pending' && (
              <Button
              style={{
                borderRadius: 10,
                padding: '0 18px',
                marginLeft: 12,
              }}
              type="primary"
              danger onClick={() => onCancelOrder?.(order.id)}>
               Hủy đơn hàng
              </Button>
          )}

          </Col>
        </Row>
      </div>

      <div style={{ padding: '24px 28px 16px' }}>
<div style={{ padding: '12px 28px' }}>
  {(order?.items || []).map((item, idx) => (
    <div
      key={item.productId || item.id || idx}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        padding: '12px 0',
        borderBottom:
          idx < (order?.items?.length || 0) - 1 ? '1px dashed #f0f0f0' : 'none',
      }}
    >
      <img
        src={item?.image}
        alt={item?.name}
        style={{
          width: 104,
          height: 104,
          borderRadius: 10,
          objectFit: 'cover',
          border: '1px solid #f0f0f0',
          flexShrink: 0,
        }}
      />

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 18, fontWeight: 600, color: '#222' }}>
          {item?.name}
        </div>
        <div style={{ marginTop: 12, color: '#666', fontSize: 15 }}>
          Số lượng: {item?.quantity}
        </div>
      </div>

      <div style={{ textAlign: 'right', minWidth: 180 }}>
        <div style={{ fontSize: 17, fontWeight: 600, color: '#222' }}>
          {((item?.price || 0) * (item?.quantity || 1)).toLocaleString('vi-VN')}đ
        </div>
        <div style={{ marginTop: 8, color: '#999', fontSize: 14 }}>
          {item?.price?.toLocaleString('vi-VN')}đ / sản phẩm
        </div>
      </div>
    </div>
  ))}
</div>
      </div>

      <div
        style={{
          padding: '20px 28px',
          borderTop: '1px solid #f0f0f0',
        }}
      >
        <Row gutter={40}>
          <Col flex="1">
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 10,
              }}
            >
              <EnvironmentOutlined
                style={{
                  color: '#888',
                  fontSize: 18,
                  marginTop: 2,
                }}
              />

              <div>
                <div
                  style={{
                    color: '#999',
                    fontSize: 14,
                    marginBottom: 8,
                  }}
                >
                  Địa chỉ nhận hàng
                </div>

                <div
                  style={{
                    color: '#555',
                    fontSize: 15,
                  }}
                >
                  {order?.shippingAddress?.address}
                </div>
              </div>
            </div>
          </Col>

          <Col style={{ width: 360 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 12,
              }}
            >
              <Text type="secondary">
                {item?.quantity} sản phẩm
              </Text>

              <Text>
                {order?.total?.toLocaleString('vi-VN')}đ
              </Text>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 12,
              }}
            >
              <Text type="secondary">
                Phí vận chuyển
              </Text>

              <Text>
                {order?.shippingFee === 0
                  ? 'Miễn phí'
                  : `${order?.shippingFee?.toLocaleString('vi-VN')}đ`}
              </Text>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 12,
              }}
            >
              <Text type="secondary">
                Giảm giá
              </Text>

              <Text style={{ color: '#52c41a' }}>
                -{order?.discount?.toLocaleString('vi-VN')}đ
              </Text>
            </div>

            <Divider style={{ margin: '14px 0' }} />

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Text
                strong
                style={{
                  fontSize: 16,
                }}
              >
                Tổng cộng
              </Text>

              <span
                style={{
                  fontSize: 24,
                  fontWeight: 700,
                  color: '#001529',
                }}
              >
                {order?.total?.toLocaleString('vi-VN')}đ
              </span>
            </div>
          </Col>
        </Row>
      </div>

      <div
        style={{
          padding: '14px 28px',
          background: '#fafafa',
          borderTop: '1px solid #f0f0f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <CarOutlined
            style={{
              color: '#1677ff',
              fontSize: 18,
            }}
          />

          <Text
            style={{
              color: '#666',
              fontSize: 14,
            }}
          >
            Giao hàng tiêu chuẩn
          </Text>
        </div>

        <Text
          style={{
            color: '#999',
            fontSize: 14,
          }}
        >
          {order?.paymentMethod}
        </Text>
      </div>
    </Card>
  );
}

export default OrderCard;