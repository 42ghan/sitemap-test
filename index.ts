import Sitemapper from "sitemapper";

const sitemapper = new Sitemapper({
  url: "https://42ghan.github.io/sitemap-test/sitemap.xml",
  fields: {
    loc: true,
    lastmod: true,
    changefreq: true,
  },
});

const result = await sitemapper.fetch();

console.log(JSON.stringify(result, null, 2));
