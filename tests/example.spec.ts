import { test, expect } from '@playwright/test';
import { prisma } from '../app/lib/prisma';

test.setTimeout(60000);

test.beforeAll(async () => {
  await prisma.categoria.upsert({
    where: { nombre: 'Informática' },
    update: {},
    create: { nombre: 'Informática' },
  });
});

test('Debe realizar el ciclo completo: Crear, Editar y Eliminar', async ({ page }) => {
  // 1. CREATE
  
  await page.goto('http://localhost:3000/libros/nuevo');
  
  // Usamos fill directamente pero con una espera previa
  const tituloInput = page.locator('input[name="titulo"]');
  await tituloInput.waitFor({ state: 'visible' });
  
  await tituloInput.fill('Libro Playwright');
  await page.fill('input[name="autor"]', 'Autor Test');
  await page.fill('input[name="anio"]', '2024');
  await page.fill('input[name="editorial"]', 'Editorial Test');
  await page.selectOption('select[name="categoriaId"]', { index: 1 });
  
  await page.click('button[type="submit"]'); 
  await expect(page).toHaveURL('http://localhost:3000/libros', { timeout: 15000 });

  // 2. UPDATE - Aquí es donde Webkit se pierde
  // Esperamos a que aparezca el botón y le damos click
  const btnEditar = page.locator('text=Editar').first();
  await btnEditar.click();
  
  // PASO CRÍTICO PARA WEBKIT:
  // En lugar de solo esperar la URL, esperamos a que el navegador esté "quieto"
  await page.waitForLoadState('networkidle');
  await expect(page).toHaveURL(/.*\/editar\/.*/);

  const inputEdit = page.locator('input[name="titulo"]');
  // Forzamos a que Playwright espere a que el input sea "Editable" (no solo visible)
  await inputEdit.waitFor({ state: 'attached' });
  await inputEdit.click(); // Un click extra ayuda a despertar el foco en Webkit
  await inputEdit.fill('Libro Actualizado');
  
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL('http://localhost:3000/libros', { timeout: 15000 });
  await expect(page.locator('text=Libro Actualizado').first()).toBeVisible();

  // 3. DELETE
  page.on('dialog', dialog => dialog.accept());
  await page.locator('text=Eliminar').first().click();
  
  await expect(page.locator('text=Libro Actualizado').first()).not.toBeVisible();
});