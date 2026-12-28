'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const JUST_DROPPED_ITEMS = [
  { image: '/assets/images/just-dopped/Stretchable-top.avif', title: 'Brown Stretchable Skirt', price: 1480, mrp: 1899, slug: 'brown-stretchable-skirt' },
  { image: '/assets/images/just-dopped/blue-seaside.png', title: 'Blue Dress with White Coat', price: 3280, mrp: 3999, slug: 'blue-dress-white-coat' },
  { image: '/assets/images/just-dopped/pink-outfit.jpg', title: 'Light Pink Korean Top', price: 1280, mrp: 1699, slug: 'light-pink-korean-top' },
  { image: '/assets/images/just-dopped/olive-suit.jpg', title: 'Olive Formal Suit', price: 4200, mrp: 4999, slug: 'olive-formal-suit' },
  { image: '/assets/images/just-dopped/maroon-suit.jpg', title: 'Maroon Formal Suit', price: 4500, mrp: 5299, slug: 'maroon-formal-suit' },
  { image: '/assets/images/just-dopped/Velvet-Top.avif', title: 'Black Top & Zebra Skirt', price: 1980, mrp: 2499, slug: 'black-top-zebra-skirt' },
  { image: '/assets/images/just-dopped/green-cafe.jpg', title: 'Green Cafe Dress', price: 1980, mrp: 2599, slug: 'green-cafe-dress' },
  { image: '/assets/images/just-dopped/navy-beach.jpg', title: 'Navy Beach Half Shirt & Pant', price: 1680, mrp: 2099, slug: 'navy-beach-half-shirt-pant' },
  { image: '/assets/images/just-dopped/urban-street.jpg', title: 'Mustard Street Suit', price: 3480, mrp: 4199, slug: 'mustard-street-suit' },
  { image: '/assets/images/just-dopped/yellow-dress.jpg', title: 'Yellow Half-Sleeve Dress', price: 2180, mrp: 2799, slug: 'yellow-half-sleeve-dress' },
];

const JustDropped = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const dragState = useRef({ startX: 0, startScrollLeft: 0, moved: false });

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onMouseDown = (e: MouseEvent) => {
      draggingRef.current = true;
      dragState.current = { startX: e.pageX - el.offsetLeft, startScrollLeft: el.scrollLeft, moved: false };
      el.style.cursor = 'grabbing';
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!draggingRef.current) return;
      e.preventDefault();
      const x = e.pageX - el.offsetLeft;
      const walk = x - dragState.current.startX;
      if (Math.abs(walk) > 5) dragState.current.moved = true;
      el.scrollLeft = dragState.current.startScrollLeft - walk;
    };
    const onMouseUp = () => {
      draggingRef.current = false;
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
  }, []);

  const handleItemClick = (e: React.MouseEvent) => {
    if (dragState.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragState.current.moved = false;
    }
  };

  return (
    <section className="py-10 md:py-14 bg-[#FAF8F5]">
      <div className="container mx-auto px-4">
        <div className="mb-6 md:mb-8">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-[#111111] tracking-tight">
            JUST <span className="font-serif italic font-normal text-[#4A2E1B]">dropped.</span>
          </h2>
          <p className="mt-1.5 text-xs md:text-sm font-mono tracking-wide text-gray-600">
            newest first, straight from the wednesday launch
          </p>
        </div>
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-2 select-none"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', scrollSnapType: 'x proximity' }}
        >
          {JUST_DROPPED_ITEMS.map((item, idx) => (
            <Link
              key={idx}
              href={`/product/${item.slug}`}
              onClick={handleItemClick}
              draggable={false}
              className="group flex-shrink-0 w-[210px] sm:w-[240px] lg:w-[260px]"
              style={{ scrollSnapAlign: 'start' }}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-[#F5F5F5]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  draggable={false}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 210px, (max-width: 1024px) 240px, 260px"
                />
              </div>
              <p className="mt-3 line-clamp-1 text-sm font-medium text-[#111111]">{item.title}</p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-sm font-bold text-[#111111]">
                  ₹{item.price.toLocaleString('en-IN')}
                </span>
                {item.mrp && (
                  <span className="text-xs text-gray-400 line-through">
                    ₹{item.mrp.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JustDropped;