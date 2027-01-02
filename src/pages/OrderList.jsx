import { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Card, Tabs, Button, Empty, Breadcrumb, message } from 'antd';
import AppLayout from '../components/layout/AppLayout';
import OrderCard from '../components/card/OrderCard';
import { subscribeOrdersByUserAPI } from '../features/order/orderAPI';

function MyOrders() {
  const navigate = useNavigate();
  const { profile, user } = useSelector((state) => state.auth);
  const userId = profile?.uid || user?.uid;

  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    if (!userId) {
      setOrders([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    const unsubscribe = subscribeOrdersByUserAPI(
      userId,
      (data) => {
        setOrders(data || []);
        setIsLoading(false);
        console.log('Danh sách đơn hàng:', data);
      },
      (err) => {
        console.error('Lỗi tải đơn hàng:', err);
        message.error('Không thể tải danh sách đơn hàng!');
        setOrders([]);
        setIsLoading(false);
      }
    );

    return () => {
      unsubscribe?.();
    };
  }, [userId]);

  const filteredOrders = useMemo(() => {
    if (activeTab === 'all') {
      return orders;
    }

    return orders.filter(
      (order) => (order.status || 'pending') === activeTab
    );
  }, [orders, activeTab]);

  if (!userId) {
    return (
      <AppLayout>
        <div
          style={{
            textAlign: 'center',
            padding: 60,
          }}
        >
          <Empty description="Vui lòng đăng nhập để xem đơn hàng của bạn">
            <Button
              type="primary"
              onClick={() => navigate('/login')}
            >
              Đăng nhập ngay
            </Button>
          </Empty>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <main
        style={{
          padding: '24px 50px',
        }}
      >
        <Breadcrumb style={{ marginBottom: 16 }}>
          <Breadcrumb.Item>
            <Link to="/">Trang chủ</Link>
          </Breadcrumb.Item>

          <Breadcrumb.Item>
            <Link to="/shoppingcart">Giỏ hàng</Link>
          </Breadcrumb.Item>

          <Breadcrumb.Item>
            Đơn hàng
          </Breadcrumb.Item>
        </Breadcrumb>

        <Card
          style={{
            borderRadius: 12,
            marginBottom: 20,
          }}
          styles={{
            body: {
              padding: '8px 20px 0',
            },
          }}
        >
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={[
              {
                key: 'all',
                label: `Tất cả (${orders.length})`,
              },
              {
                key: 'pending',
                label: 'Chờ xử lý',
              },
              {
                key: 'confirmed',
                label: 'Đã xác nhận',
              },
              {
                key: 'shipping',
                label: 'Đang giao',
              },
              {
                key: 'delivered',
                label: 'Hoàn thành',
              },
              {
                key: 'cancelled',
                label: 'Đã hủy',
              },
            ]}
          />
        </Card>

        {isLoading ? (
          <div
            style={{
              textAlign: 'center',
              padding: 60,
              color: '#999',
            }}
          >
            Đang tải đơn hàng...
          </div>
        ) : filteredOrders.length === 0 ? (
          <Card
            style={{
              borderRadius: 12,
            }}
          >
            <Empty description="Không có đơn hàng" />
          </Card>
        ) : (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            {filteredOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onViewDetail={() =>
                  navigate(`/orders/${order.id}`)
                }
              />
            ))}
          </div>
        )}
      </main>
    </AppLayout>
  );
}

export default MyOrders;