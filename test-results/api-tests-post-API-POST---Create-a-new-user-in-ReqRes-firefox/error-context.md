# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api-tests\post.spec.js >> API POST - Create a new user in ReqRes
- Location: tests\api-tests\post.spec.js:3:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: 404
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('API POST - Create a new user in ReqRes', async ({ request }) =>{
  4  |     //1. Prepare test data
  5  |     const userData ={
  6  |         name: 'Tony',
  7  |         job: 'Teacher'
  8  |     };
  9  |   //2. send POST request
  10 |   const response = await request.post('https://reqres.in', {
  11 |     data: userData });
  12 | 
  13 |   //additional debugging to check status code
  14 |   console.log('Called URL:', response.url());
  15 |   console.log('Status received:', response.status());
  16 | 
  17 |   //3. Assert: successful created a user with 201 code
> 18 |    expect(response.status()).toBe(201);
     |                              ^ Error: expect(received).toBe(expected) // Object.is equality
  19 |    
  20 | 
  21 |   //4. check data
  22 |   const body = await response.json();
  23 |   console.log('Response body:', body);
  24 | 
  25 |   //5. Assert: check the data matching
  26 |   expect(body.name).toBe('Tony');
  27 |   expect(body.job).toBe('Teacher');
  28 |  // expect(body.id).toBeDefined(); //to create id in reqres
  29 |  // expect(body.createdAt).toBeDefined(); //ask reqres to give timestamp
  30 | 
  31 | });
  32 | 
```