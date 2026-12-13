import { createFileRoute } from '@tanstack/react-router';
import { DetailPage } from '@/components/athar/site';
import { metadata } from '@/lib/content';
export const Route=createFileRoute('/services_/$slug')({head:()=>metadata('تفاصيل الخدمة'),component:Page});
function Page(){const {slug}=Route.useParams();return <DetailPage table="services" slug={slug}/>;}
