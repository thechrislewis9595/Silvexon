'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const HERO_ITEMS = [
  { image: '/assets/images/hero-banner/chocolate-skin.jpg', title: 'Chocolate Night Dress', price: 2680, mrp: 3499, slug: 'chocolate-night-dress' },
  { image: '/assets/images/hero-banner/city-area.jpg', title: 'Orange London Dress', price: 2880, mrp: 3699, slug: 'orange-london-dress' },
  { image: '/assets/images/hero-banner/club-night.png', title: 'Black Linen Shirt & Pant', price: 1980, mrp: 2599, slug: 'black-linen-shirt-pant' },
  { image: '/assets/images/hero-banner/korean.jpg', title: 'Blue Korean Shirt & Pant', price: 2280, mrp: 2899, slug: 'blue-korean-shirt-pant' },
  { image: '/assets/images/hero-banner/mini-dress.jpg', title: 'Violet Mini Dress', price: 2180, mrp: 2799, slug: 'violet-mini-dress' },
  { image: '/assets/images/hero-banner/party-alumi.jpg', title: 'Star Print Party Shirt', price: 1580, mrp: 1999, slug: 'star-print-party-shirt' },
  { image: '/assets/images/hero-banner/resort.jpg', title: 'Sky Blue Resort Shirt', price: 1380, mrp: 1799, slug: 'sky-blue-resort-shirt' },
  { image: '/assets/images/hero-banner/simple-park.jpg', title: 'Navy Park Casual Shirt', price: 1180, mrp: 1599, slug: 'navy-park-casual-shirt' },
  { image: '/assets/images/hero-banner/skilly-skirt.jpg', title: 'White Top & Purple Skirt', price: 1780, mrp: 2299, slug: 'white-top-purple-skirt' },
  { image: '/assets/images/hero-banner/white-dress.jpg', title: 'Brown Hat White Dress', price: 2580, mrp: 3299, slug: 'brown-hat-white-dress' },
];

const PartyHero = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, startScrollLeft: 0, moved: false });

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onMouseDown = (e: MouseEvent) => {
      setIsDragging(true);
      dragState.current = { startX: e.pageX - el.offsetLeft, startScrollLeft: el.scrollLeft, moved: false };
      el.style.cursor = 'grabbing';
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - el.offsetLeft;
      const walk = x - dragState.current.startX;
      if (Math.abs(walk) > 5) dragState.current.moved = true;
      el.scrollLeft = dragState.current.startScrollLeft - walk;
    };
    const onMouseUp = () => {
      setIsDragging(false);
      el.style.cursor = 'grab';
    };
    el.style.cursor = 'grab';
    el.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      el.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [isDragging]);

  const handleItemClick = (e: React.MouseEvent) => {
    if (dragState.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragState.current.moved = false;
    }
  };

  return (
    <section
      className="relative w-full overflow-hidden h-[750px]"
      style={{
        backgroundImage: 'url(/assets/images/hero-banner/hero-banner-bg.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="relative z-10 mx-auto max-w-[1400px] px-4 py-10 sm:px-6 sm:py-14">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
          the christmas party edit ✦
        </p>
        <h2 className="mb-8 text-4xl font-normal leading-tight sm:text-6xl lg:text-7xl">
          <span className="text-white">it&apos;s a party, </span>
          <span className="font-serif italic text-[#D4AF37]">darling.</span>
        </h2>
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 select-none"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', scrollSnapType: 'x mandatory' }}
        >
          {HERO_ITEMS.map((item, idx) => (
            <Link
              key={idx}
              href={`/product/${item.slug}`}
              onClick={handleItemClick}
              draggable={false}
              className="group flex-shrink-0 w-[300px] sm:w-[300px] lg:w-[300px]"
              style={{ scrollSnapAlign: 'start' }}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border-2 border-[#D4AF37]/70 bg-white/5">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  draggable={false}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 220px, (max-width: 1024px) 270px, 300px"
                />
              </div>
              <p className="mt-2 line-clamp-2 text-[11px] sm:text-xs font-medium leading-tight text-white">
                {item.title}
              </p>
              <div className="mt-1 flex items-center justify-between gap-2">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-xs sm:text-sm font-bold text-white">
                    ₹{item.price.toLocaleString('en-IN')}
                  </span>
                  {item.mrp && (
                    <span className="text-[10px] text-white/50 line-through">
                      ₹{item.mrp.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
                <span className="rounded-full bg-[#D4AF37] px-2 py-0.5 text-[10px] font-bold text-[#1A1A2E]">
                  + add
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-full bg-[#D4AF37] px-8 py-3 text-sm font-bold uppercase tracking-wider text-[#1A1A2E] transition-all duration-300 hover:bg-[#c9a432] hover:scale-105"
          >
            shop the party
          </Link>
        </div>
      </div>
      <style jsx>{`
        div::-webkit-scrollbar { display: none; }
      `}</style>
    </section>
  );
};

export default PartyHero;