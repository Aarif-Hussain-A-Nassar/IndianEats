/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS harness installs a TypeScript require hook. */
// Run server-side TypeScript through the project's TypeScript compiler.
const ts = require('typescript');
const fs = require('node:fs');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true } }).outputText, filename);
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createHmac } = require('node:crypto');
const { validateItems, validateCustomer, validSignature, credentials, confirmPayment } = require('../src/lib/payments.ts');
const { products } = require('../src/lib/catalog.ts');
test('catalog contains 23 unique products with local placeholders', () => {
  assert.equal(products.length, 23);
  assert.equal(new Set(products.map(p => p.id)).size, 23);
  for (const p of products) assert.ok(fs.existsSync(`public${p.image}`));
});
test('server ignores supplied prices and combines identical lines', () => {
  const lines = validateItems([{ id:'cardamom', variant:'small', quantity:2, price:1 }, { id:'cardamom', variant:'small', quantity:1 }]);
  assert.equal(lines.length, 1); assert.equal(lines[0].quantity, 3); assert.equal(lines[0].price, products[0].variants[0].price);
});
test('rejects unknown products, variants, fractional quantities and aggregate overstock', () => {
  for (const items of [[], [{id:'unknown',variant:'small',quantity:1}], [{id:'cardamom',variant:'bad',quantity:1}], [{id:'cardamom',variant:'small',quantity:1.5}], [{id:'cardamom',variant:'small',quantity:15},{id:'cardamom',variant:'large',quantity:6}]]) assert.throws(()=>validateItems(items));
});
test('payment signatures reject tampering and malformed hex', () => {
  const secret='test-only-secret', data='order_test|pay_test';
  const signature=createHmac('sha256',secret).update(data).digest('hex');
  assert.equal(validSignature(data, signature, secret),true);
  assert.equal(validSignature(data+'x', signature, secret),false);
  assert.equal(validSignature(data,'not-hex',secret),false);
});
test('live credentials are rejected', () => {
  const previous=process.env.RAZORPAY_KEY_ID;
  process.env.RAZORPAY_KEY_ID='rzp_live_test';assert.throws(credentials);
  if(previous===undefined)delete process.env.RAZORPAY_KEY_ID;else process.env.RAZORPAY_KEY_ID=previous;
});
test('delivery details require valid contact data', () => {
  assert.throws(()=>validateCustomer({name:'Test',email:'bad',phone:'1',address:'Sample',pincode:'0'}));
  assert.equal(validateCustomer({name:'Test',email:'test@example.com',phone:'9999999999',address:'Sample address',pincode:'560001'}).name,'Test');
});
test('authorized payments stay pending and amount mismatches cannot mark an order paid', async () => {
  const original=global.fetch, key=process.env.RAZORPAY_KEY_ID, secret=process.env.RAZORPAY_KEY_SECRET;
  process.env.RAZORPAY_KEY_ID='rzp_test_unit';process.env.RAZORPAY_KEY_SECRET='unit';
  const order={id:'order_test',amount:9900,currency:'INR',status:'created'};
  try {
    global.fetch=async()=>Response.json({order_id:order.id,amount:9900,currency:'INR',status:'authorized'});
    assert.equal(await confirmPayment(order,'pay_test'),false);
    global.fetch=async()=>Response.json({order_id:order.id,amount:1,currency:'INR',status:'captured'});
    await assert.rejects(()=>confirmPayment(order,'pay_test'));
  } finally {global.fetch=original;for(const [name,value] of [['RAZORPAY_KEY_ID',key],['RAZORPAY_KEY_SECRET',secret]]){if(value===undefined)delete process.env[name];else process.env[name]=value;}}
});
