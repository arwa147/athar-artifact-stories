import { createFileRoute } from '@tanstack/react-router';
import { AboutPage } from '@/components/athar/site';
import { metadata } from '@/lib/content';
export const Route=createFileRoute('/about')({head:()=>metadata('عن أثر'),component:AboutPage});
