import type { Order } from 'core-lib';

interface OrderSummaryProps {
  order?: Order & {
    orderItems: Array<{
      id: string;
      quantity: number;
      unitPrice: number;
      total: number;
      product: {
        name: string;
        sku: string;
      };
    }>;
    customer?: {
      name: string;
      email?: string | null;
    } | null;
    user: {
      name: string;
    };
  };
  isEditable?: boolean;
  onUpdateQuantity?: (itemId: string, newQuantity: number) => void;
  onRemoveItem?: (itemId: string) => void;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({ 
  order, 
  isEditable = false, 
  onUpdateQuantity, 
  onRemoveItem 
}) => {
  if (!order) {
    return (
      <div style={{ padding: '20px', textAlign: 'center', color: '#666' }}>
        No order selected
      </div>
    );
  }

  const formatCurrency = (amount: number) => `$${amount.toFixed(2)}`;
  const formatDate = (date: Date | string) => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleDateString() + ' ' + dateObj.toLocaleTimeString();
  };

  return (
    <div style={{ 
      border: '1px solid #ddd', 
      borderRadius: '8px', 
      padding: '20px',
      backgroundColor: '#fff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      {/* Order Header */}
      <div style={{ marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '15px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <h2 style={{ margin: 0, color: '#333' }}>Order #{order.orderNumber}</h2>
          <span style={{
            backgroundColor: getStatusColor(order.status),
            color: 'white',
            padding: '4px 12px',
            borderRadius: '16px',
            fontSize: '12px',
            fontWeight: 'bold'
          }}>
            {order.status}
          </span>
        </div>
        
        <div style={{ fontSize: '14px', color: '#666' }}>
          <p style={{ margin: '4px 0' }}>
            <strong>Cashier:</strong> {order.user.name}
          </p>
          {order.customer && (
            <p style={{ margin: '4px 0' }}>
              <strong>Customer:</strong> {order.customer.name}
              {order.customer.email && ` (${order.customer.email})`}
            </p>
          )}
          <p style={{ margin: '4px 0' }}>
            <strong>Date:</strong> {formatDate(order.createdAt)}
          </p>
        </div>
      </div>

      {/* Order Items */}
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ margin: '0 0 15px 0', color: '#333' }}>Items</h3>
        {order.orderItems.map((item) => (
          <div 
            key={item.id} 
            style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              padding: '10px 0',
              borderBottom: '1px solid #f0f0f0'
            }}
          >
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
                {item.product.name}
              </div>
              <div style={{ fontSize: '12px', color: '#666' }}>
                SKU: {item.product.sku} | Unit Price: {formatCurrency(item.unitPrice)}
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {isEditable && onUpdateQuantity ? (
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => onUpdateQuantity(item.id, parseInt(e.target.value) || 1)}
                  style={{
                    width: '60px',
                    padding: '4px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    textAlign: 'center'
                  }}
                />
              ) : (
                <span style={{ width: '60px', textAlign: 'center' }}>
                  Qty: {item.quantity}
                </span>
              )}
              
              <div style={{ width: '80px', textAlign: 'right', fontWeight: 'bold' }}>
                {formatCurrency(item.total)}
              </div>
              
              {isEditable && onRemoveItem && (
                <button
                  onClick={() => onRemoveItem(item.id)}
                  style={{
                    backgroundColor: '#f44336',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '4px 8px',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}
                >
                  ×
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Order Totals */}
      <div style={{ borderTop: '2px solid #eee', paddingTop: '15px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
          <span>Subtotal:</span>
          <span>{formatCurrency(order.subtotal)}</span>
        </div>
        
        {order.discount > 0 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', color: '#f44336' }}>
            <span>Discount:</span>
            <span>-{formatCurrency(order.discount)}</span>
          </div>
        )}
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
          <span>Tax:</span>
          <span>{formatCurrency(order.tax)}</span>
        </div>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          fontSize: '18px', 
          fontWeight: 'bold',
          borderTop: '1px solid #ddd',
          paddingTop: '10px',
          marginTop: '10px'
        }}>
          <span>Total:</span>
          <span>{formatCurrency(order.total)}</span>
        </div>
        
        {order.paymentMethod && (
          <div style={{ 
            marginTop: '10px', 
            padding: '8px', 
            backgroundColor: '#f8f9fa', 
            borderRadius: '4px',
            fontSize: '14px'
          }}>
            <strong>Payment Method:</strong> {order.paymentMethod}
          </div>
        )}
        
        {order.notes && (
          <div style={{ 
            marginTop: '10px', 
            padding: '8px', 
            backgroundColor: '#fff3cd', 
            borderRadius: '4px',
            fontSize: '14px'
          }}>
            <strong>Notes:</strong> {order.notes}
          </div>
        )}
      </div>
    </div>
  );
};

// Helper function to get status color
function getStatusColor(status: string): string {
  switch (status) {
    case 'PENDING':
      return '#ff9800';
    case 'PROCESSING':
      return '#2196f3';
    case 'COMPLETED':
      return '#4caf50';
    case 'CANCELLED':
      return '#f44336';
    case 'REFUNDED':
      return '#9c27b0';
    default:
      return '#757575';
  }
}
