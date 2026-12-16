import { randomUUID } from 'node:crypto';
import { credentials, validateItems, validateCustomer, razorpay, saveOrder, sameOrigin, errorResponse } from '@/lib/payments';
export const runtime='nodejs';
export async function POST(request:Request){try{
  sameOrigin(request);
  const body=await request.json();const items=validateItems(body.items);const customer=validateCustomer(body.customer);const {key}=credentials();
  const amount=items.reduce((sum,i)=>sum+i.price*i.quantity,0);
  const remote=await razorpay('orders',{amount,currency:'INR',receipt:randomUUID(),notes:{mode:'local_test'}});
  await saveOrder({id:remote.id,amount,currency:'INR',items,customer,status:'created',createdAt:new Date().toISOString()});
  return Response.json({id:remote.id,key,amount,currency:'INR'});
}catch(error){return errorResponse(error);}}
