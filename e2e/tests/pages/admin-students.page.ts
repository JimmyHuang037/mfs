import { Page, expect } from '@playwright/test';

export class AdminStudentsPage {
  constructor(private page: Page) {}

  get rows() { return this.page.locator('.data-table tbody tr'); }
  get addCard() { return this.page.locator('.add-card'); }

  async login(username: string, password: string) {
    await this.page.goto('/login');
    await this.page.getByRole('tab', { name: '管理员登录' }).click();
    const panel = this.page.getByRole('tabpanel', { name: '管理员登录' });
    await panel.getByLabel('用户名').fill(username);
    await panel.getByLabel('密码').fill(password);
    await this.page.getByRole('button', { name: '登录', exact: true }).click();
    await expect(this.page).toHaveURL(/admin\/students/);
    await expect(this.rows.first()).toBeVisible();
  }

  async addStudent(student: { id: string; name: string; password: string }) {
    await this.addCard.getByLabel('学号').fill(student.id);
    await this.addCard.getByLabel('姓名').fill(student.name);
    await this.addCard.getByLabel('密码').fill(student.password);
    await this.addCard.getByLabel('班级').click();
    await this.page.getByRole('option', { name: '高一(1)班', exact: true }).click();
    await this.addCard.getByRole('button', { name: '添加', exact: true }).click();
  }

  row(studentId: string) { return this.rows.filter({ hasText: studentId }); }

  async deleteStudent(studentId: string) {
    this.page.once('dialog', dialog => dialog.accept());
    await this.row(studentId).getByRole('button', { name: '删除' }).click();
  }
}
