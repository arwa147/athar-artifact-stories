import { queryOptions } from '@tanstack/react-query';
import { getSite, getAdmin } from './content.functions';
export const siteQuery=()=>queryOptions({queryKey:['site'],queryFn:()=>getSite(),staleTime:0});
export const adminQuery=()=>queryOptions({queryKey:['admin'],queryFn:()=>getAdmin(),staleTime:0});
