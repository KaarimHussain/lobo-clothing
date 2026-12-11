import { Suspense } from 'react';
import { SearchView } from '../store';

export default function Page() {
  return <Suspense fallback={<div className="store-shell"><p className="loading">Loading…</p></div>}><SearchView /></Suspense>;
}
