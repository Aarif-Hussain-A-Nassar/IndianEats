import { credentials,validSignature,getOrder,confirmPayment,errorResponse,CheckoutError } from '@/lib/payments';
export const runtime='nodejs';
export async function POST(request:Request){try{
  credentials();const secret=process.env.RAZORPAY_WEBHOOK_SECRET;
  if(!secret)throw new CheckoutError('Webhook secret is not configured.',503);
  const raw=await request.text();
  if(!validSignature(raw,request.headers.get('x-razorpay-signature'),secret))throw new CheckoutError('Invalid webhook signature.');
  const event=JSON.parse(raw);
  if(event.event==='payment.captured'||event.event==='order.paid'){
    const payment=event.payload?.payment?.entity;
    const order=await getOrder(payment?.order_id);
    // Re-fetch the payment and compare amount/currency; replaying an event is harmless.
    await confirmPayment(order,payment?.id);
  }
  // Failed attempts never downgrade a paid order and can be retried in Checkout.
  return Response.json({received:true});
}catch(error){return errorResponse(error);}}
