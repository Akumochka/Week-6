
const { intersectTwo, intersectMany } = require("./intersection");


describe("intersectTwo", () => {

  test("returns common elements", () => {
    expect(intersectTwo([1,2,3], [2,3,4]))
      .toEqual([2,3]);
  });

  test("removes duplicates", () => {
    expect(intersectTwo([1,2,2,3], [2,2,4]))
      .toEqual([2]);
  });

  test("returns empty when no overlap", () => {
    expect(intersectTwo([1,2], [3,4]))
      .toEqual([]);
  });

  test("works with empty arrays", () => {
    expect(intersectTwo([], [1,2]))
      .toEqual([]);
  });

});


describe("intersectMany", () => {

  test("returns intersection of multiple arrays", () => {
    expect(
      intersectMany([[1,2,3], [2,3,4], [2,5]])
    ).toEqual([2]);
  });

  test("returns empty when any array has no overlap", () => {
    expect(
      intersectMany([[1,2], [3,4], [2,3]])
    ).toEqual([]);
  });

  test("handles single array", () => {
    expect(
      intersectMany([[1,2,2,3]])
    ).toEqual([1,2,3]);
  });

  test("handles empty input", () => {
    expect(
      intersectMany([])
    ).toEqual([]);
  });

});
