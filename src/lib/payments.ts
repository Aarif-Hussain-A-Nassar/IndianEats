import { createHmac, timingSafeEqual, randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile, rename } from 'node:fs/promises';
import path from 'node:path';
import { products } from './catalog';

export class CheckoutError extends Error { constructor(message:string, public status=400){super(message);} }
export function credentials() {
  const key=process.env.RAZORPAY_KEY_ID, secret=process.env.RAZORPAY_KEY_SECRET;
  if(!key?.startsWith('rzp_test_') || !secret || key.includes('replace')) throw new CheckoutError('Add your Razorpay test keys to .env.local and restart the development server.',503);
  return {key,secret};
}
export function validSignature(data:string, signature:unknown, secret:string) {
  if(typeof signature!=='string'|| !/^[a-f0-9]{64}$/i.test(signature)) return false;
  return timingSafeEqual(Buffer.from(signature,'hex'),createHmac('sha256',secret).update(data).digest());
}
export type Line = {id:string;variant:string;quantity:number;name:string;pack:string;price:number};
export function validateItems(input:unknown): Line[] {
  if(!Array.isArray(input)||!input.length||input.length>100) throw new CheckoutError('Your bag must contain between 1 and 100 items.');
  const counts=new Map<string,number>(); const lines=new Map<string,Line>();
  for(const item of input) {
    const p=products.find(p=>p.id===item?.id); const v=p?.variants.find(v=>v.id===item?.variant);
    if(!p||!v||!Number.isInteger(item.quantity)||item.quantity<1||item.quantity>20) throw new CheckoutError('Invalid product, pack size or quantity.');
    const count=(counts.get(p.id)||0)+item.quantity; counts.set(p.id,count);
    if(count>p.stock) throw new CheckoutError(`Sample stock limit exceeded for ${p.name}.`);
    const id=`${p.id}:${v.id}`; const existing=lines.get(id);
    lines.set(id,{id:p.id,variant:v.id,quantity:(existing?.quantity||0)+item.quantity,name:p.name,pack:v.label,price:v.price});
  }
  if([...counts.values()].reduce((a,b)=>a+b,0)>100) throw new CheckoutError('Bag limit is 100 items.');
  return [...lines.values()];
}
export type Customer = {name:string;email:string;phone:string;address:string;pincode:string};
export function validateCustomer(input:unknown):Customer {
  if(!input || typeof input!=='object') throw new CheckoutError('Enter delivery details.');
  const c=input as Record<string,unknown>;
  for(const key of ['name','email','phone','address','pincode']) if(typeof c[key]!=='string'||!(c[key] as string).trim()||(c[key] as string).length>500) throw new CheckoutError('Complete all delivery fields.');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email as string)|| !/^[6-9]\d{9}$/.test(c.phone as string)|| !/^[1-9]\d{5}$/.test(c.pincode as string)) throw new CheckoutError('Enter a valid email, 10-digit Indian phone number and 6-digit PIN code.');
  return Object.fromEntries(['name','email','phone','address','pincode'].map(k=>[k,(c[k] as string).trim()])) as Customer;
}
export type Order = {id:string;amount:number;currency:'INR';items:Line[];customer:Customer;status:'created'|'paid';paymentId?:string;createdAt:string};
const directory=path.join(process.cwd(),'.data','orders');
function filename(id:string){if(!/^order_[A-Za-z0-9]+$/.test(id))throw new CheckoutError('Invalid order ID.');return path.join(directory,`${id}.json`);}
export async function getOrder(id:string):Promise<Order>{try{return JSON.parse(await readFile(filename(id),'utf8'));}catch(e){if((e as NodeJS.ErrnoException).code==='ENOENT')throw new CheckoutError('Order not found.',404);throw e;}}
export async function saveOrder(order:Order){await mkdir(directory,{recursive:true});const file=filename(order.id);const temp=`${file}.${randomUUID()}.tmp`;await writeFile(temp,JSON.stringify(order,null,2));await rename(temp,file);}
export async function razorpay(endpoint:string, body?:unknown) {
  const {key,secret}=credentials();
  const response=await fetch(`https://api.razorpay.com/v1/${endpoint}`,{method:body?'POST':'GET',headers:{Authorization:`Basic ${Buffer.from(`${key}:${secret}`).toString('base64')}`,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(15000),cache:'no-store'});
  if(!response.ok) throw new CheckoutError('Razorpay could not complete the request. Check your test credentials or try again.',502);
  return response.json();
}
export async function confirmPayment(order:Order,paymentId:string) {
  if(!/^pay_[A-Za-z0-9]+$/.test(paymentId))throw new CheckoutError('Invalid payment ID.');
  const payment=await razorpay(`payments/${paymentId}`);
  if(payment.order_id!==order.id||payment.amount!==order.amount||payment.currency!=='INR') throw new CheckoutError('Payment does not match this order.');
  if(payment.status!=='captured') return false;
  await saveOrder({...order,status:'paid',paymentId});return true;
}
export function sameOrigin(request:Request){
  const origin=request.headers.get('origin');
  let allowed=false;
  try { const url=new URL(origin||''); allowed=['http:','https:'].includes(url.protocol)&&url.host===(request.headers.get('host')||new URL(request.url).host); } catch { /* Reject missing or malformed origins. */ }
  if(!allowed)throw new CheckoutError('Request origin is not allowed.',403);
}
export function errorResponse(error:unknown){return Response.json({error:error instanceof CheckoutError?error.message:'Unable to complete the request. Please try again.'},{status:error instanceof CheckoutError?error.status:500});}
