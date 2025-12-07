import Vec2 from "./vec2.js";

/**
 * @param {CanvasRenderingContext2D} context
 */
Vec2.prototype.draw = function(context) {
    context.beginPath();
    context.moveTo(0, 0);
    context.lineTo(this.x, this.y);
    context.stroke();
}

Vec2.prototype.drawFrom = function(context, point) {
    context.beginPath();
    context.moveTo(point.x, point.y);
    context.lineTo(point.x + this.x, point.y + this.y);
    context.stroke();
}