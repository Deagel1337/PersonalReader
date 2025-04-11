export default class CanvasShapeDrawer {
  private constructor() {}

  static drawLog(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    width: number,
    height: number,
    angle: number): void {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    // Hauptkörper (Rechteck)
    ctx.fillStyle = '#8B4513';
    ctx.fillRect(-width / 2, -height / 2, width, height);

    // Enden (Kreise)
    ctx.beginPath();
    ctx.arc(-width / 2, 0, height / 2, 0, Math.PI * 2); // Linkes Ende
    ctx.arc(width / 2, 0, height / 2, 0, Math.PI * 2);  // Rechtes Ende
    ctx.fill();

    ctx.restore();
  }

  static drawEllipse(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    radiusX: number,
    radiusY: number,
    rotation: number,
    startAngle: number,
    endAngle: number,
    color: string): void {

    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.rotate(rotation);
    ctx.scale(radiusX / radiusY, 1); // Ellipse zeichnen
    ctx.beginPath();
    ctx.arc(0, 0, radiusY, startAngle, endAngle);
    ctx.restore();
  }

  static drawCircle(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    radius: number,
    color: string): void {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  static scaleCanvas(
    canvas: HTMLCanvasElement,
    dpr: number,
    ctx: CanvasRenderingContext2D): void {
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);
  }

  static setBackgroundColor(
    ctx: CanvasRenderingContext2D,
    color: string,
    dpr: number): void {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, ctx.canvas.width / dpr, ctx.canvas.height / dpr);
  }

  static drawFlame(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    width: number,
    height: number,
    color: string,
    shouldGlow: boolean = false,
    glowColor: string = 'red') {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 0);

    // Outer Flame
    ctx.bezierCurveTo(width / 2, -height / 2, width / 2, height / 2, 0, height);
    ctx.bezierCurveTo(-width / 2, height / 2, -width / 2, -height / 2, 0, 0);

    if(shouldGlow) {
      ctx.shadowColor = glowColor;
      ctx.shadowBlur = 10;
    }

    ctx.fill();
    ctx.restore();
  }
}
