import { createFileRoute } from '@tanstack/react-router';
import { ServicesPage } from '@/components/athar/site';
import { metadata } from '@/lib/content';
export const Route=createFileRoute('/services')({head:()=>metadata('خدماتنا'),component:ServicesPage});
