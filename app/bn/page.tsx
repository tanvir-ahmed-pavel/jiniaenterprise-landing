import { BanglaPage, banglaMetadata } from "@/components/seo/BanglaPage";
import { banglaHome } from "@/content/bangla";

export const revalidate = 300;
export const metadata = banglaMetadata(banglaHome);

export default function BanglaHomePage() {
  return <BanglaPage page={banglaHome} />;
}
