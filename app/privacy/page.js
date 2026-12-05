import Link from 'next/link';
import { company } from '@/lib/site';

export const metadata = { title: `Privacy notice | ${company.name}` };

export default function Privacy() {
  return (
    <main className="legal">
      <div className="wrap legal-in">
        <Link href="/" className="back">
          Back to the home page
        </Link>
        <h1>Privacy notice</h1>
        <p className="legal-note">
          Placeholder text. Your legal adviser should supply the final notice before the site goes live.
        </p>
        <h2>What the enquiry form does</h2>
        <p>The quotation form on this site does not send or store the details you type. It builds an enquiry you can copy or send yourself by email.</p>
        <h2>Who to contact</h2>
        <p>
          Questions about how we handle personal information: <a href={`mailto:${company.email}`}>{company.email}</a>
        </p>
      </div>
    </main>
  );
}
