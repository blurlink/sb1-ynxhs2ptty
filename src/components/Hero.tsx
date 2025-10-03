export function Hero() {
  return (
    <section className="relative bg-black text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-black to-orange-600/20"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-orange-500/10 border border-orange-500/30 rounded-full">
              <span className="text-orange-400 text-sm font-semibold">New Arrivals</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Capture.
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
                Create.
              </span>
              <br />
              Inspire.
            </h1>

            <p className="text-xl text-gray-400 max-w-xl">
              Professional photography and videography equipment for creators who demand excellence.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#featured"
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-lg font-semibold transition-all transform hover:scale-105"
              >
                Shop Now
              </a>
              <a
                href="#categories"
                className="px-8 py-4 bg-gray-800 hover:bg-gray-700 rounded-lg font-semibold transition-colors"
              >
                Browse Categories
              </a>
            </div>

            <div className="flex items-center gap-8 pt-8">
              <div>
                <div className="text-3xl font-bold">5000+</div>
                <div className="text-sm text-gray-400">Products</div>
              </div>
              <div className="w-px h-12 bg-gray-700"></div>
              <div>
                <div className="text-3xl font-bold">50K+</div>
                <div className="text-sm text-gray-400">Happy Creators</div>
              </div>
              <div className="w-px h-12 bg-gray-700"></div>
              <div>
                <div className="text-3xl font-bold">4.9★</div>
                <div className="text-sm text-gray-400">Average Rating</div>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/30 to-orange-500/30 blur-3xl rounded-full"></div>
            <div className="relative aspect-square bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 flex items-center justify-center">
              <div className="text-center space-y-4 p-8">
                <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-blue-500/20 to-orange-500/20 border-4 border-blue-500/30 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-gray-900 border-2 border-gray-700"></div>
                </div>
                <div className="text-2xl font-bold">Premium Gear</div>
                <div className="text-gray-400">For Every Shot</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>
    </section>
  );
}
