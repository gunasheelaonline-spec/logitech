import React, { useMemo, useEffect, useState, useCallback } from "react";
import CartItem from "./CartItem";
import "./cart.css";

const API_URL = "https://dummyjson.com/carts/1";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [initialCart, setInitialCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [originalProducts, setOriginalProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("none");
  const [discount, setDiscount] = useState(0);
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setOriginalProducts(data.products);
      })
      .catch((err) => console.error(err));
  }, []);

  const updateQty = useCallback((id, delta) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item,
      ),
    );
  }, []);

  const handleSearch = (value) => {
    setSearch(value);
  };

  const removeItem = useCallback((id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const resetSearch = () => {
    setProducts(originalProducts);
    setSearch("");
    setSort("none");
    setDiscount(0);
  };

  const resetCart = () => {
    setProducts(originalProducts);
  };

  const getFinalPrice = (item) => {
    const offer = item.discountPercentage;
    if (offer > 0) {
      return Number((item.price - (item.price * offer) / 100).toFixed(2));
    }
    return item.price;
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300); // delay in ms

    return () => clearTimeout(timer); // cleanup
  }, [search]);

  const filteredProducts = useMemo(() => {
    let filtered = products.filter((p) =>
      p.title.toLowerCase().includes(debouncedSearch.toLowerCase()),
    );

    if (sort === "priceLow") {
      filtered.sort((a, b) => getFinalPrice(a) - getFinalPrice(b));
    } else if (sort === "priceHigh") {
      filtered.sort((a, b) => getFinalPrice(b) - getFinalPrice(a));
    }

    return [...filtered];
  }, [products, debouncedSearch, sort]);

  const total = useMemo(() => {
    return filteredProducts.reduce(
      (sum, item) => sum + getFinalPrice(item) * item.quantity,
      0,
    );
  }, [filteredProducts]);

  const cartItemCnt = filteredProducts.length;

  return (
    <div className="cart-container">
      <h1 tabIndex="0">Shopping Cart</h1>

      <div className="searchdiv">
        <input
          id="search"
          aria-label="Search products"
          className="search-input"
          placeholder="Search..."
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
        />

        <select
          id="sort"
          aria-label="Sort products"
          className="sort-select"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="none">Sort</option>
          <option value="priceLow">Price Low → High</option>
          <option value="priceHigh">Price High → Low</option>
        </select>

        <button
          onClick={resetSearch}
          aria-label="Reset search and Filters"
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Reset
        </button>
      </div>

      <div className="product-info">
        <div className="product-info-cart">
          <p>
            Cart contains {cartItemCnt}{" "}
            {cartItemCnt > 1 || cartItemCnt == 0 ? "products" : "product"}
          </p>
        </div>

        <div className="right">
          <h2 aria-live="polite">Total: ${total.toFixed(2)}</h2>
        </div>
      </div>

      <div className="cart-list">
        {filteredProducts.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onUpdate={updateQty}
            onRemove={removeItem}
            finalPrice={getFinalPrice(item)}
          />
        ))}
      </div>

      <div className="cart-footer">
        <button onClick={resetCart} className="reset-btn">
          Reset
        </button>
      </div>
    </div>
  );
}
