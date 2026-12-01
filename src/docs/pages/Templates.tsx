import { CompanyProfile } from "../../templates/CompanyProfile";

export function CompanyProfilePage() {
  return (
    <article className="doc-page">
      <header className="doc-page__header">
        <h1>Company Profile</h1>
        <p>Full-page template built only from Yo Design tokens and components: Button, Card, Badge, Link, Icon, Separator, SectionHeading, Stat and Accordion.</p>
      </header>
      <div className="doc-template">
        <CompanyProfile intro={false} />
      </div>
    </article>
  );
}
