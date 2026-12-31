
function ProductList({
                         products,
                         onEditProduct,
                         onDeleteProduct,
                         searchTerm,
                         onSearchChange
                     }) {
    return (
        <div className="product-card product-list-card">

            <div className="product-list-header">
                <div>
                    <h2>Product List</h2>
                    <p>Manage and view all your products</p>
                </div>

                <span className="product-count">
          {products.length} Products
        </span>
            </div>

            <div className="product-search">
                <span>⌕</span>
                <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                />
            </div>

            {products.length === 0 ? (
                <p className="empty-message">
                    {searchTerm
                        ? 'No matching products found.'
                        : 'No products available. Add your first product!'}
                </p>
            ) : (
                <div className="table-container">
                    <table className="product-table">
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>Product Name</th>
                            <th>Price</th>
                            <th>Actions</th>
                        </tr>
                        </thead>

                        <tbody>
                        {products.map((product) => (
                            <tr key={product.id}>
                                <td>
                    <span className="product-id">
                      #{product.id}
                    </span>
                                </td>

                                <td>
                    <span className="product-name">
                      {product.productName}
                    </span>
                                </td>

                                <td>
                    <span className="product-price">
                      ₹{Number(product.productPrice).toLocaleString('en-IN')}
                    </span>
                                </td>

                                <td>
                                    <div className="product-actions">
                                        <button
                                            className="edit-btn"
                                            onClick={() => onEditProduct(product)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() => onDeleteProduct(product.id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}

export default ProductList
