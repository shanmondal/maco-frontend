import PrinciplePage from "@/features/principal/pages/PrincipalPage";

type Props = {
  params: Promise<{
    slug: string;
    media?: string[];
  }>;
};

export default async function Page({ params }: Props) {
  const { slug, media } = await params;

  return (
    <PrinciplePage
      slug={slug}
      media={media?.[0]}
    />
  );
}