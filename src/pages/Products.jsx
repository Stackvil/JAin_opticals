import { useParams, Link } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import { useState, useEffect } from 'react'

export default function Products() {
  const { category } = useParams()
  const { addToCart } = useCart()
  const [filter, setFilter] = useState('all')

  const categoryProducts = products.filter(
    (p) => p.category === category
  )

  const filteredProducts = filter === 'all'
    ? categoryProducts
    : categoryProducts.filter((p) => {
        if (filter === 'Jain Opticals') return p.brand === 'Jain Opticals'
        if (filter === 'happster') return p.brand === 'Happster'
        if (filter === 'peepstar') return p.brand === 'Peepstar'
        if (filter === 'streak') return p.brand === 'Streak'
        if (filter === 'airvue') return p.brand === 'Airvue'
        if (filter === 'seed') return p.brand === 'Seed'
        return true
      })

  const categoryName = category
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

  // Scroll reveal effect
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
  }, [filteredProducts])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-slate-900 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold mb-2 text-white">{categoryName}</h1>
          <p className="text-slate-200">
            Discover our collection of {categoryName.toLowerCase()}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg transition ${
              filter === 'all'
                ? 'bg-orange-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            All
          </button>
          {['Jain Opticals', 'Happster', 'Peepstar', 'Streak', 'Airvue', 'Seed']
            .filter((brand) =>
              categoryProducts.some((p) => p.brand === brand)
            )
            .map((brand) => (
              <button
                key={brand}
                onClick={() => setFilter(brand.toLowerCase())}
                className={`px-4 py-2 rounded-lg transition ${
                  filter === brand.toLowerCase()
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {brand}
              </button>
            ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">No products found in this category.</p>
            <Link
              to="/"
              className="text-blue-600 hover:underline mt-4 inline-block"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-orange-600 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow group scroll-reveal hover-lift animate-scale-in"
                style={{ animationDelay: `${filteredProducts.indexOf(product) * 0.05}s` }}
              >
                <Link to={`/product/${product.id}`}>
                  <div className="relative overflow-hidden aspect-square bg-gray-100">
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

