import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="group flex flex-col rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex h-40 items-center justify-center overflow-hidden rounded-lg bg-slate-100">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain p-3 transition group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <span className="mt-3 inline-block w-fit rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium capitalize text-indigo-600">
        {product.category}
      </span>
      <h3 className="mt-2 line-clamp-2 text-sm font-medium text-slate-900">
        {product.title}
      </h3>
      <p className="mt-auto pt-3 text-lg font-semibold text-slate-900">
        ${product.price.toFixed(2)}
      </p>
    </Link>
  )
}
