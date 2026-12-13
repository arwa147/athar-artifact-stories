import { createFileRoute } from '@tanstack/react-router';
import { DetailPage } from '@/components/athar/site';
import { metadata } from '@/lib/content';
export const Route=createFileRoute('/news_/$slug')({head:()=>metadata('تفاصيل الخبر'),component:Page});
function Page(){const {slug}=Route.useParams();return <DetailPage table="news" slug={slug}/>;}
