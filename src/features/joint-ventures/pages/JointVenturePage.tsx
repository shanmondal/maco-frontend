import { notFound } from 'next/navigation';

import { jointVenturesMap } from '@/data/joint-ventures';
import JointVentureHero from '@/features/joint-ventures/components/JointVentureHero';
import JointVentureProducts from '../components/JointVentureProducts';
import JointVentureAbout from '../components/JointVentureAbout';
import JointVentureServices from '../components/JointVentureServices';
import ContactSection from '@/features/home/components/ContactSection';

type JointVenturePageProps = {
  slug: string;
};

export default function JointVenturePage({
  slug,
}: JointVenturePageProps) {
  const jointVenture = jointVenturesMap.get(slug);

  if (!jointVenture) {
    notFound();
  }

  return (
    <main>
    <JointVentureHero jointVenture={jointVenture} />

    <JointVentureProducts jointVenture={jointVenture} />
     <JointVentureAbout jointVenture={jointVenture} />

    <JointVentureServices jointVenture={jointVenture} />
    <ContactSection/>
  </main>
  );
}