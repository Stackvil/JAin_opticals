import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import { useScrollReveal } from '../hooks/useScrollReveal'
import heroImage1 from '../assets/images/hero-1.png'
import heroImage2 from '../assets/images/hero-2.png'
import heroImage3 from '../assets/images/hero-3.png'
import heroImage4 from '../assets/images/hero-4.png'
import herosideImage2 from '../assets/images/heroside-2.png'
import cateyeImage from '../assets/images/Cateye.png'
import squareImage from '../assets/images/Square.png'
import rectangleImage from '../assets/images/Rectangle.png'
import pilotImage from '../assets/images/Pilot.png'
import roundImage from '../assets/images/Round.png'

export default function Home() {
  const { addToCart } = useCart()
  const featuredProducts = products.slice(0, 6)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [currentLeftImageIndex, setCurrentLeftImageIndex] = useState(0)

  const heroImages = [heroImage1, heroImage2, heroImage3, heroImage4]
  const herosideImages = [herosideImage2]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length)
    }, 2500) // Change image every 2.5 seconds

    return () => clearInterval(interval)
  }, [heroImages.length])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLeftImageIndex((prevIndex) => (prevIndex + 1) % herosideImages.length)
    }, 2500) // Change image every 2.5 seconds

    return () => clearInterval(interval)
  }, [herosideImages.length])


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
  }, [])

  const shapes = [
    { name: 'CATEYE', image: cateyeImage },
    { name: 'SQUARE', image: squareImage },
    { name: 'RECTANGLE', image: rectangleImage },
    { name: 'PILOT', image: pilotImage },
    { name: 'ROUND', image: roundImage },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-gray-700 text-white py-8 md:py-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
            {/* Text Content */}
            <div className="text-center lg:text-left animate-slide-in-left">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2 animate-fade-in-up">
                Jain Opticals
              </h1>
              <p className="text-lg md:text-xl mb-3 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>Frame your World</p>
              <p className="text-sm md:text-base mb-5 max-w-2xl mx-auto lg:mx-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                India's fastest-growing eyewear brand, with 250+ stores and 10M+ customers. 
                Since 2007, we've delivered precision eye care, crafted designs, and transparent pricing.
              </p>
              <div className="flex gap-3 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <Link
                  to="/products/eyeglasses"
                  className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg font-semibold transition text-sm hover-lift hover-glow transform hover:scale-105"
                >
                  Shop Eyeglasses
                </Link>
                <Link
                  to="/products/sunglasses"
                  className="bg-orange-600 text-white hover:bg-orange-700 px-5 py-2 rounded-lg font-semibold transition text-sm hover-lift transform hover:scale-105"
                >
                  Shop Sunglasses
                </Link>
              </div>
            </div>
            
            {/* Right Side Carousel */}
            <div className="flex justify-center lg:justify-end relative animate-slide-in-right">
              <div className="relative w-full max-w-5xl">
                {heroImages.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`Jain Opticals Hero ${index + 1}`}
                    className={`w-full h-auto rounded-lg shadow-2xl transition-opacity duration-1000 ${
                      index === currentImageIndex 
                        ? 'opacity-100 z-10 absolute inset-0' 
                        : 'opacity-0 z-0 absolute inset-0'
                    }`}
                  />
                ))}
                {/* First image for layout */}
                <img
                  src={heroImages[0]}
                  alt="Jain Opticals Hero"
                  className="w-full h-auto rounded-lg shadow-2xl opacity-0"
                  aria-hidden="true"
                />
                {/* Dots indicator */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
                  {heroImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`h-2 rounded-full transition-all ${
                        index === currentImageIndex
                          ? 'bg-white w-8'
                          : 'bg-white/50 hover:bg-white/75 w-2'
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Second Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-gray-700 text-white py-8 md:py-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
            {/* Left Side Image */}
            <div className="flex justify-center lg:justify-start relative">
              <div className="relative w-full max-w-2xl">
                <img
                  src={herosideImages[0]}
                  alt="Jain Opticals Hero Side"
                  className="w-full h-auto rounded-lg shadow-2xl"
                />
              </div>
            </div>
            
            {/* Right Side Content */}
            <div className="text-center lg:text-left">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3">
                Discover Our Collection
              </h2>
              <p className="text-base md:text-lg mb-4">
                Explore our wide range of premium eyewear designed to match your style and personality.
              </p>
              <p className="text-sm md:text-base mb-6 text-gray-300">
                From classic frames to modern designs, find the perfect pair that complements your look.
              </p>
              <div className="flex gap-3 justify-center lg:justify-start">
                <Link
                  to="/products/eyeglasses"
                  className="bg-blue-600 hover:bg-blue-700 px-6 py-2.5 rounded-lg font-semibold transition text-sm md:text-base"
                >
                  Browse Collection
                </Link>
                <Link
                  to="/products/sunglasses"
                  className="bg-orange-600 text-white hover:bg-orange-700 px-6 py-2.5 rounded-lg font-semibold transition text-sm md:text-base"
                >
                  View All
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New & Trending */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 scroll-reveal text-gray-900">New & Trending</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="group cursor-pointer scroll-reveal hover-lift animate-scale-in block"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden rounded-lg bg-gray-100 aspect-square mb-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-300" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-2">{product.brand}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Wear Your Shape */}
      <section className="py-20 bg-black text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 uppercase tracking-wide scroll-reveal">
            WEAR YOUR SHAPE
          </h2>
          <p className="text-center text-sm md:text-base mb-16 uppercase tracking-wider scroll-reveal">
            TURN UP THE HEAT IN OUR TRENDIEST SHAPES OF THE SEASON
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-12">
            {shapes.map((shape, index) => (
              <div
                key={shape.name}
                className="text-center cursor-pointer group scroll-reveal hover-lift"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Eyeglass Frame Image */}
                <div className="mb-4 flex justify-center">
                  <div className="relative w-32 h-24 md:w-40 md:h-28 group-hover:scale-110 transition-transform duration-300 animate-float" style={{ animationDelay: `${index * 0.2}s` }}>
                    <img
                      src={shape.image}
                      alt={shape.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
                <h3 className="font-semibold text-sm md:text-base uppercase tracking-wider mt-2">{shape.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* In Focus */}
      <section className="py-16 bg-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 scroll-reveal text-white">In Focus</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Crafted to Perform', desc: 'Lightweight, durable frames that move with you' },
              { title: 'Tailored for You', desc: 'Made to fit, built to flatter' },
              { title: 'Precision Eye Care', desc: 'Expert eye tests and quality lenses' },
              { title: '250+ Stores', desc: 'Visit us at locations near you' },
            ].map((item, index) => (
              <div 
                key={index} 
                className="bg-orange-500 p-6 rounded-lg scroll-reveal hover-lift transform hover:scale-105 transition-all"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="font-semibold text-lg mb-2 text-white">{item.title}</h3>
                <p className="text-orange-50">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Brands */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 scroll-reveal">Explore Our Brands</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {['Jain Opticals', 'Happster', 'Peepstar', 'Streak'].map((brand, index) => (
              <div
                key={brand}
                className="bg-gray-800 p-6 rounded-lg text-center hover:bg-gray-700 transition cursor-pointer scroll-reveal hover-lift transform hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-xl font-semibold">{brand}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: '📍', text: '250+ Retail Locations' },
              { icon: '↩️', text: 'Easy 14 day return & exchange' },
              { icon: '👁️', text: 'Precision Eye test' },
              { icon: '🛍️', text: '1000+ Styles to choose' },
            ].map((item, index) => (
              <div 
                key={index}
                className="scroll-reveal hover-lift transform hover:scale-110 transition-all"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl mb-4 animate-float" style={{ animationDelay: `${index * 0.2}s` }}>{item.icon}</div>
                <h3 className="font-semibold mb-2">{item.text}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

