import AppLayout from '../components/layout/AppLayout';
import {
  Card,
  Row,
  Col,
  Typography,
  Button,
  Divider,
  Image,
  Breadcrumb,
  Spin,
  Checkbox,
  message,
} from 'antd';
import {
  ArrowRightOutlined,
  ShoppingCartOutlined,
  TagOutlined,
} from '@ant-design/icons';
import { getVouchersAPI } from '@/features/voucher/voucherAPI';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import {
  fetchProducts,
  fetchProductById,
} from '@/features/product/productSlice';
import { Grid, RelatedProductCard } from '../components/product';
import { addToCart } from '@/features/cart';

const { Title, Text, Paragraph } = Typography;

function ProductDetail() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams();

  const [selectedVoucher, setSelectedVoucher] = useState(null);
  const [vouchers, setVouchers] = useState([]);

  const { profile } = useSelector((state) => state.auth);

  const {
    currentProduct: product,
    items,
    isLoading,
    error,
  } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProductById(id));
    dispatch(fetchProducts());
  }, [dispatch, id]);

  useEffect(() => {
    if (!profile?.uid) return;

    const fetchVouchers = async () => {
      try {
        const data = await getVouchersAPI(profile.uid);
        setVouchers(data);
      } catch (err) {
        console.error('Lỗi fetch vouchers:', err);
      }
    };

    fetchVouchers();
  }, [profile?.uid]);

  const relatedProducts = items
    .filter((p) => p.id !== id)
    .slice(0, 6);

  const handleSelectVoucher = (voucher) => {
    setSelectedVoucher(voucher);
  };

  const handleClickCard = () => {
    if (selectedVoucher) {
      message.success('Đã chọn mã giảm giá: ' + selectedVoucher.code);
    }
    navigate(`/Payment/${id}`,
    { state: { selectedVoucher } },
  );
  };

  const handleAddToCart = () => {
    const cartItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      brand: product.brand,
      sold: product.sold,
      quantity: 1,
    };

    dispatch(addToCart(cartItem));
    navigate(`/addtocart/${id}`);
  };

  if (error) {
    return <p>Lỗi: {error}</p>;
  }

  if (isLoading || !product) {
    return (
      <AppLayout>
        <div
          style={{
            height: 400,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Spin size="large" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <main
        style={{
          maxWidth: 1400,
          margin: '0 auto',
          padding: '24px 40px 60px',
        }}
      >
        <Breadcrumb style={{ marginBottom: 20 }}>
          <Breadcrumb.Item>
            <Link to="/home">Trang chủ</Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>Sản phẩm</Breadcrumb.Item>
          <Breadcrumb.Item>{product.brand}</Breadcrumb.Item>
          <Breadcrumb.Item>{product.name}</Breadcrumb.Item>
        </Breadcrumb>

        <Card
          style={{
            borderRadius: 16,
            border: '1px solid #f0f0f0',
            overflow: 'hidden',
          }}
          styles={{
            body: {
              padding: 32,
            },
          }}
        >
          <Row gutter={[56, 48]}>
            <Col xs={24} lg={12}>
              <div
                style={{
                  background: '#fafafa',
                  borderRadius: 14,
                  overflow: 'hidden',
                }}
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  preview
                  style={{
                    width: '100%',
                    aspectRatio: '1 / 1',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </div>
            </Col>

            <Col xs={24} lg={12}>
              <Text
                style={{
                  fontSize: 13,
                  color: '#888',
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                }}
              >
                {product.brand}
              </Text>

              <Title
                level={2}
                style={{
                  margin: '6px 0 16px',
                  fontWeight: 700,
                  fontSize: 30,
                  lineHeight: 1.3,
                }}
              >
                {product.name}
              </Title>

              <Divider style={{ margin: '16px 0 20px' }} />

              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 12,
                  marginBottom: 20,
                  flexWrap: 'wrap',
                }}
              >
                <span
                  style={{
                    fontSize: 32,
                    fontWeight: 700,
                    color: '#111',
                    lineHeight: 1,
                  }}
                >
                  {product.price?.toLocaleString('vi-VN')}đ
                </span>

                {product.originalPrice && (
                  <span
                    style={{
                      color: '#999',
                      fontSize: 15,
                      fontWeight: 400,
                      textDecoration: 'line-through',
                    }}
                  >
                    Giá gốc{' '}
                    {product.originalPrice?.toLocaleString('vi-VN')}đ
                  </span>
                )}
              </div>

              <Paragraph
                style={{
                  marginBottom: 24,
                  color: '#666',
                  lineHeight: 1.8,
                  fontSize: 15,
                }}
              >
                {product.description}
              </Paragraph>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: 12,
                  marginBottom: 24,
                  padding: '14px 16px',
                  background: '#fafafa',
                  borderRadius: 10,
                }}
              >
                <div>
                  <div style={{ color: '#999', fontSize: 12 }}>
                    Danh mục
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      fontWeight: 600,
                      color: '#222',
                    }}
                  >
                    {product.brand}
                  </div>
                </div>

                <div>
                  <div style={{ color: '#999', fontSize: 12 }}>
                    Đã bán
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      fontWeight: 600,
                      color: '#222',
                    }}
                  >
                    {product.sold}
                  </div>
                </div>

                <div>
                  <div style={{ color: '#999', fontSize: 12 }}>
                    Tồn kho
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      fontWeight: 600,
                      color: '#222',
                    }}
                  >
                    {product.stock}
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 12,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      fontSize: 16,
                      fontWeight: 600,
                      color: '#222',
                    }}
                  >
                    <TagOutlined />
                    Mã giảm giá
                  </div>

                  {selectedVoucher && (
                    <Text
                      style={{
                        fontSize: 12,
                        color: '#52c41a',
                      }}
                    >
                      Đã chọn
                    </Text>
                  )}
                </div>

                {vouchers.length === 0 ? (
                  <div
                    style={{
                      textAlign: 'center',
                      border: '1px dashed #d9d9d9',
                      borderRadius: 10,
                      color: '#999',
                      fontSize: 13,
                      padding: 20,
                    }}
                  >
                    Không có mã giảm giá nào
                  </div>
                ) : (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                      gap: 10,
                    }}
                  >
                    {vouchers.map((voucher) => {
                      const isSelected =
                        selectedVoucher?.id === voucher.id;

                      return (
                        <div
                          key={voucher.id}
                          onClick={() => handleSelectVoucher(voucher)}
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            minWidth: 0,
                            minHeight: 120,
                            padding: 12,
                            border: isSelected
                              ? '1px solid #2a8ae4'
                              : '1px solid #e5e5e5',
                            borderRadius: 10,
                            background: isSelected
                              ? '#f5f9ff'
                              : '#fff',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              justifyContent: 'space-between',
                              gap: 8,
                            }}
                          >
                            <div
                              style={{
                                width: 32,
                                height: 32,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: 8,
                                background: isSelected
                                  ? '#ffffff'
                                  : '#ffffff',
                                color: '#1677ff',
                                fontSize: 16,
                                flexShrink: 0,
                              }}
                            >
                              <TagOutlined />
                            </div>

                            <Checkbox checked={isSelected} />
                          </div>

                          <div
                            style={{
                              marginTop: 10,
                              minWidth: 0,
                            }}
                          >
                            <div
                              style={{
                                color: '#222',
                                fontSize: 14,
                                fontWeight: 600,
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                              }}
                            >
                              {voucher.code}
                            </div>

                            <div
                              style={{
                                color: '#999',
                                fontSize: 11,
                                marginTop: 5,
                                lineHeight: 1.4,
                              }}
                            >
                              Đơn tối thiểu{' '}
                              {voucher.minOrder?.toLocaleString('vi-VN')}đ
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div
                style={{
                  display: 'flex',
                  gap: 12,
                }}
              >
                <Button
                  onClick={handleAddToCart}
                  size="large"
                  icon={<ShoppingCartOutlined />}
                  style={{
                    height: 46,
                    flex: 1,
                    borderRadius: 8,
                    borderColor: '#111',
                    color: '#111',
                    fontWeight: 500,
                  }}
                >
                  Thêm vào giỏ
                </Button>

                <Button
                  onClick={handleClickCard}
                  type="primary"
                  size="large"
                  style={{
                    height: 46,
                    flex: 1,
                    borderRadius: 8,
                    background: '#111',
                    borderColor: '#111',
                    fontWeight: 500,
                  }}
                >
                  Mua ngay
                </Button>
              </div>
            </Col>
          </Row>
        </Card>

        <section style={{ marginTop: 56 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 24,
            }}
          >
            <div>
              <h2
                style={{
                  fontSize: 24,
                  fontWeight: 600,
                  margin: 0,
                  color: '#111',
                }}
              >
                Sản phẩm liên quan
              </h2>
            </div>

            <Link
              to="/shop"
              style={{
                color: '#111',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 14,
              }}
            >
              Xem tất cả
              <ArrowRightOutlined />
            </Link>
          </div>

          <Grid
            items={relatedProducts}
            isLoading={isLoading}
            columns={{
              xs: 24,
              sm: 12,
              md: 8,
              lg: 4,
            }}
            renderItem={(p) => (
              <RelatedProductCard product={p} />
            )}
          />
        </section>
      </main>
    </AppLayout>
  );
}

export default ProductDetail;