import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

export default function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    setStatus('loading')
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load product')
        return res.json()
      })
      .then((data) => {
        if (!data) throw new Error('Not found')
        setProduct(data)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [id])

  return (
    <div>
      <Link to="/" className="text-sm font-medium text-indigo-600 hover:underline">
        &larr; Back to products
      </Link>

      {status === 'loading' && (
        <p className="mt-10 text-slate-500">Loading product...</p>
      )}

      {status === 'error' && (
        <p className="mt-10 text-red-600">
          Couldn't find that product. It may not exist.
        </p>
      )}

      {status === 'ready' && product && (
        <div className="mt-6 grid grid-cols-1 gap-8 rounded-xl border border-slate-200 bg-white p-6 md:grid-cols-2">
          <div className="flex h-72 items-center justify-center rounded-lg bg-slate-100">
            <img
              src={product.image}
              alt={product.title}
              className="h-full w-full object-contain p-6"
            />
          </div>
          <div className="flex flex-col">
            <span className="w-fit rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium capitalize text-indigo-600">
              {product.category}
            </span>
            <h1 className="mt-3 text-xl font-semibold text-slate-900">
              {product.title}
            </h1>
            <p className="mt-3 text-2xl font-bold text-slate-900">
              ${product.price.toFixed(2)}
            </p>
            {product.rating && (
              <p className="mt-2 text-sm text-slate-500">
                Rating: {product.rating.rate} ({product.rating.count} reviews)
              </p>
            )}
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {product.description}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
