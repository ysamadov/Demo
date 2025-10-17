import { test, expect } from '@playwright/test';

// Demonstrates negative and positive auth flows against ReqRes

test.skip('POST /login fails without password (blocked POST)', async ({ request, baseURL }) => {
  const res = await request.post(`${baseURL}/login`, {
    data: { email: 'peter@klaven' },
  });
  expect(res.status()).toBe(400);
  const body = await res.json();
  expect(body.error).toBe('Missing password');
});

test.skip('POST /register succeeds (blocked POST)', async ({ request, baseURL }) => {
  const res = await request.post(`${baseURL}/register`, {
    data: { email: 'eve.holt@reqres.in', password: 'pistol' },
  });
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body).toHaveProperty('id');
  expect(body).toHaveProperty('token');
});
