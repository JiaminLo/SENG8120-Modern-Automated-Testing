export default function calculateCanvasPerimeter(
  length: string,
  width: string
):number {
  // Calculate the perimeter of a rectangle
  return 2 * (parseInt(length) + parseInt(width));
}
