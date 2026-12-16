export default async function run(page) {
  const responsiveChecks = [];
  for (const width of [320, 360, 390, 768]) {
    await page.setViewportSize({ width, height: 844 });
    await page.locator('.facil-cta').scrollIntoViewIfNeeded();
    responsiveChecks.push(await page.evaluate(() => {
      const cta = document.querySelector('.facil-cta').getBoundingClientRect();
      const button = document.querySelector('.facil-cta .btn-wa').getBoundingClientRect();
      const chat = document.querySelector('.emogo-chat__card').getBoundingClientRect();
      return { viewport: innerWidth, pageWidth: document.documentElement.scrollWidth, ctaRight: cta.right, buttonRight: button.right, chatRight: chat.right };
    }));
  }
  await page.setViewportSize({ width: 320, height: 844 });
  await page.evaluate(() => {
    const cta = document.querySelector('.facil-cta').getBoundingClientRect();
    scrollTo(0, cta.top + scrollY - 120);
  });
  await page.waitForTimeout(3500);
  const dimensions = await page.evaluate(() => {
    const selectors = ['.facil-cta', '.facil-cta-izquierda', '.facil-cta-text', '.btn-wa', '.facil-garantia', '.facil-cta-derecha', '.emogo-chat', '.emogo-chat__card', '.emogo-chat__thread'];
    return Object.fromEntries(selectors.map(selector => {
      const element = document.querySelector(selector);
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return [selector, { x: rect.x, width: rect.width, right: rect.right, scrollWidth: element.scrollWidth, display: style.display, minWidth: style.minWidth }];
    }));
  });
  const chatState = await page.evaluate(() => {
    const messages = [...document.querySelectorAll('.emogo-chat__msg')];
    return messages.map(message => ({ text: message.innerText, opacity: getComputedStyle(message).opacity, display: getComputedStyle(message).display }));
  });
  await page.screenshot({ path: 'qa-mobile-after.png', fullPage: false });
  const overflowElements = await page.evaluate(() => [...document.querySelectorAll('body *')].map(element => ({ tag: element.tagName, className: typeof element.className === 'string' ? element.className : '', right: Math.round(element.getBoundingClientRect().right), width: Math.round(element.getBoundingClientRect().width) })).filter(element => element.right > innerWidth + 1).slice(0, 10));
  const ctaPageWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  return { responsiveChecks, ctaPageWidth, dimensions, chatState, overflowElements };
}
