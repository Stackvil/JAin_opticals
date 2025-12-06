import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'

export default function Search() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const { addToCart } = useCart()
  const [searchResults, setSearchResults] = useState([])

  useEffect(() => {
    if (query.trim()) {
      const filtered = products.filter((product) => {
        const searchTerm = query.toLowerCase()
        return (
          product.name.toLowerCase().includes(searchTerm) ||
          product.brand?.toLowerCase().includes(searchTerm) ||
          product.type?.toLowerCase().includes(searchTerm) ||
          product.shape?.toLowerCase().includes(searchTerm) ||
          product.category.toLowerCase().includes(searchTerm)
        )
      })
      setSearchResults(filtered)
    } else {
      setSearchResults([])
    }
  }, [query])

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
  }, [searchResults])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-slate-900 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold mb-2 text-white">Search Results</h1>
          <p className="text-slate-200">
            {query ? `Found ${searchResults.length} result${searchResults.length !== 1 ? 's' : ''} for "${query}"` : 'Enter a search term to find products'}
          </p>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!query ? (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">Please enter a search term to find products.</p>
            <Link
              to="/"
              className="text-blue-600 hover:underline mt-4 inline-block"
            >
              Continue Shopping
            </Link>
          </div>
        ) : searchResults.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">No products found for "{query}".</p>
            <Link
              to="/"
              className="text-blue-600 hover:underline mt-4 inline-block"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {searchResults.map((product) => (
              <div
                key={product.id}
                className="bg-orange-600 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow group scroll-reveal hover-lift animate-scale-in"
                style={{ animationDelay: `${searchResults.indexOf(product) * 0.05}s` }}
              >
                <Link to={`/product/${product.id}`}>
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                </Link>
                <div className="p-4">
                  <Link to={`/product/${product.id}`}>
                    <h3 className="font-semibold text-lg mb-2 line-clamp-2 hover:text-orange-200 transition-colors text-white">
                      {product.name}
                    </h3>
                  </Link>
                  {product.type && (
                    <p className="text-sm text-orange-100 mb-2">{product.type}</p>
                  )}
                  {product.shape && (
                    <p className="text-sm text-orange-100 mb-4">Shape: {product.shape}</p>
                  )}
                  <div className="flex justify-end items-center gap-2">
                    <Link
                      to={`/product/${product.id}`}
                      className="px-4 py-2 border border-orange-300 rounded hover:bg-orange-500 transition text-sm text-white"
                    >
                      View Details
                    </Link>
                    <button
                      onClick={() => addToCart(product)}
                      className="bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-4 py-2 rounded transition transform hover:scale-110 hover:shadow-lg"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

