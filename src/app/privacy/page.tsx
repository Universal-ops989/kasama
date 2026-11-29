import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/sections/LegalPage";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses and protects the personal information you share with us.`,
  path: "/privacy",
});

// Template text. Review with a qualified professional (e.g. for PIPEDA, CCPA and
// the laws where your collaborators live) before publishing.
export default function PrivacyPage() {
  const email = siteConfig.email.privacy;
  return (
    <LegalPage
      title="Privacy Policy"
      intro={
        <p>
          This Privacy Policy explains how {siteConfig.legalName} (“{siteConfig.name}”, “we”, “us”) collects, uses and
          protects personal information when you visit our website or contact us. We collect only what we need, and we
          never sell your personal information.
        </p>
      }
      sections={[
        {
          heading: "Information we collect",
          body: (
            <>
              <p>We collect information you choose to give us through our forms or by email, such as:</p>
              <ul>
                <li>Contact details: your name, email address, country and business name.</li>
                <li>
                  Inquiry details: the support you need, expected workload and any other information you include.
                </li>
                <li>
                  Application details: your time zone, equipment and internet availability, experience, interests,
                  availability and personal introduction.
                </li>
              </ul>
              <p>
                Like most websites, our hosting provider may automatically record basic technical information (such as
                IP address, browser type and pages visited) for security and performance.
              </p>
            </>
          ),
        },
        {
          heading: "How we use your information",
          body: (
            <ul>
              <li>To respond to your inquiry, request or application.</li>
              <li>To match business needs with suitable collaborators.</li>
              <li>To communicate with you about an existing or potential working relationship.</li>
              <li>To keep our website secure and working properly.</li>
              <li>To comply with legal obligations.</li>
            </ul>
          ),
        },
        {
          heading: "Sharing your information",
          body: (
            <>
              <p>
                We do not sell or rent personal information. We share it only when necessary, for example with a
                collaborator assigned to support your business, or with service providers who help us operate (such as
                email and form-processing tools), who are required to protect it.
              </p>
              <p>We may disclose information where required by law.</p>
            </>
          ),
        },
        {
          heading: "International transfers",
          body: (
            <p>
              We are a global team. Your information may be accessed from or stored in countries other than your own,
              including outside the United States and Canada. Where this happens, we take reasonable steps to keep it
              protected in line with this policy.
            </p>
          ),
        },
        {
          heading: "Retention",
          body: (
            <p>
              We keep personal information only as long as needed for the purposes above, or as required by law. You can
              ask us to delete your information at any time.
            </p>
          ),
        },
        {
          heading: "Your rights",
          body: (
            <p>
              Depending on where you live, you may have the right to access, correct or delete your personal
              information, or to withdraw consent. To make a request, email{" "}
              <a href={`mailto:${email}`} className="font-medium text-navy underline underline-offset-2">
                {email}
              </a>
              .
            </p>
          ),
        },
        {
          heading: "Security",
          body: (
            <p>
              We use reasonable technical and organizational measures to protect personal information. No method of
              transmission or storage is completely secure, but we work to protect what you share with us.
            </p>
          ),
        },
        {
          heading: "Changes and contact",
          body: (
            <p>
              We may update this policy from time to time; the date above shows the latest version. Questions? Contact
              us at{" "}
              <a href={`mailto:${email}`} className="font-medium text-navy underline underline-offset-2">
                {email}
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
