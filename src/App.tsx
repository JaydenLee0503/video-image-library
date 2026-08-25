import { Route, Routes } from 'react-router-dom'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Gallery } from './pages/Gallery'
import { getAssets } from './lib/assets'
import { Upload } from './pages/Upload'
import { About } from './pages/About'
import { NotFound } from './pages/NotFound'
import { KitchenSink } from './pages/KitchenSink'
import { AssetDetailPage } from './pages/AssetDetailPage'


export default function App() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="skip-link press border-2 border-ink bg-highlight px-3 py-2 font-display text-display-sm text-ink no-underline">
        Skip to content
      </a>
      <Header assetCount={getAssets().length} />
      <main id="main" className="flex-1">
        <Routes>
          <Route path="/" element={<Gallery />} />
          <Route path="/asset/:id" element={<AssetDetailPage />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/about" element={<About />} />
          {/* Temporary: primitives reference, unlinked from nav. Removed in step 5. */}
          <Route path="/kitchen-sink" element={<KitchenSink />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
