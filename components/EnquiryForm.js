'use client';

import { useState } from 'react';
import { categories, company } from '@/lib/site';

// Frontend only: the form validates and prepares the enquiry text.
// No data is sent anywhere until a backend or email service is connected.

const empty = {
  name: '',
  company: '',
  email: '',
  phone: '',
  group: '',
  product: '',
  quantity: '',
  packaging: '',
  destination: '',
  notes: '',
};

const required = ['name', 'company', 'email', 'group', 'product', 'destination'];

function Field({ id, label, req, children, error }) {
  return (
    <div className={`field${error ? ' has-error' : ''}`}>
      <label htmlFor={id}>
        {label}
        {req && <span className="req" aria-hidden="true">&nbsp;*</span>}
      </label>
      {children}
      {error && (
        <p className="err" id={`${id}-err`}>
          {error}
        </p>
      )}
    </div>
  );
}

export default function EnquiryForm() {
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState({});
  const [summary, setSummary] = useState('');
  const [copied, setCopied] = useState('');

  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });

  const validate = () => {
    const e = {};
    for (const k of required) if (!v[k].trim()) e[k] = 'Fill in this field to continue.';
    if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Enter an email address like name@company.com.';
    return e;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    setCopied('');
    if (Object.keys(e).length) {
      setSummary('');
      document.getElementById(Object.keys(e)[0])?.focus();
      return;
    }
    const lines = [
      `Enquiry for ${company.name}`,
      '',
      `Contact: ${v.name}`,
      `Company: ${v.company}`,
      `Email: ${v.email}`,
      v.phone ? `Phone: ${v.phone}` : null,
      '',
      `Product group: ${v.group}`,
      `Product and grade: ${v.product}`,
      v.quantity ? `Quantity: ${v.quantity}` : null,
      v.packaging ? `Packaging: ${v.packaging}` : null,
      `Delivery destination: ${v.destination}`,
      v.notes ? `Notes: ${v.notes}` : null,
    ].filter((l) => l !== null);
    setSummary(lines.join('\n'));
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied('Enquiry copied. Paste it into an email to our sales team.');
    } catch {
      setCopied('Copying is blocked in this browser. Select the text above and copy it manually.');
    }
  };

  const reset = () => {
    setV(empty);
    setErrors({});
    setSummary('');
    setCopied('');
  };

  const err = (k) => errors[k];
  const aria = (k) => (errors[k] ? { 'aria-invalid': true, 'aria-describedby': `${k}-err` } : {});

  return (
    <form className="rfq" onSubmit={onSubmit} noValidate>
      <h3>Request a quotation</h3>
      <p className="muted">Fields marked * are required.</p>

      <div className="grid2">
        <Field id="name" label="Your name" req error={err('name')}>
          <input id="name" autoComplete="name" value={v.name} onChange={set('name')} {...aria('name')} />
        </Field>
        <Field id="company" label="Company" req error={err('company')}>
          <input id="company" autoComplete="organization" value={v.company} onChange={set('company')} {...aria('company')} />
        </Field>
        <Field id="email" label="Business email" req error={err('email')}>
          <input id="email" type="email" autoComplete="email" value={v.email} onChange={set('email')} {...aria('email')} />
        </Field>
        <Field id="phone" label="Phone or WhatsApp">
          <input id="phone" type="tel" autoComplete="tel" value={v.phone} onChange={set('phone')} />
        </Field>
      </div>

      <Field id="group" label="Product group" req error={err('group')}>
        <select id="group" value={v.group} onChange={set('group')} {...aria('group')}>
          <option value="">Choose a group</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
          <option>Other / not listed</option>
        </select>
      </Field>

      <Field id="product" label="Product name and grade" req error={err('product')}>
        <input id="product" placeholder="For example, Group II base oil 150N" value={v.product} onChange={set('product')} {...aria('product')} />
      </Field>

      <div className="grid2">
        <Field id="quantity" label="Quantity">
          <input id="quantity" placeholder="For example, 4 × 20 ft containers" value={v.quantity} onChange={set('quantity')} />
        </Field>
        <Field id="packaging" label="Packaging">
          <select id="packaging" value={v.packaging} onChange={set('packaging')}>
            <option value="">No preference</option>
            <option>Drums</option>
            <option>IBC totes</option>
            <option>25 kg bags</option>
            <option>Jumbo bags</option>
            <option>Flexitank</option>
            <option>ISO tank</option>
            <option>Bulk</option>
          </select>
        </Field>
      </div>

      <Field id="destination" label="Delivery port or city" req error={err('destination')}>
        <input id="destination" value={v.destination} onChange={set('destination')} {...aria('destination')} />
      </Field>

      <Field id="notes" label="Specification or other notes">
        <textarea id="notes" rows={4} value={v.notes} onChange={set('notes')} />
      </Field>

      <div className="actions">
        <button type="submit" className="btn btn-primary">Prepare enquiry</button>
        <button type="button" className="btn btn-quiet" onClick={reset}>Clear form</button>
      </div>

      {summary && (
        <div className="prepared" role="status">
          <p className="prepared-title">Your enquiry is ready</p>
          <pre>{summary}</pre>
          <div className="actions">
            <button type="button" className="btn btn-primary" onClick={copy}>Copy enquiry</button>
            <a className="btn btn-quiet" href={`mailto:${company.email}?subject=${encodeURIComponent('Quotation request: ' + v.product)}&body=${encodeURIComponent(summary)}`}>
              Open in email
            </a>
          </div>
          {copied && <p className="muted">{copied}</p>}
        </div>
      )}

      <p className="fine">
        Online submission is not connected yet. Nothing you type here is sent or stored; you copy or email
        the prepared enquiry yourself.
      </p>
    </form>
  );
}
