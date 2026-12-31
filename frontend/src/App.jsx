
import { useState, useEffect } from 'react'
import Header from './components/Header'
import AddProduct from './components/AddProduct'
import ProductList from './components/ProductList'
import Sidebar from './components/Sidebar'
import './App.css'

function App() {

  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  // Product state
  const [products, setProducts] = useState([])

  const [editingProduct, setEditingProduct] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  // Fetch products from backend
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}/api/products/all`)
        .then((response) => {
          if (!response.ok) {
            throw new Error('Failed to fetch products')
          }
          return response.json()
        })
        .then((data) => {
          setProducts(data)
        })
        .catch((error) => {
          console.error('Error fetching products:', error)
        })
  }, [])

  // Add product

  const handleAddProduct = async (newProduct) => {
    setMessage('')
    setError('')

    try {
      const response = await fetch(
          `${import.meta.env.VITE_API_BASE_URL}/api/products/add`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(newProduct)
          }
      )

      if (!response.ok) {
        throw new Error('Failed to add product')
      }

      const savedProduct = await response.json()

      setProducts((current) => [...current, savedProduct])

      setMessage('Product added successfully!')

    } catch (error) {
      console.error('Error adding product:', error)
      setError(error.message || 'Unable to add product.')
    }
  }

  // Select product for editing
  const handleEditProduct = (product) => {
    setEditingProduct(product)
  }

  // Update product
  const handleUpdateProduct = async (updatedProduct) => {
    setMessage('')
    setError('')

    try {
      const response = await fetch(
          `${import.meta.env.VITE_API_BASE_URL}/api/products/update/${updatedProduct.id}`,
          {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              productName: updatedProduct.productName,
              productPrice: updatedProduct.productPrice
            })
          }
      )

      if (!response.ok) {
        throw new Error('Failed to update product')
      }

      const savedProduct = await response.json()

      setProducts((current) =>
          current.map((product) =>
              product.id === savedProduct.id ? savedProduct : product
          )
      )

      setEditingProduct(null)

      setMessage('Product updated successfully!')

    } catch (error) {
      console.error('Error updating product:', error)
      setError(error.message || 'Unable to update product.')
    }
  }

  // Delete product
  const handleDeleteProduct = async (id) => {
    setMessage('')
    setError('')

    try {
      const response = await fetch(
          `${import.meta.env.VITE_API_BASE_URL}/api/products/remove/${id}`,
          {
            method: 'DELETE'
          }
      )

      if (!response.ok) {
        throw new Error(await response.text())
      }

      setProducts((current) =>
          current.filter((product) => product.id !== id)
      )

      if (editingProduct?.id === id) {
        setEditingProduct(null)
      }

      setMessage('Product deleted successfully!')

    } catch (error) {
      console.error('Error deleting product:', error)
      setError(error.message || 'Unable to delete product.')
    }
  }


  // Cancel editing
  const handleCancelEdit = () => {
    setEditingProduct(null)
  }

  // Calculate total product value
  const totalValue = products.reduce(
      (total, product) => total + Number(product.productPrice),
      0
  )

  // Search products
  const filteredProducts = products.filter((product) =>
      product.productName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  useEffect(() => {
    if (!message && !error) return

    const timer = setTimeout(() => {
      setMessage('')
      setError('')
    }, 3000)

    return () => clearTimeout(timer)
  }, [message, error])

  return (
      <div className="app-layout">

        <Sidebar />

        <main className="main-content">
          <div className="app-container">
            <Header />
            {message && (
                <p className="success-message">{message}</p>
            )}

            {error && (
                <p className="error-message">{error}</p>
            )}

            <div className="dashboard-summary">
              <div className="summary-card">
                <p>Total Products</p>
                <h2>{products.length}</h2>
              </div>

              <div className="summary-card">
                <p>Total Value</p>
                <h2>₹{totalValue.toLocaleString('en-IN')}</h2>
              </div>
            </div>

            <AddProduct
                onAddProduct={handleAddProduct}
                editingProduct={editingProduct}
                onUpdateProduct={handleUpdateProduct}
                onCancelEdit={handleCancelEdit}
            />

            <ProductList
                products={filteredProducts}
                onEditProduct={handleEditProduct}
                onDeleteProduct={handleDeleteProduct}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
            />

          </div>
        </main>

      </div>
  )
}

export default App
