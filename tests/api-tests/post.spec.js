import { test, expect } from '@playwright/test';

test('API POST - Create a new user in ReqRes', async ({ request }) =>{
    //1. Prepare test data
    const userData ={
        name: 'Tony',
        job: 'Teacher'
    };
  //2. send POST request
  const response = await request.post('https://reqres.in', {
    data: userData });

  //additional debugging to check status code
  console.log('Called URL:', response.url());
  console.log('Status received:', response.status());

  //3. Assert: successful created a user with 201 code
   expect(response.status()).toBe(201);
   

  //4. check data
  const body = await response.json();
  console.log('Response body:', body);

  //5. Assert: check the data matching
  expect(body.name).toBe('Tony');
  expect(body.job).toBe('Teacher');
 // expect(body.id).toBeDefined(); //to create id in reqres
 // expect(body.createdAt).toBeDefined(); //ask reqres to give timestamp

});
