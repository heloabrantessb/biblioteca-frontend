import { OmegaIcon } from "lucide-react";

test.describe('Testes de Usuários', () => {
    test('deve permitir o cadastro de um novo usuário', async ({ page }) => {
        const nomeAleatorio = `Usuário ${Math.floor(Math.random() * 1000)}`;
        const emailAleatorio = `usuario${Math.floor(Math.random() * 1000)}@teste.com`;

        page.goto('/usuarios');
        await page.locator('.fab').click();
        await page.fill('input[name="nome"]', nomeAleatorio);
        await page.fill('input[name="email"]', emailAleatorio);
        await page.fill('input[name="senha"]', 'senha123');
        await selectOption('select[name="tipo"]', 'aluno');

        const responsePromise = page.waitForResponse(response =>
            response.url().includes('/usuarios') && response.request().method() === 'POST' && response.status() >= 200 && response.status() < 300
        );

        await page.getByRole('button', { name: 'Confirmar' }).click();
        const response = await responsePromise;
        const responseData = await response.json();

        await expect(page.locator('.modal')).not.toBeVisible();
    })

    test('deve permitir excluir um usuário', async ({ page }) => {
        await page.goto('/usuarios');
        await page.waitForSelector('.list-card');

        const primeiroNome = page.locator('.list-card').first();
        const nomeUsuario = await primeiroNome.locator('.list-card__title').innerText();

        await primeiroNome.locator('button:has-text("Excluir")').click();
        await page.getByRole('button', { name: 'Confirmar' }).click();

        
    })

    test('deve permitir editar um usuário', async ({ page }) => {
        await page.goto('/usuarios');
            await page.waitForSelector('.list-card');
        
            const primeiroUsuario = page.locator('.list-card').first();
            const nomeOriginal = await primeiroUsuario.locator('.list-card__title').innerText();
        
            await primeiroUsuario.locator('button:has-text("Editar")').click();
            await expect(page.locator('.modal')).toBeVisible();
        
            const inputTitulo = page.locator('input[name="nome"]');
            await inputTitulo.click();
            await inputTitulo.fill(nomeOriginal + ' - Editado');
        
            const responsePromise = page.waitForResponse(response => response.url().includes('/usuarios/') && response.request().method() === 'PUT' && response.status() >= 200 && response.status() < 300);
        
            await page.getByRole('button', { name: 'Confirmar' }).click();
            await responsePromise;
        
            await expect(page.locator('.modal')).not.toBeVisible();
            await expect(page.locator('.list-card', { hasText: nomeOriginal + ' - Editado' })).toBeVisible();
    })
});
