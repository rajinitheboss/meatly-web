import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ProductCatalog from '@/components/products/ProductCatalog'

export default function Products() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16">
        {/* Hero */}
        <div className="bg-brand-surface border-b border-brand-border py-10">
          <div className="container-main">
            <p className="text-brand-red text-sm font-semibold uppercase tracking-widest mb-2">Our Products</p>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-brand-cream mb-3">
              Premium Cuts. Every Time.
            </h1>
            <p className="text-brand-muted max-w-xl">
              Hand-selected chicken, mutton & seafood. No hormones, no preservatives — just the finest quality meat, hygienically packed and delivered cold.
            </p>
          </div>
        </div>

        <ProductCatalog />
      </main>
      <Footer />
    </div>
  )
}
