"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import SearchBar from "@/components/ui/SearchBar";
import Link from "next/link";
import { ProtectedRoute } from "@/components/ProtectedRoute";

export default function ProductsPage() {
  const searchParams = useSearchParams()
  const urlSearch = searchParams.get('search') || ''
  const urlCategory = searchParams.get('category') || ''

  const [searchQuery, setSearchQuery] = useState(urlSearch)
  const [filteredProducts, setFilteredProducts] = useState([])
  const [searching, setSearching] = useState(false)
  const [noResults, setNoResults] = useState(false)

  const fetchProducts = useCallback(async (query) => {
    setSearching(true)
    setNoResults(false)
    try {
      const params = new URLSearchParams()
      if (query && query.trim()) params.set('search', query.trim())
      if (urlCategory) params.set('category', urlCategory)
      const url = `${process.env.NEXT_PUBLIC_API_URL}/products?${params.toString()}`
      const res = await fetch(url, { cache: 'no-store' })
      const data = await res.json()
      setFilteredProducts(Array.isArray(data) ? data : [])
      setNoResults(Array.isArray(data) && data.length === 0)
    } catch (err) {
      console.error('Fetch failed:', err)
      setFilteredProducts([])
      setNoResults(true)
    } finally {
      setSearching(false)
    }
  }, [urlCategory])

  useEffect(() => {
    fetchProducts(searchQuery)
  }, [searchQuery, urlCategory, fetchProducts])

  return (
    <ProtectedRoute>
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8 lg:py-16">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
        {urlCategory
          ? `${urlCategory.charAt(0).toUpperCase() + urlCategory.slice(1)} Products`
          : "All Products"}
      </h1>

      <div className="mt-6 mb-8">
        <SearchBar
          onSearch={setSearchQuery}
          initialValue={urlSearch}
          placeholder="Search by name or category..."
        />
      </div>

      {searching ? (
        <p className="mt-8 text-center text-zinc-500">Searching...</p>
      ) : noResults ? (
        <p className="mt-8 text-center text-zinc-500">
          No products found for '{searchQuery}'
          {urlCategory ? ` in '${urlCategory}' category` : ''}
          <br />
          <Link href="/products" className="text-red-500 hover:underline mt-2 inline-block">Clear filters</Link>
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
        )}
      </main>
    </ProtectedRoute>
  );
}
