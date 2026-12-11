import { Suspense } from 'react';
import Store from '../../store';
import { catalog } from '../../catalog';

export function generateStaticParams() { return catalog.map(product => ({ id: product.id })); }

async function Product({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Store view="product" id={id} />;
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return <Suspense fallback={<div className="store-shell"><p className="loading">Loading product…</p></div>}><Product params={params} /></Suspense>;
}
