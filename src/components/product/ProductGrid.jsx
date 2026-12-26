import { Empty, Skeleton } from 'antd';

function Grid({
  items = [],
  isLoading = false,
  renderItem,
  emptyText = 'Chưa có dữ liệu',
  skeletonCount = 5,
  skeletonHeight = 220,
}) {
  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: 24,
  };

  if (isLoading) {
    return (
      <div style={gridStyle}>
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <div key={i}>
            <Skeleton.Image active style={{ width: '100%', height: skeletonHeight }} />
            <Skeleton active paragraph={{ rows: 2 }} />
          </div>
        ))}
      </div>
    );
  }

  if (!items.length) {
    return <Empty description={emptyText} style={{ padding: 60 }} />;
  }

  return (
    <div style={gridStyle}>
      {items.map((item) => (
        <div key={item.id}>
          {renderItem(item)}
        </div>
      ))}
    </div>
  );
}

export default Grid;