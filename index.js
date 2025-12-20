// Word Frequency
// Given a paragraph, return an array of the three most frequently occurring words.

// Words in the paragraph will be separated by spaces.
// Ignore case in the given paragraph. For example, treat // Hello and hello as the same word.
// Ignore punctuation in the given paragraph. Punctuation consists of commas (,), periods (.), and exclamation points (!).
// The returned array should have all lowercase words.
// The returned array should be in descending order with the most frequently occurring word first.

function getWords(paragraph) {
  console.log(paragraph.toLowerCase());
  const regex = /[\,\.\!]/g;
  const clean = paragraph.replaceAll(regex, '').toLowerCase();
  const arr = clean.split(' ');

  //    console.log(arr)

  const mapper = new Map();
  arr.forEach((word) => {
    // if (mapper.has(word)) {
    mapper.set(word, (mapper.get(word) || 0) + 1);
    //} else {
    // mapper.set(word, 1)
    // }
  });
  // console.log(mapper)

  const resultArr = [];
  for (const [key, value] of mapper) {
    resultArr.push([key, value]);
  }

  // get top 3
  // sort highest by value
  // let max = 0;
  // for (const [key, value] of resultArr) {
  resultArr.sort((a, b) => b[1] - a[1]);
  // }
  console.log(resultArr);

  const topThree = resultArr.slice(0, 3).map((pair) => pair[0]);

  return topThree;

  // return paragraph;
}
