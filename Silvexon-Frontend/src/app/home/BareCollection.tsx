'use client';

import Image from 'next/image';
import Link from 'next/link';

const GRID_PRODUCTS = [
  { image: '/assets/images/bare-collection/bare-2.webp', title: 'Ivory Formal Suit', price: 4500, mrp: 5299, slug: 'ivory-formal-suit' },
  { image: '/assets/images/bare-collection/bare-3.webp', title: 'Orange Mild Jacket & White Pant', price: 2980, mrp: 3699, slug: 'orange-mild-jacket-white-pant' },
  { image: '/assets/images/bare-collection/bare-4.webp', title: 'Light Brown Jacket & Red Skirt', price: 2680, mrp: 3299, slug: 'light-brown-jacket-red-skirt' },
  { image: '/assets/images/bare-collection/bare-5.webp', title: 'White Shirt & Brown Pant', price: 1480, mrp: 1999, slug: 'white-shirt-brown-pant' },
  { image: '/assets/images/bare-collection/bare-6.webp', title: 'Olive Shirt & Olive Pant', price: 1880, mrp: 2499, slug: 'olive-shirt-olive-pant' },
  { image: '/assets/images/bare-collection/bare-7.webp', title: 'White Cotton Shirt & Grey Jeans', price: 1680, mrp: 2199, slug: 'white-cotton-shirt-grey-jeans' },
];

const BareCollection = () => {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#F5E6A8] pt-14 md:pt-20 pb-10 md:pb-12"
      style={{
        backgroundImage: 'url(/assets/images/bare-collection/bare-collection-bg.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="mx-auto max-w-[1350px] px-2 md:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-5">
            <p className="font-serif italic text-lg md:text-xl lg:text-2xl text-[#111111] leading-snug">
              off-shoulder tees, on repeat.
            </p>
            <h2 className="font-heading text-7xl md:text-8xl lg:text-9xl font-extrabold text-[#111111] tracking-tight mt-1 mb-7">
              BARE
            </h2>
            <Link href="/product/skin-tone-workwear-co-ord" className="group block relative max-w-lg">
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded bg-black/5">
                <Image
                  src="/assets/images/bare-collection/bare-1.webp"
                  alt="Skin Tone Workwear Co-ord"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 35vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 flex items-end justify-between">
                  <span className="text-xs md:text-sm font-medium text-white">Skin Tone Workwear Co-ord</span>
                  <span className="text-xs md:text-sm font-bold text-white">₹3,200</span>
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
                  <div className="relative w-full aspect-[3/4] overflow-hidden rounded bg-black/5">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 45vw, 24vw"
                    />
                  </div>
                  <p className="mt-2 text-xs md:text-sm font-medium text-[#111111] line-clamp-1">
                    {item.title}
                  </p>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="text-xs md:text-sm font-bold text-[#111111]">
                      ₹{item.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[11px] md:text-xs text-[#111111]/50 line-through">
                      ₹{item.mrp.toLocaleString('en-IN')}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-7">
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-full bg-[#111111] px-7 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-black hover:scale-105"
              >
                shop tees
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BareCollection;