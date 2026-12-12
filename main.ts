import { mkdirSync, writeFileSync } from "node:fs";

// One line, from the dog: a Yelp-style review of living with its owner.
// The joke is the hypocrisy a dog would actually notice — privacy for
// management, supervision for the dog — softened by the toast corners,
// which is why the lease keeps getting renewed.
const review =
  "★★★★☆ Management demands bathroom privacy, then stands in the yard narrating my business like a nature show. Hypocrite—but he saves me the toast corners, so I renew nightly.";

// Count code points, not UTF-16 units, so the star rating counts fairly.
const characters = [...review].length;
if (characters > 199) {
  throw new Error(`review is ${characters} characters, over the 199 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
console.log(review);
