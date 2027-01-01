import { describe, before, after, test } from 'node:test';
import assert from 'node:assert';
import puppeteer from 'puppeteer';
import { createServer } from 'http';
import handler from 'serve-handler';
import getPort from 'get-port';

const isEqual = assert.deepStrictEqual;

describe('code example tabs', () => {
  let server;
  let port;
  let browser;

  before(async () => {
    port = await getPort();
    browser = await puppeteer.launch({
      args: ['--no-sandbox'],
    });
    server = createServer((req, res) => {
      handler(req, res, { public: '_site' });
    }).listen(port);
  });

  after(async () => {
    await Promise.all([browser.close(), server.close()]);
  });

  test('on /oidc/authorization/ exposes which example is shown', async () => {
    const page = await browser.newPage();
    await page.goto(`http://localhost:${port}/oidc/authorization/`);
    const successBtn = await page.waitForSelector('#oidc_auth_tab1_button');
    const errorBtn = await page.waitForSelector('#oidc_auth_tab2_button');
    const pressed = (el) => el.evaluate((node) => node.getAttribute('aria-pressed'));
    const visible = (selector) => page.$eval(selector, (node) => node.checkVisibility());

    isEqual(await pressed(successBtn), 'true', 'Success should be pressed by default');
    isEqual(await pressed(errorBtn), 'false', 'Error should not be pressed by default');

    await errorBtn.click();

    isEqual(await pressed(successBtn), 'false', 'Success should not be pressed after click');
    isEqual(await pressed(errorBtn), 'true', 'Error should be pressed after click');
    isEqual(await visible('#oidc_auth_tab1'), false, 'Success example should be hidden');
    isEqual(await visible('#oidc_auth_tab2'), true, 'Error example should be shown');

    await successBtn.click();

    isEqual(await pressed(successBtn), 'true');
    isEqual(await pressed(errorBtn), 'false');
    isEqual(await visible('#oidc_auth_tab1'), true);
  });
});
