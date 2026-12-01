import Store from '../../store';
import { catalog } from '../../catalog';
import { Suspense } from 'react';
export function generateStaticParams(){return catalog.map(product=>({id:product.id}));}
async function Product({params}:{params:Promise<{id:string}>}){const {id}=await params;return <Store view="product" id={id}/>}
export default function Page({params}:{params:Promise<{id:string}>}){return <Suspense fallback={<p>Loading product…</p>}><Product params={params}/></Suspense>}
