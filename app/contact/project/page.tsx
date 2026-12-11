import Link from "next/link";
import { Page, meta } from "@/app/components/consulting/Page";
import { contact } from "@/app/config/site";
import { Inquiry } from "./Inquiry";
const intro =
  "Bring one example. A few sentences about the work and the change you want are enough. This draft stays in the page until you choose to copy it or open your email app.";
export const metadata = meta(
  "/contact/project",
  "Plan a project with Josh Stevenson",
  intro,
);
export default function Project() {
  return (
    <Page
      cta={false}
      title="Where does work get stuck?"
      label="Project inquiry"
      intro={intro}
    >
      <div className="biz-links">
        <a href={contact.introHref}>{contact.email}</a>
        <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
        <a href={contact.textHref}>Text Josh</a>
        <a href={contact.careerHref}>Discuss a role</a>
        <Link href="/privacy">Website privacy</Link>
      </div>
      <noscript>
        Enable JavaScript to build a draft, or contact Josh directly using the
        links above.
      </noscript>
      <Inquiry />
    </Page>
  );
}
