import type { Metadata } from 'next';
import HomepageInteractive from './home/HomepageInteractive';

export const metadata: Metadata = {
  title: 'Silvexon - Premium Fashion , Clothing and Accessories',
  description:
    'Discover premium home decor collection including designer candles, elegant clocks, photo frames, gift items, and more. Curated for your beautiful home.',
};

export default function HomePage() {
  return (
    <div className="bg-[#F5F5F7]">
      <HomepageInteractive />
    </div>
  );
}
