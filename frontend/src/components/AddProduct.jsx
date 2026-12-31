
import { useEffect, useState } from 'react'

function AddProduct({
                        onAddProduct,
                        editingProduct,
                        onUpdateProduct,
                        onCancelEdit
                    }) {

    const [productName, setProductName] = useState('')
    const [productPrice, setProductPrice] = useState('')

    useEffect(() => {
        if (editingProduct) {
            setProductName(editingProduct.productName)
            setProductPrice(String(editingProduct.productPrice))
        } else {
            setProductName('')
            setProductPrice('')
        }
    }, [editingProduct])

    const handleSubmit = (e) => {
        e.preventDefault()

        const productData = {
            productName: productName.trim(),
            productPrice: Number(productPrice)
        }

        if (editingProduct) {
            onUpdateProduct({
                ...editingProduct,
                ...productData
            })
        } else {
            onAddProduct(productData)
        }

        setProductName('')
        setProductPrice('')
    }

    return (
        <div className="product-card add-product-card">

            <h2>
                {editingProduct ? 'Edit Product' : 'Add New Product'}
            </h2>

            <form className="product-form" onSubmit={handleSubmit}>

                <div className="form-group">
                    <label>Product Name</label>
                    <input
                        type="text"
                        placeholder="Enter product name"
                        value={productName}
                        onChange={(e) => setProductName(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Product Price (₹)</label>
                    <input
                        type="number"
                        placeholder="Enter product price"
                        value={productPrice}
                        onChange={(e) => setProductPrice(e.target.value)}
                        min="0.01"
                        step="0.01"
                        required
                    />
                </div>

                <div className="form-buttons">
                    <button type="submit">
                        {editingProduct ? 'Update Product' : '+ Add Product'}
                    </button>

                    {editingProduct && (
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={onCancelEdit}
                        >
                            Cancel
                        </button>
                    )}
                </div>

            </form>
        </div>
    )
}

export default AddProduct
