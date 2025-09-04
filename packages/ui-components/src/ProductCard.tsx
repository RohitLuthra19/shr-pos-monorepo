import type { Product } from "core-lib";

interface ProductCardProps {
  product: Product & { category: { name: string } };
  onAddToCart?: (product: Product & { category: { name: string } }) => void;
  onSelect?: (product: Product & { category: { name: string } }) => void;
  showAddToCart?: boolean;
  showStock?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onSelect,
  showAddToCart = false,
  showStock = true,
}) => {
  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product);
    }
  };

  const handleSelect = () => {
    if (onSelect) {
      onSelect(product);
    }
  };

  const isLowStock = product.stockQty <= product.minStock;
  const isOutOfStock = product.stockQty <= 0;

  return (
    <div
      className={`product-card ${isOutOfStock ? "out-of-stock" : ""} ${isLowStock ? "low-stock" : ""}`}
      onClick={handleSelect}
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "16px",
        margin: "8px",
        cursor: "pointer",
        backgroundColor: isOutOfStock ? "#f5f5f5" : "#fff",
        opacity: isOutOfStock ? 0.7 : 1,
        transition: "all 0.2s ease",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div style={{ flex: 1 }}>
          <h3
            style={{
              margin: "0 0 8px 0",
              fontSize: "18px",
              fontWeight: "bold",
            }}
          >
            {product.name}
          </h3>
          <p style={{ margin: "0 0 8px 0", color: "#666", fontSize: "14px" }}>
            {product.description}
          </p>
          <div style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
            <span
              style={{
                backgroundColor: "#e3f2fd",
                color: "#1976d2",
                padding: "2px 8px",
                borderRadius: "12px",
                fontSize: "12px",
              }}
            >
              {product.category.name}
            </span>
            <span
              style={{
                backgroundColor: "#f3e5f5",
                color: "#7b1fa2",
                padding: "2px 8px",
                borderRadius: "12px",
                fontSize: "12px",
              }}
            >
              SKU: {product.sku}
            </span>
          </div>

          {showStock && (
            <div style={{ marginBottom: "8px" }}>
              <span
                style={{
                  color: isOutOfStock
                    ? "#d32f2f"
                    : isLowStock
                      ? "#f57c00"
                      : "#388e3c",
                  fontSize: "14px",
                  fontWeight: "bold",
                }}
              >
                Stock: {product.stockQty}
                {isLowStock && !isOutOfStock && " (Low)"}
                {isOutOfStock && " (Out of Stock)"}
              </span>
            </div>
          )}

          <div
            style={{ fontSize: "20px", fontWeight: "bold", color: "#2e7d32" }}
          >
            ${product.price.toFixed(2)}
          </div>
        </div>

        {showAddToCart && onAddToCart && !isOutOfStock && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAddToCart();
            }}
            disabled={isOutOfStock}
            style={{
              backgroundColor: "#4caf50",
              color: "white",
              border: "none",
              borderRadius: "4px",
              padding: "8px 12px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "bold",
              transition: "background-color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#45a049";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#4caf50";
            }}
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};
