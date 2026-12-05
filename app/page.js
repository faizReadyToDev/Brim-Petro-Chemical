import Logo from '@/components/Logo';
import ThemeToggle from '@/components/ThemeToggle';
import RefineryScene from '@/components/RefineryScene';
import ProductCatalogue from '@/components/ProductCatalogue';
import EnquiryForm from '@/components/EnquiryForm';
import Icon from '@/components/Icon';
import {
  company,
  nav,
  capabilities,
  industries,
  steps,
  documents,
  packaging,
  faqs,
  categories,
  products,
  compliance,
  legalLinks,
} from '@/lib/site';

// Marks details the owner must replace before launch.
function Ph({ children }) {
  return (
    <span className="ph" title="Placeholder: replace in lib/site.js">
      {children}
    </span>
  );
}

function Header() {
  return (
    <header className="topbar">
      <div className="wrap topbar-in">
        <a href="#top" className="brand" aria-label={`${company.name} home`}>
          <Logo light />
        </a>
        <nav className="nav" aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn btn-flare nav-cta">
          Request a quote
        </a>
        <ThemeToggle />
        <details className="menu">
          <summary>Menu</summary>
          <div className="menu-panel">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
            <a href="#contact" className="btn btn-flare">
              Request a quote
            </a>
          </div>
        </details>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-copy">
        <p className="hero-kicker">{company.tagline}</p>
        <h1>
          Petrochemicals sourced to your specification, delivered with <em>every document.</em>
        </h1>
        <p className="lede">
          {company.name} supplies base oils, solvents, polymers, glycols, bitumen and industrial chemicals
          to manufacturers and distributors. Tell us the grade you need; we handle the sourcing, the paperwork
          and the shipment.
        </p>
        <div className="hero-actions">
          <a href="#contact" className="btn btn-flare btn-lg">
            Request a quotation
          </a>
          <a href="#products" className="btn btn-ghost btn-lg">
            Browse products
          </a>
        </div>
      </div>
      <div className="hero-art">
        <RefineryScene />
      </div>
      <div className="hero-strip">
        <div className="wrap strip-in">
          <div>
            <span className="strip-k">{products.length}</span>
            <span className="strip-l">listed products across {categories.length} groups</span>
          </div>
          <div>
            <span className="strip-k">{packaging.length}</span>
            <span className="strip-l">packaging formats, drums to bulk</span>
          </div>
          <div>
            <span className="strip-k">CoA + SDS</span>
            <span className="strip-l">shared before you place an order</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  return (
    <section className="band band-white">
      <div className="wrap caps">
        {capabilities.map((c) => (
          <div key={c.title} className="cap">
            <Icon name={c.icon} size={36} />
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Statement() {
  return (
    <section className="statement" aria-label="Our commitment">
      <div className="wrap statement-in">
        <span className="quote-mark" aria-hidden="true">
          “
        </span>
        <blockquote>
          <img className="seal" src="brand/brim-badge-original.jpeg" width="1254" height="1254" alt="" aria-hidden="true" />
          <p>A specification is a promise. We read it before we quote, and we check the documents before anything ships.</p>
          <footer>The principle behind every {company.name} offer</footer>
        </blockquote>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="band band-stone" id="about">
      <div className="wrap about">
        <div className="about-copy">
          <p className="eyebrow">About {company.short}</p>
          <h2>A trading partner that reads the spec sheet first.</h2>
          <p>
            {company.name} is a chemical trading company serving industrial buyers who need dependable
            supply of petrochemical raw materials. We work with refiners, producers and established
            distributors to source the grade, quantity and packaging each customer needs.
          </p>
          <p>
            Every enquiry is handled by one account contact who checks the technical requirement, shares the
            supporting documents, and stays with the order until it is delivered. Clear terms, written offers and
            prompt answers are how we earn repeat business.
          </p>
        </div>
        <aside className="profile" aria-label="Company profile">
          <div className="profile-logo">
            <Logo />
          </div>
          <h3>Company profile</h3>
          <dl>
            <div>
              <dt>Company</dt>
              <dd>{company.name}</dd>
            </div>
            <div>
              <dt>Business</dt>
              <dd>Petrochemical and industrial chemical trading</dd>
            </div>
            <div>
              <dt>Customers</dt>
              <dd>Manufacturers, blenders and distributors</dd>
            </div>
            <div>
              <dt>Registered office</dt>
              <dd>
                <Ph>{company.address.join(', ')}</Ph>
              </dd>
            </div>
            <div>
              <dt>Registration</dt>
              <dd>
                <Ph>{company.licence}</Ph>
              </dd>
            </div>
            <div>
              <dt>Trade terms</dt>
              <dd>FOB, CFR, CIF and others on request</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section className="band band-white" id="products">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">The catalogue</p>
          <h2>Products we supply</h2>
          <p>
            A working list of the materials our customers buy most often. Filter by group or search by grade.
            If your product is not listed, ask us anyway.
          </p>
        </div>
        <ProductCatalogue />
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section className="band band-petrol" id="industries">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">Who we supply</p>
          <h2>Industries we serve</h2>
          <p>Raw materials for the plants that make lubricants, coatings, packaging, detergents, roads and fibres.</p>
        </div>
        <div className="ind-grid">
          {industries.map((i) => (
            <div key={i.title} className="ind">
              <Icon name={i.icon} size={40} />
              <h3>{i.title}</h3>
              <p>{i.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="band band-stone" id="process">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">How we work</p>
          <h2>From enquiry to delivery in five steps</h2>
          <p>The same sequence for a single container or a recurring monthly contract.</p>
        </div>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="step-n" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Quality() {
  return (
    <section className="band band-white" id="quality">
      <div className="wrap quality">
        <div>
          <div className="sec-head">
            <p className="eyebrow">Quality and documents</p>
          <h2>Documents your QA and customs teams need</h2>
            <p>Shared at the offer stage, so you can approve the material before any money moves.</p>
          </div>
          <ul className="docs">
            {documents.map((d) => (
              <li key={d.code}>
                <span className="doc-code">{d.code}</span>
                <div>
                  <h3>{d.name}</h3>
                  <p>{d.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <aside className="pack" aria-labelledby="pack-h">
          <h3 id="pack-h">Packaging options</h3>
          <table>
            <tbody>
              {packaging.map((p) => (
                <tr key={p.name}>
                  <th scope="row">
                    <span className="pk">
                      <Icon name={p.icon} size={28} />
                      {p.name}
                    </span>
                  </th>
                  <td>{p.size}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="fine">Availability of each format depends on the product and loading point.</p>
        </aside>
      </div>
    </section>
  );
}

function Compliance() {
  return (
    <section className="band band-stone" id="compliance">
      <div className="wrap compliance">
        <div className="compliance-intro">
          <div className="sec-head">
            <h2>Safety, handling and compliance</h2>
            <p>How we keep hazardous and regulated materials moving safely from our supplier to your site.</p>
          </div>
          <aside className="certs" aria-labelledby="certs-h">
            <h3 id="certs-h">Certificates and registrations</h3>
            <p>
              <Ph>Add each certificate you hold here, with its number and expiry date.</Ph>
            </p>
            <p className="fine">Only list certificates that are current and held in your name.</p>
          </aside>
        </div>
        <ul className="rules">
          {compliance.map((c) => (
            <li key={c.title}>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="band band-stone" id="faq">
      <div className="wrap faq">
        <div className="sec-head">
          <p className="eyebrow">Before you enquire</p>
          <h2>Common questions</h2>
          <p>Answers to what new buyers ask us most often.</p>
        </div>
        <div className="faq-list">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="band band-petrol contact" id="contact">
      <div className="wrap contact-in">
        <div className="contact-copy">
          <p className="eyebrow">Start an enquiry</p>
          <h2>Tell us what you need to buy.</h2>
          <p>
            Send the product, grade, quantity and destination. Our sales team replies with availability and
            next steps within one business day.
          </p>
          <dl className="contact-list">
            <div>
              <dt>Office</dt>
              <dd>
                <Ph>{company.address[0]}</Ph>
                <br />
                {company.address[1]}
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${company.phone.replace(/\s/g, '')}`}>
                  <Ph>{company.phone}</Ph>
                </a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${company.email}`}>
                  <Ph>{company.email}</Ph>
                </a>
              </dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>
                <Ph>{company.hours}</Ph>
              </dd>
            </div>
          </dl>
          <p className="ph-note">
            <span className="ph">Highlighted</span> details are placeholders. Replace them in{' '}
            <code>lib/site.js</code> before publishing.
          </p>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap foot-in">
        <div className="foot-brand">
          <Logo light />
          <p>Petrochemical and industrial chemical trading for manufacturers and distributors.</p>
        </div>
        <nav aria-label="Footer" className="foot-nav">
          <div>
            <h4>Company</h4>
            <a href="#about">About us</a>
            <a href="#process">How we work</a>
            <a href="#quality">Quality and documents</a>
            <a href="#compliance">Safety and compliance</a>
            {legalLinks.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </div>
          <div>
            <h4>Products</h4>
            {categories.slice(0, 4).map((c) => (
              <a key={c} href="#products">
                {c}
              </a>
            ))}
          </div>
          <div>
            <h4>Contact</h4>
            <a href="#contact">Request a quotation</a>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <span>{company.phone}</span>
          </div>
        </nav>
      </div>
      <div className="wrap foot-mark" aria-hidden="true">
        {company.name}
      </div>
      <div className="wrap foot-legal">
        <span>
          © {year} {company.name}. All rights reserved.
        </span>
        <span>
          Product names and grades are indicative. All supply is subject to written confirmation.
        </span>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Capabilities />
        <Statement />
        <About />
        <Products />
        <Industries />
        <Process />
        <Quality />
        <Compliance />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
