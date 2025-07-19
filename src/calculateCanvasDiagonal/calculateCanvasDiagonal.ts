export default function calculateCanvasDiagonal(
  length: string,
  width: string
) :number{
  // calculate the diagonal of a rectangle
  const len=parseInt(length);
  const wid=parseInt(width);
  return Math.sqrt(len**2 + wid**2);
}
