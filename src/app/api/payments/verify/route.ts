import { credentials,validSignature,getOrder,confirmPayment,sameOrigin,errorResponse,CheckoutError } from '@/lib/payments';
export const runtime='nodejs';
export async function POST(request:Request){try{
  sameOrigin(request);const body=await request.json();const {secret}=credentials();
  const order=await getOrder(body.razorpay_order_id);
  if(!validSignature(`${order.id}|${body.razorpay_payment_id}`,body.razorpay_signature,secret))throw new CheckoutError('Payment signature verification failed.',400);
  const paid=await confirmPayment(order,body.razorpay_payment_id);
  return Response.json({id:order.id,status:paid?'paid':'pending'});
}catch(error){return errorResponse(error);}}
