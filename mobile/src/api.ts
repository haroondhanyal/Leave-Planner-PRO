import type { Employee, Leave } from './types';
const base=(process.env.EXPO_PUBLIC_API_URL||'http://localhost:4000').replace(/\/$/,'');
export async function api<T>(path:string,init:RequestInit={}):Promise<T>{const response=await fetch(`${base}${path}`,{...init,headers:{'content-type':'application/json',...init.headers}});const data=await response.json().catch(()=>({}));if(!response.ok)throw new Error(data.error||`API error ${response.status}`);return data as T}
export const jsonPost=(body:unknown):RequestInit=>({method:'POST',body:JSON.stringify(body)});
export type BootData={employees:Employee[];leaves:Leave[]};
