import { Card } from 'antd';
import { Link } from 'react-router-dom';

function RelatedProductCard({ product }) {
  const { id, name, image, brand } = product;

  return (
    <Link to={`/productdetail/${id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
      <Card
        hoverable
        style={{
          width: '100%',
          borderRadius: 16,
          overflow: 'hidden',
          border: 'none',
        }}
        styles={{ body: { padding: 0 } }}
      >
        <div
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '1 / 1',
            background: '#171e29',
            overflow: 'hidden',
          }}
        >
          <img
            src={image}
            alt={name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />

          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(90deg, rgba(15, 23, 42, 0.88) 0%, rgba(15, 23, 42, 0.42) 45%, rgba(15, 23, 42, 0) 100%), linear-gradient(180deg, rgba(15, 23, 42, 0) 55%, rgba(15, 23, 42, 0.72) 100%)',
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              position: 'absolute',
              left: 24,
              right: 24,
              bottom: 24,
              zIndex: 1,
            }}
          >
            <h4
              style={{
                margin: '0 0 6px',
                color: '#ffffff',
                fontSize: 20,
                fontWeight: 600,
                lineHeight: 1.3,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {name}
            </h4>

            <div
              style={{
                color: 'rgba(255, 255, 255, 0.85)',
                fontSize: 14,
                fontWeight: 400,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span>{brand}</span>
              <span aria-hidden="true">→</span>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}

export default RelatedProductCard;
