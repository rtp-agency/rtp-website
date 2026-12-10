import type { Metadata } from "next";
import { legal, legalIncomplete } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy notice · RTP",
  alternates: { canonical: "/en/privacy" },
};

export default function Page() {
  return (
    <main id="main" className="blog">
      <article className="wrap3 post">
        <header className="post-head">
          <h1>Privacy notice</h1>
          <p className="post-lead">How RTP handles personal data (GDPR Art. 13 and 14). Last updated {legal.updated}.</p>
        </header>
        {legalIncomplete && (
          <aside className="post-note">This notice is being completed.</aside>
        )}
        <div className="post-body">
          <h2>1. Controller</h2>
          <p>
            {legal.operator}, {legal.addressLines.join(", ")}. Email:{" "}
            <a href={`mailto:${legal.email}`}>{legal.email}</a>
          </p>

          <h2>2. Visiting this website</h2>
          <p>
            The site is hosted by Vercel Inc. (USA). When you load a page, the server processes your IP
            address, the page requested, the time and your browser details to deliver the page and keep
            it secure (Art. 6(1)(f) GDPR). The site sets no tracking or advertising cookies and uses no
            analytics. Fonts are served from this site, not from Google.
          </p>

          <h2>3. Contact form and email</h2>
          <p>
            If you use the contact form, the name, business, message and contact details you enter are
            sent through Web3Forms to our inbox so we can reply (Art. 6(1)(b) and (f) GDPR). If you write
            by email or Telegram, we use what you send for the same purpose. We keep this correspondence
            for as long as needed to answer and for any resulting business relationship, then delete it
            unless the law requires us to keep it.
          </p>

          <h2>4. Business outreach</h2>
          <p>
            We sometimes contact people at companies by business email or LinkedIn about work that may be
            relevant to their role (Art. 6(1)(f) GDPR, legitimate interest in B2B marketing). We use only
            name, job title, work email, company and the public source that made the contact relevant.
            Work contact details may come from the company&apos;s own website or from the prospecting
            database SmartProspect (Smartlead). Emails are sent through Smartlead. We never buy personal
            email addresses or phone numbers.
          </p>
          <p>
            You can object at any time by replying &quot;no&quot; or &quot;unsubscribe&quot;, or by writing to{" "}
            {legal.email}. We then stop contacting you and keep only your address on a suppression list
            so we do not write again. We delete the details of people who do not reply within 12 months.
          </p>

          <h2>5. Recipients and transfers</h2>
          <p>
            Processors: Vercel Inc. (hosting), Web3Forms (form delivery), Smartlead (email sending and
            SmartProspect data). Some are based in the USA; transfers rely on the EU-US Data Privacy
            Framework where the provider is certified, or on standard contractual clauses.
          </p>

          <h2>6. Your rights</h2>
          <p>
            You have the right to access, rectify, erase, restrict and port your data, and to object to
            processing based on legitimate interest (Art. 15-21 GDPR). You can complain to a data
            protection supervisory authority, for example the one in your country or in the German state
            where we are based.
          </p>

          <p>
            <a href="/en/impressum">Impressum / Legal notice</a>
          </p>
        </div>
      </article>
    </main>
  );
}
