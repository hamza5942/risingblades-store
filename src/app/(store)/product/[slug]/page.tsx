import { Suspense } from "react";
import ProductRoute from "./ProductRoute";
type Props={params:Promise<{slug:string}>};
async function ProductRouteForSlug({params}:Props){const {slug}=await params;return <ProductRoute slug={slug}/>}
export default function ProductPage(props:Props){return <Suspense fallback={<div className="page-wrap py-24 text-center text-sm text-gray-500">Loading weapon…</div>}><ProductRouteForSlug params={props.params}/></Suspense>}
