import type { Database } from '@/integrations/supabase/types';
export type ContentTable = 'pages' | 'services' | 'partners' | 'news';
export type Content = Database['public']['Tables']['pages']['Row'];
export type Lang = 'ar' | 'en';
export function text(row: Content | undefined, field: 'title'|'summary'|'body', lang: Lang) { return row?.[`${field}_${lang}`] || row?.[`${field}_ar`] || ''; }
export function canManage(role: string, table: string) { return role === 'admin' || (role === 'editor' && ['pages','services','news'].includes(table)); }
export function metadata(title: string, description = 'أثر — نحول الفن والحكايات الثقافية إلى منتجات فنية ملموسة تستحق الاقتناء.') { return { meta: [{title: `${title} | ATHAR أثر`},{name:'description',content:description},{property:'og:title',content:`${title} | ATHAR أثر`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}] }; }
