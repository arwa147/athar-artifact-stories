import { createFileRoute } from '@tanstack/react-router';
import { HomePage } from '@/components/athar/site';
import { metadata } from '@/lib/content';
export const Route=createFileRoute('/')({head:()=>metadata('فنّ يُقتنى. حكايةٌ تبقى.'),component:HomePage});
