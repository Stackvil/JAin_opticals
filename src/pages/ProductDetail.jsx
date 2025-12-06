import { useParams, Link, useNavigate } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import { useEffect } from 'react'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const product = products.find((p) => p.id === parseInt(id))

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    )

    const elements = document.querySelectorAll('.scroll-reveal')
    elements.forEach((el) => observer.observe(el))

    return () => {
      elements.forEach((el) => observer.unobserve(el))
    }
  }, [])

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Product Not Found</h2>
          <p className="text-gray-600 mb-8">The product you're looking for doesn't exist.</p>
          <Link
            to="/"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition inline-block"
          >
            Go Back Home
          </Link>
        </div>
      </div>
    )
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-slate-900 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate(-1)}
            className="mb-4 flex items-center gap-2 text-slate-200 hover:text-white transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                clipRule="evenodd"
              />
            </svg>
            <span>Back</span>
          </button>
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-slate-200 hover:text-white">
              Home
            </Link>
            <span className="text-slate-400">/</span>
            <Link
              to={`/products/${product.category}`}
              className="text-slate-200 hover:text-white capitalize"
            >
              {product.category.replace('-', ' ')}
            </Link>
            <span className="text-slate-400">/</span>
            <span className="text-white font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Detail */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="scroll-reveal">
            <div className="relative bg-orange-600 rounded-lg shadow-lg overflow-hidden group">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="scroll-reveal">
            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
            
            {product.brand && (
              <p className="text-xl text-gray-600 mb-4">Brand: {product.brand}</p>
            )}

            {product.type && (
              <div className="mb-4">
                <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mr-2">
                  {product.type}
                </span>
                {product.shape && (
                  <span className="inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                    {product.shape} Shape
                  </span>
                )}
              </div>
            )}

            <div className="border-t border-b py-6 my-6">
              <h3 className="text-lg font-semibold mb-4">Product Details</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center">
                  <span className="font-medium w-32">Category:</span>
                  <span className="capitalize">{product.category.replace('-', ' ')}</span>
                </li>
                {product.type && (
                  <li className="flex items-center">
                    <span className="font-medium w-32">Type:</span>
                    <span>{product.type}</span>
                  </li>
                )}
                {product.shape && (
                  <li className="flex items-center">
                    <span className="font-medium w-32">Shape:</span>
                    <span>{product.shape}</span>
                  </li>
                )}
                {product.brand && (
                  <li className="flex items-center">
                    <span className="font-medium w-32">Brand:</span>
                    <span>{product.brand}</span>
                  </li>
                )}
              </ul>
            </div>

            <div className="flex gap-4 mb-8">
              <button
                onClick={() => {
                  addToCart(product)
                  navigate('/cart')
                }}
                className="flex-1 bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold transition transform hover:scale-105 hover:shadow-lg"
              >
                Add to Cart
              </button>
              <button
                onClick={() => addToCart(product)}
                className="px-6 py-3 border-2 border-blue-600 text-blue-600 hover:bg-blue-50 rounded-lg font-semibold transition transform hover:scale-105"
              >
                Quick Add
              </button>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-2">Why Choose This Product?</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Premium quality materials</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Comfortable fit and design</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Durable and long-lasting</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Expert craftsmanship</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 scroll-reveal">
            <h2 className="text-3xl font-bold mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct, index) => (
                <Link
                  key={relatedProduct.id}
                  to={`/product/${relatedProduct.id}`}
                  className="bg-orange-600 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow group scroll-reveal hover-lift animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative overflow-hidden aspect-square bg-gray-100">
                    <img
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-2 line-clamp-2 text-white">
                      {relatedProduct.name}
                    </h3>
                    {relatedProduct.type && (
                      <p className="text-sm text-orange-100 mb-2">{relatedProduct.type}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

