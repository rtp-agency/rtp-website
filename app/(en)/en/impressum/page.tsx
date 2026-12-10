import type { Metadata } from "next";
import { legal, legalIncomplete } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Impressum / Legal notice · RTP",
  alternates: { canonical: "/en/impressum" },
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <main id="main" className="blog">
      <article className="wrap3 post">
        <header className="post-head">
          <h1>Impressum / Legal notice</h1>
          <p className="post-lead">Information according to § 5 DDG (Germany).</p>
        </header>
        {legalIncomplete && (
          <aside className="post-note">This notice is being completed.</aside>
        )}
        <div className="post-body">
          <h2>Operator</h2>
          <p>
            {legal.operator}
            {legal.addressLines.map((l) => (
              <span key={l}>
                <br />
                {l}
              </span>
            ))}
          </p>
          <h2>Contact</h2>
          <p>
            Email: <a href={`mailto:${legal.email}`}>{legal.email}</a>
          </p>
          {legal.vatId && (
            <>
              <h2>VAT ID</h2>
              <p>{legal.vatId}</p>
            </>
          )}
          <h2>Responsible for content (§ 18 Abs. 2 MStV)</h2>
          <p>{legal.responsibleForContent}, address as above.</p>
          <h2>EU online dispute resolution</h2>
          <p>
            We are neither obliged nor willing to take part in dispute resolution proceedings before a
            consumer arbitration board.
          </p>
          <p>
            <a href="/en/privacy">Privacy notice</a>
          </p>
        </div>
      </article>
    </main>
  );
}
