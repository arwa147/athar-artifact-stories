import { createFileRoute } from '@tanstack/react-router';
import { PartnersPage } from '@/components/athar/site';
import { metadata } from '@/lib/content';
export const Route=createFileRoute('/partners')({head:()=>metadata('شركاؤنا'),component:PartnersPage});
