import { useEffect, useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'

export default function Home() {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading')
  const [query, setQuery] = useState('')

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load products')
        return res.json()
      })
      .then((data) => {
        setProducts(data)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return products
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    )
  }, [products, query])

  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-900">Products</h1>
      <p className="mt-1 text-slate-500">Browse and search the catalog.</p>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by name or category..."
        className="mt-5 w-full max-w-md rounded-lg border border-slate-300 px-4 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
      />

      {status === 'loading' && (
        <p className="mt-10 text-slate-500">Loading products...</p>
      )}

      {status === 'error' && (
        <p className="mt-10 text-red-600">
          Something went wrong loading products. Please try again later.
        </p>
      )}

      {status === 'ready' && filtered.length === 0 && (
        <p className="mt-10 text-slate-500">No products match "{query}".</p>
      )}

      {status === 'ready' && filtered.length > 0 && (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
