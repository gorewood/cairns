module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/cairns-share.jpg");
  return {
    dir: {
      input: "src",
      output: "_site",
    },
  };
};
