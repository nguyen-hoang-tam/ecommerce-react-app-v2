import { useState } from 'react';
import { ConfigProvider } from 'antd';
import { Layout, Menu, Button, Space, message, Input } from 'antd';
import FullFooter  from './footer/FullFooter';
import MinimalFooter from './footer/MinimalFooter';
import { Link, useNavigate, useLocation, matchPath } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { UserOutlined,HeartOutlined, LogoutOutlined, ShoppingCartOutlined, HomeOutlined, DeleteOutlined, FileTextOutlined, ShoppingOutlined } from '@ant-design/icons';
import { doc, deleteDoc } from 'firebase/firestore'; 
import { deleteUser } from 'firebase/auth'; 
import ConfirmModal from '../modal/ConfirmModal'
import { logoutAPI } from '@/features/auth/authAPI';
import { authLogout } from '@/features/auth/authSlice';
import { clearCart } from '@/features/cart';
import { auth, db } from '@/lib/firebase';

const { Header, Content } = Layout;
const { Search } = Input;

function AppLayout({ children }) {
  const { profile } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const MINIMAL_FOOTER_ROUTES = [
  '/payment/:id',
  '/shoppingcart',
  '/orderlist',
];

const { pathname } = useLocation();

const isMinimalFooter = MINIMAL_FOOTER_ROUTES.some((pattern) =>
  matchPath({ path: pattern, end: false }, pathname.toLowerCase())
);

  const [searchTerm, setSearchTerm] = useState('');
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    if (value.trim()) {
      navigate(`/home?q=${encodeURIComponent(value.trim())}`);
    } else {
      navigate('/home'); 
    }
  };

  const handleLogout = async () => {
    try {
      await logoutAPI();
      dispatch(authLogout());
      dispatch(clearCart());
      message.success('Đăng xuất thành công!');
      navigate('/login');
    } catch (error) {
      message.error('Có lỗi xảy ra khi đăng xuất!');
    }
  };

  const deleteAccountAPI = async () => {
    const user = auth.currentUser;
    if (!user) throw new Error('Không tìm thấy người dùng hiện tại.');
    await deleteDoc(doc(db, 'users', user.uid));
    await deleteUser(user);
  };

  const handleDelete = async () => {
    try {
      setLoading(true);
      await deleteAccountAPI();
      dispatch(authLogout());
      dispatch(clearCart());
      setOpen(false);
      message.success('Xóa tài khoản thành công!');
      navigate('/login');
    } catch (error) {
      setOpen(false);
      console.error(error);
      message.error(error.code === 'auth/requires-recent-login' ? 'Vui lòng đăng nhập lại để xác nhận xóa tài khoản.' : 'Có lỗi xảy ra khi xóa tài khoản!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center', padding: '0 px', background: '#001529', position: 'sticky', top: 0, zIndex: 1000, width: '100%' }}>
        
        <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
          <h3 to="/home" style={{ color: '#fff', fontSize: 20, fontWeight: '700',letterSpacing: '0.5px', textDecoration: 'none', minWidth: 0, margin: 0, marginRight: '50px' }}> EYEWEAR.</h3>
          <Menu theme="dark" mode="horizontal" style={{ flex: 1, borderBottom: 'none', minWidth: 0 }} selectedKeys={[]}>
            <Menu.Item key="home" icon={<HomeOutlined />}><Link to="/home">Home</Link></Menu.Item>
            <Menu.Item key="cart" icon={<ShoppingCartOutlined />}><Link to="/shoppingcart">Shopping Cart</Link></Menu.Item>
            <Menu.Item key="orders" icon={<FileTextOutlined />}><Link to="/orderlist">My Orders</Link></Menu.Item>
          </Menu>
        </div>

<ConfigProvider
  theme={{
    components: {
      Input: {
        width: '100px',
        colorBgContainer: '#303D50',
        colorText: '#ffffff',
        colorTextPlaceholder: '#B3BDCC', 
        colorBorder: '#3e4d63',
        hoverBorderColor: '#60a5fa',
        activeBorderColor: '#3b82f6',
      },
      Button: {
        defaultBg: '#303D50',
        defaultColor: '#ffffff',
        defaultBorderColor: '#3e4d63',
      },
    },
  }}
>
  <Search
  style={{ maxWidth: 250, marginRight: '12px' }}
    onChange={handleInputChange}
    placeholder="Tìm kiếm gọng kính"
    size="middle"
    value={searchTerm}
  />
</ConfigProvider>

          <div
          style={{ display: 'flex', alignItems: 'center', marginRight: '12px' }}>
           <Button 
           style={{ 
            background: '#3e4d63',
            color: '#ffffff',
            borderColor: '#3e4d63',
           }}
           type="dashed" danger icon={<HeartOutlined />}></Button>
        </div>

      <div
          style={{ display: 'flex', alignItems: 'center', marginRight: '12px' }}>
           <Button 
           style={{ 
            background: '#3e4d63',
            color: '#ffffff',
            borderColor: '#3e4d63',
           }}
           type="dashed" danger icon={<ShoppingOutlined />}></Button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center'}}>
          {profile ? (
            <Space style={{gap: '12px'}} size="middle">
              <Button type="primary" danger icon={<LogoutOutlined />} onClick={handleLogout}></Button>
              <Button danger icon={<DeleteOutlined />} onClick={() => setOpen(true)}></Button>
            </Space>
          ) : (
            <Link to="/login"><Button type="primary" icon={<UserOutlined />}>Login</Button></Link>
          )}
        </div>
      </Header>

      <Content style={{ padding: '24px 140px' }}>{children}</Content>

      <ConfirmModal
        open={open}
        title="Xác nhận xóa tài khoản"
        content="Bạn có chắc chắn muốn xóa tài khoản này không? Hành động này không thể hoàn tác."
        okText="Xóa tài khoản"
        cancelText="Hủy"
        type="danger"
        loading={loading}
        onConfirm={handleDelete}
        onCancel={() => setOpen(false)}
      />

      {isMinimalFooter ? (
        <MinimalFooter />
      ) : (
        <FullFooter
          style={{ position: 'sticky', bottom: 0, zIndex: 1000, width: '100%' }}
        />
      )}
    </Layout>
  );
}

export default AppLayout;