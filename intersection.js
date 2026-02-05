
const intersectTwo = (a, b) =>
  [...new Set(a)]
    .filter(value => b.includes(value));

const intersectMany = (arrays) =>
  arrays.reduce(
    (acc, curr) => acc.filter(v => curr.includes(v)),
    [...new Set(arrays[0] || [])]
  );

module.exports = { intersectTwo, intersectMany };
