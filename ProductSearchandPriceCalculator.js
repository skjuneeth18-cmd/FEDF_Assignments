import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
} from "react";

// Child Component
function ProductItem({ product, removeProduct }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        margin: "10px 0",
        borderRadius: "5px",
      }}
    >
      <h4>{product.name}</h4>
      <p>Price: ₹{product.price}</p>

      <button onClick={() => removeProduct(product.id)}>
        Remove
      </button>
    </div>
  );
}

export default function ProductDashboard() {
  // useState
  const [products, setProducts] = useState([
    { id: 1, name: "Laptop", price: 55000 },
    { id: 2, name: "Mobile", price: 25000 },
    { id: 3, name: "Mouse", price: 800 },
    { id: 4, name: "Keyboard", price: 1200 },
  ]);

  const [search, setSearch] = useState("");
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");

  // useRef
  const searchInputRef = useRef(null);

  // useEffect
  useEffect(() => {
    document.title = `Searching: ${search}`;
  }, [search]);

  // useMemo - filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  // useMemo - total price
  const totalPrice = useMemo(() => {
    return filteredProducts.reduce(
      (total, product) => total + product.price,
      0
    );
  }, [filteredProducts]);

  // Add Product
  const addProduct = () => {
    if (!productName || !productPrice) return;

    const newProduct = {
      id: Date.now(),
      name: productName,
      price: Number(productPrice),
    };

    setProducts([...products, newProduct]);
    setProductName("");
    setProductPrice("");
  };

  // useCallback
  const removeProduct = useCallback((id) => {
    setProducts((prevProducts) =>
      prevProducts.filter((product) => product.id !== id)
    );
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>🛍 Product Search Dashboard</h1>

      {/* Search */}
      <input
        ref={searchInputRef}
        type="text"
        placeholder="Search Product"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button
        onClick={() => searchInputRef.current.focus()}
        style={{ marginLeft: "10px" }}
      >
        Focus Search
      </button>

      <hr />

      {/* Add Product */}
      <h3>Add Product</h3>

      <input
        type="text"
        placeholder="Product Name"
        value={productName}
        onChange={(e) => setProductName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Price"
        value={productPrice}
        onChange={(e) => setProductPrice(e.target.value)}
        style={{ marginLeft: "10px" }}
      />

      <button
        onClick={addProduct}
        style={{ marginLeft: "10px" }}
      >
        Add Product
      </button>

      <hr />

      <h3>Available Products</h3>

      {filteredProducts.length > 0 ? (
        filteredProducts.map((product) => (
          <ProductItem
            key={product.id}
            product={product}
            removeProduct={removeProduct}
          />
        ))
      ) : (
        <p>No products found.</p>
      )}

      <hr />

      <h2>Total Price of Displayed Products: ₹{totalPrice}</h2>
    </div>
  );
}