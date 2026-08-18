import JointVenturePage from '@/features/joint-ventures/pages/JointVenturePage';

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function Page({ params }: PageProps) {
  const { slug } = await params;

  return <JointVenturePage slug={slug} />;
}