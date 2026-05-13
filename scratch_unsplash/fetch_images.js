const puppeteer = require('puppeteer');
const urls = [
  'https://unsplash.com/photos/black-computer-keyboard-on-brown-wooden-table-iruhXbvEdAA',
  'https://unsplash.com/photos/person-holding-black-cordless-computer-keyboard-iFRQlM225Wc',
  'https://unsplash.com/photos/black-and-gray-computer-keyboard-z-N_5O7P9Ic',
  'https://unsplash.com/photos/a-pair-of-glasses-sitting-on-top-of-a-pink-cloth-TH4oBywtNZM',
  'https://unsplash.com/photos/black-and-silver-laptop-computer-on-brown-wooden-table-iTUZ7VcJI8M',
  'https://unsplash.com/photos/a-model-airplane-on-a-desk-PikMja4yL14',
  'https://unsplash.com/photos/a-laptop-computer-sitting-on-top-of-a-desk-IMRdx5V_FfM',
  'https://unsplash.com/photos/macbook-pro-on-black-table-4KEgjqsGR68',
  'https://unsplash.com/photos/a-laptop-on-a-stand-Cpmh9L2cY5k',
  'https://unsplash.com/photos/shallow-focus-photo-of-gray-laptop-computer-sYX0NAzV9BY',
  'https://unsplash.com/photos/a-woman-sitting-at-a-table-with-a-laptop-and-a-cup-of-coffee-vE5Pxaaw6g0',
  'https://unsplash.com/photos/silver-macbook-on-laptop-table-on-sofa-ozhoqIaZK6o',
  'https://unsplash.com/photos/a-white-coffee-cup-sitting-on-top-of-a-table-MZ9Z06kGQDw',
  'https://unsplash.com/photos/a-couple-of-cups-sitting-on-top-of-a-table-vmAe9myIVMU',
  'https://unsplash.com/photos/two-white-ceramic-cups-on-a-stone-ledge-mdPHLmP1DR8',
  'https://unsplash.com/photos/black-ceramic-mugs-on-white-table-pj7606DHYDo',
  'https://unsplash.com/photos/two-black-coffee-mugs-sitting-next-to-each-other-GvDrT6MbVB8',
  'https://unsplash.com/photos/black-and-white-ceramic-mug-5U6TTv4bQms',
  'https://unsplash.com/photos/a-couple-of-blue-mugs-sitting-on-top-of-a-table-ZtYNSUxFPEE',
  'https://unsplash.com/photos/three-coffee-mugs-sitting-on-top-of-a-table-rHuQoDpuxb0'
];

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  const results = {};
  for (const url of urls) {
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
      const imgUrl = await page.evaluate(() => {
        const ogImage = document.querySelector('meta[property="og:image"]');
        if (ogImage) return ogImage.content;
        return null;
      });
      console.log(`URL: ${url}\nIMG: ${imgUrl}\n`);
    } catch (e) {
      console.log(`URL: ${url}\nERR: ${e.message}\n`);
    }
  }
  await browser.close();
})();
