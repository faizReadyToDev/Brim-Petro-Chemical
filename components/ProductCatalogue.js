'use client';

import { useMemo, useState } from 'react';
import Icon from '@/components/Icon';
import { casNumbers, categories, categoryIcons, products } from '@/lib/site';

export default function ProductCatalogue() {
  const [cat, setCat] = useState('All products');
  const [query, setQuery] = useState('');

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (cat === 'All products' || p.cat === cat) &&
        (!q || `${p.name} ${p.grades} ${p.use}`.toLowerCase().includes(q))
    );
  }, [cat, query]);

  return (
    <div className="catalogue">
      <div className="groups" role="group" aria-label="Filter by product group">
        {categories.map((c) => {
          const n = products.filter((p) => p.cat === c).length;
          return (
            <button
              key={c}
              type="button"
              className="group"
              aria-pressed={cat === c}
              onClick={() => setCat(cat === c ? 'All products' : c)}
            >
              <Icon name={categoryIcons[c]} size={36} />
              <span className="group-name">{c}</span>
              <span className="group-count">
                {n} listed {n === 1 ? 'product' : 'products'}
              </span>
            </button>
          );
        })}
      </div>

      <div className="cat-tools">
        <div className="cat-state">
          <button
            type="button"
            className="chip"
            aria-pressed={cat === 'All products'}
            onClick={() => setCat('All products')}
          >
            All products
          </button>
          <span className="muted" aria-live="polite">
            {cat === 'All products' ? 'Choose a group above to narrow the list.' : `Showing ${cat.toLowerCase()}.`}
          </span>
        </div>
        <label className="search">
          <span className="sr">Search products</span>
          <input
            type="search"
            placeholder="Search product, grade or use"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      <table className="ptable stack">
        <thead>
          <tr>
            <th scope="col">Product</th>
            <th scope="col">CAS no.</th>
            <th scope="col">Typical grades</th>
            <th scope="col">Packaging</th>
            <th scope="col">Common uses</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => (
            <tr key={p.name}>
              <td data-l="Product">
                <strong>{p.name}</strong>
                <span className="pcat">{p.cat}</span>
              </td>
              <td data-l="CAS no." className="cas">{casNumbers[p.name] || 'On request'}</td>
              <td data-l="Grades">{p.grades}</td>
              <td data-l="Packaging">{p.pack}</td>
              <td data-l="Uses">{p.use}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {rows.length === 0 && (
        <p className="empty">
          No listed product matches “{query}”. We source beyond this list, so include it in your enquiry
          and we will check availability.
        </p>
      )}
      <p className="note">
        Showing {rows.length} of {products.length} listed products. Grades, documents and availability are
        confirmed for each enquiry.
      </p>
    </div>
  );
}
