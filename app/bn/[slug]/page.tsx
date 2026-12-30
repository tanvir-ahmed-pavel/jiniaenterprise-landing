import { notFound } from "next/navigation";
import { BanglaPage, banglaMetadata } from "@/components/seo/BanglaPage";
import { banglaPages } from "@/content/bangla";

export const revalidate = 300;
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => { const { slug } = await params; return banglaPages.find((p) => p.slug === slug); };

export const generateStaticParams = () => banglaPages.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props) {
  const page = await find(params);
  return page ? banglaMetadata(page) : {};
}

export default async function BanglaSubPage({ params }: Props) {
  const page = await find(params);
  if (!page) notFound();
  return <BanglaPage page={page} />;
}
