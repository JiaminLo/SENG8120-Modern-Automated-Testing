export default function calculateCanvasPerimeter(
  length: string,
  width: string
):number {
  return 2 * (parseInt(length) + parseInt(width));
}
