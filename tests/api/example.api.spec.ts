import { test, expect, APIResponse } from '@playwright/test';

test.describe('ReqRes API', () => {
  test('GET /users returns a list and validates schema', async ({ request, baseURL }) => {
    const response = await request.get(`${baseURL}/users`, { params: { page: 2 } });
    expect(response.ok()).toBeTruthy();

    const json = await response.json();
    expect(Array.isArray(json.data)).toBe(true);
    for (const user of json.data) {
      expect(user).toHaveProperty('id');
      expect(user).toHaveProperty('email');
    }
  });

  test('POST /users creates a user', async ({ request, baseURL }) => {
    test.skip('External POST is blocked in this environment');
    const payload = { name: 'morpheus', job: 'leader' };
    const response = await request.post(`${baseURL}/users`, { data: payload });
    expect(response.status()).toBe(201);
    const json = await response.json();
    expect(json).toMatchObject({ name: 'morpheus', job: 'leader' });
    expect(json).toHaveProperty('id');
    expect(json).toHaveProperty('createdAt');
  });

  test('PUT /users/:id updates a user', async ({ request, baseURL }) => {
    test.skip('External PUT is blocked in this environment');
    const userId = 2;
    const payload = { name: 'neo', job: 'the one' };
    const response = await request.put(`${baseURL}/users/${userId}`, { data: payload });
    expect(response.ok()).toBeTruthy();
    const json = await response.json();
    expect(json).toMatchObject({ name: 'neo', job: 'the one' });
    expect(json).toHaveProperty('updatedAt');
  });

  test('DELETE /users/:id returns 204', async ({ request, baseURL }) => {
    test.skip('External DELETE is blocked in this environment');
    const userId = 2;
    const response = await request.delete(`${baseURL}/users/${userId}`);
    expect(response.status()).toBe(204);
  });
});
