import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';
import { ScoresPage } from './pages/scores.page';
import { ALL_STUDENTS } from './helpers/all-students';

test.describe('全部学生真实登录', () => {
  for (const student of ALL_STUDENTS) {
    test(`${student.id} ${student.name} - 登录并读取本人成绩`, async ({ page }) => {
      console.log(`[E2E] student login: ${student.id}`);
      const loginPage = new LoginPage(page);
      await loginPage.goTo();
      await loginPage.loginAsStudent(student.id, student.password);
      await expect(page).toHaveURL(/student\/scores/);
      const scoresPage = new ScoresPage(page);
      await expect(scoresPage.header).toHaveText(student.name);
      await expect(scoresPage.detailRows).toHaveCount(6);
    });
  }
});
