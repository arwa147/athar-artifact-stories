import { createFileRoute } from '@tanstack/react-router';
import { NewsPage } from '@/components/athar/site';
import { metadata } from '@/lib/content';
export const Route=createFileRoute('/news')({head:()=>metadata('الأخبار والحكايات'),component:NewsPage});
