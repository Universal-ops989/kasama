import Link from "next/link";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/sections/LegalPage";

export const metadata = pageMetadata({
  title: "Terms and Conditions",
  description: `The terms that apply when you use the ${siteConfig.name} website.`,
  path: "/terms",
});

// Template text. Review with a qualified professional before publishing.
export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      intro={
        <p>
          These Terms and Conditions govern your use of the website operated by {siteConfig.legalName} (“
          {siteConfig.name}”, “we”, “us”). By using this website, you agree to these terms.
        </p>
      }
      sections={[
        {
          heading: "About this website",
          body: (
            <p>
              This website provides information about our virtual assistant services and our collaboration network,
              and lets you contact us. Information on the website is general and may change without notice.
            </p>
          ),
        },
        {
          heading: "Services and agreements",
          body: (
            <p>
              Submitting an inquiry does not create a contract. Any services we provide to a business are governed by a
              separate written agreement setting out scope, responsibilities, fees and payment terms.
            </p>
          ),
        },
        {
          heading: "Applications to collaborate",
          body: (
            <>
              <p>
                Submitting an application does not create an employment relationship, contract or promise of work.
                Assignments depend on actual client demand and suitability, and we do not guarantee work, hours or
                income.
              </p>
              <p>Any collaboration will be governed by a separate written agreement.</p>
            </>
          ),
        },
        {
          heading: "Acceptable use",
          body: (
            <ul>
              <li>Provide accurate information in any form you submit.</li>
              <li>Do not misuse the website, attempt to disrupt it or access it without authorization.</li>
              <li>Do not submit unlawful, harmful or misleading content.</li>
            </ul>
          ),
        },
        {
          heading: "Intellectual property",
          body: (
            <p>
              Unless otherwise stated, the content and design of this website belong to {siteConfig.name} or its
              licensors. Quoted material is attributed to its original source and remains the property of its owner.
              Photography is used under the Unsplash License.
            </p>
          ),
        },
        {
          heading: "Limitation of liability",
          body: (
            <p>
              The website is provided “as is”. To the extent permitted by law, we are not liable for any loss arising
              from your use of the website or reliance on its content.
            </p>
          ),
        },
        {
          heading: "Privacy",
          body: (
            <p>
              Our{" "}
              <Link href="/privacy" className="font-medium text-navy underline underline-offset-2">
                Privacy Policy
              </Link>{" "}
              explains how we handle personal information.
            </p>
          ),
        },
        {
          heading: "Changes and contact",
          body: (
            <p>
              We may update these terms from time to time. Questions? Email{" "}
              <a href={`mailto:${siteConfig.email.general}`} className="font-medium text-navy underline underline-offset-2">
                {siteConfig.email.general}
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
