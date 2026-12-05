import Link from 'next/link';
import { company } from '@/lib/site';

export const metadata = { title: `Terms of sale | ${company.name}` };

export default function Terms() {
  return (
    <main className="legal">
      <div className="wrap legal-in">
        <Link href="/" className="back">
          Back to the home page
        </Link>
        <h1>Terms of sale</h1>
        <p className="legal-note">
          Placeholder text. Your legal adviser should supply the final terms before the site goes live.
        </p>
        <h2>Offers and quotations</h2>
        <p>Quotations are valid for the period stated on each offer. Prices, grades and availability are confirmed in writing before an order is accepted.</p>
        <h2>Documents</h2>
        <p>The certificate of analysis and safety data sheet for each offered material are provided before an order is confirmed.</p>
        <h2>Payment, delivery and risk</h2>
        <p>Payment terms, Incoterms and the point at which risk passes are set out in each written offer.</p>
        <h2>Contact</h2>
        <p>
          Questions about these terms: <a href={`mailto:${company.email}`}>{company.email}</a>
        </p>
      </div>
    </main>
  );
}
