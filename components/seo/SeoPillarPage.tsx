import { PageHeader } from "@/components/layout/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { guidesFor } from "@/lib/seo/guides";
import {
  AnswerCard,
  ClosingCta,
  FaqList,
  PillLinks,
  ProseSections,
} from "@/components/seo/ContentPageShell";
import {
  getBreadcrumbSchema,
  getFAQSchema,
  getServiceSchema,
} from "@/lib/seo/schema";
import { whatsAppMessageFor } from "@/lib/business/wa-context";
import type { FaqItem } from "@/lib/seo/types";

type RelatedLink = { href: string; label: string };

type SeoPillarPageProps = {
  title: string;
  subtitle: string;
  description: string;
  path: string;
  breadcrumbLabel: string;
  answer: string;
  sections: Array<{ heading: string; body: string }>;
  faqs?: FaqItem[];
  related?: RelatedLink[];
  serviceName: string;
  /** shown right under the headline, before the answer */
  lead?: React.ReactNode;
  /** shown after the answer, before the text */
  children?: React.ReactNode;
};

export function SeoPillarPage({
  title,
  subtitle,
  description,
  path,
  breadcrumbLabel,
  answer,
  sections,
  faqs = [],
  related = [],
  serviceName,
  lead,
  children,
}: SeoPillarPageProps) {
  const schemas = [
    getServiceSchema({
      name: serviceName,
      description,
      path,
      serviceType: serviceName,
    }),
    getBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: breadcrumbLabel, path },
    ]),
    ...(faqs.length ? [getFAQSchema(faqs)] : []),
  ];

  const whatsappMessage = whatsAppMessageFor(path);

  return (
    <div className="bg-white pb-20 text-ink sm:pb-28">
      <JsonLd data={schemas} />
      <PageHeader
        title={title}
        subtitle={subtitle}
        description={description}
        breadcrumbs={[{ label: breadcrumbLabel }]}
        path={path}
        answerFollows
      />

      <div className="container space-y-10 pt-5 sm:space-y-20 sm:pt-14">
        {lead}
        <div className="max-w-4xl">
          <AnswerCard answer={answer} whatsappMessage={whatsappMessage} bookingLabel="Request booking" />
        </div>

        {children && <div className="max-w-4xl space-y-10 sm:space-y-16">{children}</div>}

        <ProseSections sections={sections} />

        {faqs.length > 0 && (
          <div className="max-w-4xl">
            <FaqList faqs={faqs} />
          </div>
        )}

        <PillLinks links={related} title="Related services" />
        <PillLinks links={guidesFor(path)} title="Guides to read first" />

        <ClosingCta whatsappMessage={whatsappMessage} />
      </div>
    </div>
  );
}
