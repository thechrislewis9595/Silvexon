'use client';

import Image from 'next/image';
import Link from 'next/link';

const GRID_PRODUCTS = [
  { image: '/assets/images/polka-collection/polka-2.jpg', title: 'White Polka Dot Dress', price: 1980, mrp: 2499, slug: 'white-polka-dot-dress' },
  { image: '/assets/images/polka-collection/polka-3.jpg', title: 'White Floral Dress', price: 2180, mrp: 2699, slug: 'white-floral-dress' },
  { image: '/assets/images/polka-collection/polka-4.jpg', title: 'Red Floral Dress', price: 2280, mrp: 2899, slug: 'red-floral-dress' },
  { image: '/assets/images/polka-collection/polka-5.jpg', title: 'Blue Floral Dress', price: 2280, mrp: 2899, slug: 'blue-floral-dress' },
  { image: '/assets/images/polka-collection/polka-6.jpg', title: 'Green Summer Dress', price: 2180, mrp: 2699, slug: 'green-summer-dress' },
  { image: '/assets/images/polka-collection/polka-7.jpg', title: 'Yellow Polka Dress', price: 1980, mrp: 2499, slug: 'yellow-polka-dress' },
];

const PolkaCollection = () => {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#111827] pt-14 md:pt-20 pb-10 md:pb-12"
      style={{
        backgroundImage: 'url(/assets/images/polka-collection/polka-collection-bg.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="mx-auto max-w-[1350px] px-2 md:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-5">
            <p className="font-serif italic text-lg md:text-xl lg:text-2xl text-[#E6D7A3] leading-snug">
              dots, obviously.
            </p>
            <h2 className="font-heading text-7xl md:text-8xl lg:text-9xl font-extrabold text-white tracking-tight mt-1 mb-7">
              POLKA
            </h2>
            <Link href="/product/blue-chocolate-print-top" className="group block relative max-w-lg">
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded bg-white/5">
                <Image
                  src="/assets/images/polka-collection/polka-1.avif"
                  alt="Blue Chocolate Print Top"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 35vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 flex items-end justify-between">
                  <span className="text-xs md:text-sm font-medium text-white">Blue Chocolate Print Top</span>
                  <span className="text-xs md:text-sm font-bold text-white">₹1,180</span>
                </div>
              </div>
            </Link>
          </div>
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-5 md:gap-x-7 gap-y-7">
              {GRID_PRODUCTS.map((item, idx) => (
                <Link
                  key={idx}
                  href={`/product/${item.slug}`}
                  className="group block w-full max-w-[260px] mx-auto"
                >
                  <div className="relative w-full aspect-[3/4] overflow-hidden rounded bg-white/5">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 45vw, 24vw"
                    />
                  </div>
                  <p className="mt-2 text-xs md:text-sm font-medium text-white line-clamp-1">
                    {item.title}
                  </p>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="text-xs md:text-sm font-bold text-white">
                      ₹{item.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[11px] md:text-xs text-white/50 line-through">
                      ₹{item.mrp.toLocaleString('en-IN')}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-7">
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-full bg-[#F4E3A1] px-7 py-3 text-sm font-bold text-[#111111] transition-all duration-300 hover:bg-[#e6d27a] hover:scale-105"
              >
                shop polka
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PolkaCollection;