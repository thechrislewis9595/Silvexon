'use client';

import Image from 'next/image';
import Link from 'next/link';

const GRID_PRODUCTS = [
  { image: '/assets/images/party-collection/party-1.avif', title: 'Pink Party Top', price: 1280, mrp: 1699, slug: 'pink-party-top' },
  { image: '/assets/images/party-collection/party-2.webp', title: 'Red Check Party Shirt', price: 1480, mrp: 1899, slug: 'red-check-party-shirt' },
  { image: '/assets/images/party-collection/party-3.jpg', title: 'White Party Shirt', price: 1380, mrp: 1799, slug: 'white-party-shirt' },
  { image: '/assets/images/party-collection/party-4.jpg', title: 'Navy Blue Party Blazer', price: 3980, mrp: 4699, slug: 'navy-blue-party-blazer' },
  { image: '/assets/images/party-collection/party-5.jpg', title: 'Maroon Party Dress', price: 2680, mrp: 3399, slug: 'maroon-party-dress' },
  { image: '/assets/images/party-collection/party-6.jpg', title: 'Olive Shirt & Black Pant', price: 1680, mrp: 2099, slug: 'olive-shirt-black-pant' },
];

const PartyCollection = () => {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#7A1C1C] pt-14 md:pt-20 pb-10 md:pb-12"
      style={{
        backgroundImage: 'url(/assets/images/party-collection/banner-3.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="mx-auto max-w-[1350px] px-2 md:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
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
                shop the party
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <p className="font-serif italic text-lg md:text-xl lg:text-2xl text-[#E6D7A3] leading-snug">
              sequins, red &amp; a little extra.
            </p>
            <h2 className="font-heading text-7xl md:text-8xl lg:text-9xl font-extrabold text-white tracking-tight mt-1 mb-7">
              PARTY
            </h2>
            <Link href="/product/black-shirt-grey-pant" className="group block relative max-w-lg">
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded bg-white/5">
                <Image
                  src="/assets/images/party-collection/party-7.jpg"
                  alt="Black Shirt & Grey Pant"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 35vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 flex items-end justify-between">
                  <span className="text-xs md:text-sm font-medium text-white">Black Shirt & Grey Pant</span>
                  <span className="text-xs md:text-sm font-bold text-white">₹1,780</span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartyCollection;