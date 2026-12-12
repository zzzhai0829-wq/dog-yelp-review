import { mkdirSync, writeFileSync } from "node:fs";

// The dog's Yelp review of its owner, in one line. The hypocrisy a dog
// would notice first: privacy for management, a nature-show narration
// for the dog. The toast corners are why the lease renews anyway.
const stars = "★★★★☆";
const complaint =
  "Management demands bathroom privacy, then stands in the yard narrating my business like a nature show.";
const verdict = "Hypocrite—but he saves me the toast corners, so I renew nightly.";
const review = `${stars} ${complaint} ${verdict}`;

// Gate: 1-199 characters, counted as code points so the star rating
// counts fairly rather than by UTF-16 units.
const characters = [...review].length;
if (characters < 1 || characters > 199) {
  throw new Error(`review is ${characters} characters, outside 1-199`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
console.log(review);
