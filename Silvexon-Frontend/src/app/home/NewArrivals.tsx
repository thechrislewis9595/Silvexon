'use client';

import Image from 'next/image';
import Link from 'next/link';

const GRID_PRODUCTS = [
  { image: '/assets/images/new-arrivals/new-arrivals-1.webp', title: 'White Shirt & Blank Pant', price: 1680, mrp: 2099, slug: 'white-shirt-blank-pant' },
  { image: '/assets/images/new-arrivals/new-arrivals-2.webp', title: 'Navy Blue Pant Set', price: 2180, mrp: 2699, slug: 'navy-blue-pant-set' },
  { image: '/assets/images/new-arrivals/new-arrivals-3.png', title: 'Cyan Coffee Date Co-ord', price: 2480, mrp: 3099, slug: 'cyan-coffee-date-co-ord' },
  { image: '/assets/images/new-arrivals/new-arrivals-4.jpg', title: 'Dark Love Shirt', price: 1480, mrp: 1899, slug: 'dark-love-shirt' },
  { image: '/assets/images/new-arrivals/new-arrivals-5.jpg', title: 'White Shirt & Korean Pant', price: 1780, mrp: 2199, slug: 'white-shirt-korean-pant' },
  { image: '/assets/images/new-arrivals/new-arrivals-6.jpg', title: 'Black Shirt & Black Pant', price: 1880, mrp: 2399, slug: 'black-shirt-black-pant' },
];

const NewArrivals = () => {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#161F30] pt-14 md:pt-20 pb-10 md:pb-12"
      style={{
        backgroundImage: 'url(/assets/images/new-arrivals/new-arrivals-bg.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="mx-auto max-w-[1350px] px-2 md:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-5">
            <p className="font-serif italic text-2xl md:text-3xl lg:text-4xl text-[#E6D7A3] leading-snug">
              cosy sweatshirts · any 2 for
            </p>
            <p className="font-serif italic text-2xl md:text-3xl lg:text-4xl text-[#E6D7A3] mb-2">
              ₹1,500
            </p>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-7">
              2 FOR ₹1500
            </h2>
            <Link href="/product/pink-star-skirt-set" className="group block relative max-w-lg">
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded bg-white/5">
                <Image
                  src="/assets/images/new-arrivals/new-arrivals-7.webp"
                  alt="Pink Star Skirt Set"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 35vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 flex items-end justify-between">
                  <span className="text-xs md:text-sm font-medium text-white">Pink Star Skirt Set</span>
                  <span className="text-xs md:text-sm font-bold text-white">₹1,980</span>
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
                shop the offer
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;