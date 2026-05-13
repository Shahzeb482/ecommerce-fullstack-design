const puppeteer = require('puppeteer');

const urls = [
  "https://unsplash.com/photos/black-and-white-nike-athletic-shoes-s-gYAbQToXk",
  "https://unsplash.com/photos/a-person-jumping-in-the-air-on-a-beach-Ibmu7WKNUx4",
  "https://unsplash.com/photos/a-pair-of-white-shoes-with-orange-soles-LIR5VDYMaaA",
  "https://unsplash.com/photos/pair-of-white-sneakers-XVBZc0zig4Y",
  "https://unsplash.com/photos/unrecognizable-runner-in-blue-sweatshirt-holding-pair-of-sports-shoes-outside-in-colorful-sunny-autumn-nature-VrEnsEPQH7Q",
  "https://unsplash.com/photos/legs-of-young-runner-standing-on-an-asphalt-path-unrecognizable-trail-runner-training-for-cross-country-running-rear-view-ajA9eIE1__0",
  "https://unsplash.com/photos/a-single-shoe-rests-in-tall-grassy-weeds-XCkitKQcqfg",
  "https://unsplash.com/photos/red-ultimate-ears-wonderboom-on-gray-concrete-floor-RJyLywJ1zDk",
  "https://unsplash.com/photos/a-red-and-white-lighter-sKzkFejmSPU",
  "https://unsplash.com/photos/a-red-lighter-on-a-white-surface-UYM4W3ztWec",
  "https://unsplash.com/photos/a-black-lamp-on-a-table-in-a-room-NtFE0piBGF4",
  "https://unsplash.com/photos/a-floor-lamp-sitting-on-top-of-a-white-table-oxjBspxBabU",
  "https://unsplash.com/photos/white-table-lamp-mNXTZu7AeGA",
  "https://unsplash.com/photos/brass-and-white-table-lamp-dN0f5oGLPr0",
  "https://unsplash.com/photos/a-table-with-a-lamp-and-a-potted-plant-on-it-NUboccNKjFY",
  "https://unsplash.com/photos/a-man-leaning-on-a-rail-in-front-of-a-building-_yZgkTDAf8Y",
  "https://unsplash.com/photos/a-black-and-grey-hoodie-hanging-on-a-wooden-hanger-SUA238ozrU4",
  "https://unsplash.com/photos/a-woman-standing-in-front-of-a-building-talking-on-a-cell-phone-Mmobob4mlms",
  "https://unsplash.com/photos/woman-leaning-on-wall-2RaHQmXsHbs",
  "https://unsplash.com/photos/woman-in-hoodie-while-both-hands-holding-the-hood-x00wIOG5FJc",
  "https://unsplash.com/photos/a-person-sitting-on-a-rock-AROSeMy1MCA",
  "https://unsplash.com/photos/young-woman-in-white-hoodie-leans-against-colorful-wall-yAh64WmCH-Q",
  "https://unsplash.com/photos/portrait-view-of-young-satisfied-smiling-motivated-and-focused-sporty-active-girl-warming-in-winter-sportswear-the-snowy-nature-in-the-morning-A4HO6-Mmgoc",
  "https://unsplash.com/photos/a-woman-is-eating-and-carrying-a-paper-bag-vX0gktO0bL8",
  "https://unsplash.com/photos/a-black-bottle-with-the-word-blac-on-it-iS5bRTxoToU",
  "https://unsplash.com/photos/a-black-bottle-with-a-lid-on-a-white-background-BYq5nr9r63Y",
  "https://unsplash.com/photos/a-black-bottle-with-a-black-cap-is-flying-through-the-air-q83qmvBA-9o",
  "https://unsplash.com/photos/white-and-silver-tube-type-vape-sKjKxIEMJ1Q",
  "https://unsplash.com/photos/turned-on-gray-laptop-computer-near-white-bottle-3jHsyCZeQSk",
  "https://unsplash.com/photos/a-white-water-bottle-floats-in-the-air-5PprQVfQIhg",
  "https://unsplash.com/photos/black-plastic-bottle-on-pink-table-kFc1_G1GvKA",
  "https://unsplash.com/photos/green-and-gray-vacuum-flask-wlkwBZTzC-g",
  "https://unsplash.com/photos/here-is-a-short-caption-a-green-mineral-water-bottle-and-ice-cubes-LuhKmsidNmE"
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
        const img = document.querySelector('img[src*="images.unsplash.com"]');
        return img ? img.src : null;
      });
      console.log(`URL: ${url}\nIMG: ${imgUrl}\n`);
      results[url] = imgUrl;
    } catch (e) {
      console.log(`URL: ${url}\nERR: ${e.message}\n`);
    }
  }
  await browser.close();
  const fs = require('fs');
  fs.writeFileSync('results.json', JSON.stringify(results, null, 2));
})();
