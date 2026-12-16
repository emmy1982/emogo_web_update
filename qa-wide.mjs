export default async function run(page) {
  await page.setViewportSize({ width: 1920, height: 900 });
  await page.evaluate(() => document.querySelector('#work').scrollIntoView());
  await page.waitForTimeout(300);
  const grid = await page.evaluate(() => {
    const el = document.querySelector('.projects-grid').getBoundingClientRect();
    return { viewport: innerWidth, gridLeft: Math.round(el.left), gridRight: Math.round(el.right) };
  });
  await page.screenshot({ path: 'qa-wide.png' });
  return grid;
}
