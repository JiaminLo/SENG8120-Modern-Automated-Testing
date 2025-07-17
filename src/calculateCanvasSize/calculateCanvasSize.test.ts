import calculateCanvasSize from "./calculateCanvasSize";

describe("calculateCanvasSize", () => {
  test("returns correct canvas size", () => {
    const result=calculateCanvasSize("10","100");
    expect(result).toEqual(1000);
  })
})