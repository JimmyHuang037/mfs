import { test, expect } from '@playwright/test';
import { AdminStudentsPage } from './pages/admin-students.page';
import { TEST_ADMIN, NEW_STUDENT } from './helpers/test-data';

test('管理员 - 添加和删除学生 - 页面和数据库读回一致', async ({ page, request }) => {
  const admin = new AdminStudentsPage(page);
  const student = { ...NEW_STUDENT, id: `${NEW_STUDENT.id}${Date.now()}` };
  console.log(`[E2E] admin student CRUD: ${student.id}`);
  await admin.login(TEST_ADMIN.username, TEST_ADMIN.password);
  try {
    await admin.addStudent(student);
    await expect(admin.row(student.id)).toContainText(student.name);
    const saved = await request.get(`/api/students/${student.id}`);
    expect(saved.ok()).toBeTruthy();
    expect((await saved.json()).name).toBe(student.name);
    await admin.deleteStudent(student.id);
    await expect(admin.row(student.id)).toHaveCount(0);
    expect((await request.get(`/api/students/${student.id}`)).status()).toBe(404);
  } finally {
    await request.delete(`/api/students/${student.id}`);
  }
});
