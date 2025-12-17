/**
 * rendering.js - Canvas Rendering System
 * Handles all visual output for the Bézier curve and physics visualization
 */

/**
 * Color palette for the visualization
 */
const Colors = {
    background: '#f9f9f9',
    curve: '#667eea',
    curveGradient: ['#667eea', '#764ba2'],
    controlPoint: '#ff6b6b',
    controlPointActive: '#ff0000',
    tangent: '#4ecdc4',
    grid: 'rgba(102, 126, 234, 0.1)',
    text: '#333333',
    textSecondary: '#666666'
};

/**
 * Renderer class - Handles all canvas drawing operations
 */
class Renderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;
        this.pixelRatio = window.devicePixelRatio || 1;
        this.setupCanvas();
    }

    /**
     * Setup canvas with high DPI support
     */
    setupCanvas() {
        const rect = this.canvas.getBoundingClientRect();
        this.width = rect.width;
        this.height = rect.height;

        this.canvas.width = this.width * this.pixelRatio;
        this.canvas.height = this.height * this.pixelRatio;

        this.ctx.scale(this.pixelRatio, this.pixelRatio);
    }

    /**
     * Clear the canvas
     */
    clear() {
        this.ctx.fillStyle = Colors.background;
        this.ctx.fillRect(0, 0, this.width, this.height);
    }

    /**
     * Draw grid background
     */
    drawGrid(spacing = 50) {
        this.ctx.strokeStyle = Colors.grid;
        this.ctx.lineWidth = 1;

        // Vertical lines
        for (let x = 0; x < this.width; x += spacing) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.height);
            this.ctx.stroke();
        }

        // Horizontal lines
        for (let y = 0; y < this.height; y += spacing) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.width, y);
            this.ctx.stroke();
        }
    }

    /**
     * Draw the Bézier curve
     */
    drawBezierCurve(curve, thickness = 3, resolution = 0.01) {
        const points = curve.sample(resolution);

        // Create gradient for the curve
        const gradient = this.ctx.createLinearGradient(
            curve.p0.x, curve.p0.y,
            curve.p3.x, curve.p3.y
        );
        gradient.addColorStop(0, Colors.curveGradient[0]);
        gradient.addColorStop(1, Colors.curveGradient[1]);

        this.ctx.strokeStyle = gradient;
        this.ctx.lineWidth = thickness;
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';

        this.ctx.beginPath();
        this.ctx.moveTo(points[0].x, points[0].y);

        for (let i = 1; i < points.length; i++) {
            this.ctx.lineTo(points[i].x, points[i].y);
        }

        this.ctx.stroke();
    }

    /**
     * Draw control points
     */
    drawControlPoints(controlPoints, activeIndex = -1) {
        const radius = 8;

        for (let i = 0; i < controlPoints.length; i++) {
            const point = controlPoints[i];
            const isActive = i === activeIndex;
            const isEndPoint = i === 0 || i === 3;

            // Draw point
            this.ctx.fillStyle = isActive ? Colors.controlPointActive :
                                isEndPoint ? '#4a7ba7' : Colors.controlPoint;
            this.ctx.beginPath();
            this.ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
            this.ctx.fill();

            // Draw border
            this.ctx.strokeStyle = isActive ? '#ff0000' : '#ffffff';
            this.ctx.lineWidth = 2;
            this.ctx.stroke();

            // Draw label
            this.ctx.fillStyle = Colors.text;
            this.ctx.font = 'bold 11px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            const labels = ['P₀', 'P₁', 'P₂', 'P₃'];
            this.ctx.fillText(labels[i], point.x, point.y);
        }
    }

    /**
     * Draw tangent lines at intervals along the curve
     */
    drawTangents(curve, intervals = 10, tangentLength = 30) {
        this.ctx.strokeStyle = Colors.tangent;
        this.ctx.lineWidth = 2;
        this.ctx.lineCap = 'round';

        for (let i = 0; i <= intervals; i++) {
            const t = i / intervals;
            const point = curve.evaluate(t);
            const tangent = curve.tangentDirection(t).multiply(tangentLength);

            const start = point;
            const end = point.add(tangent);

            this.ctx.beginPath();
            this.ctx.moveTo(start.x, start.y);
            this.ctx.lineTo(end.x, end.y);
            this.ctx.stroke();

            // Draw small circle at tangent base
            this.ctx.fillStyle = Colors.tangent;
            this.ctx.beginPath();
            this.ctx.arc(point.x, point.y, 3, 0, Math.PI * 2);
            this.ctx.fill();
        }
    }

    /**
     * Draw connection lines from control points to curve
     */
    drawControlLines(controlPoints) {
        this.ctx.strokeStyle = 'rgba(102, 126, 234, 0.3)';
        this.ctx.lineWidth = 1;
        this.ctx.setLineDash([5, 5]);

        // P0 to P1
        this.ctx.beginPath();
        this.ctx.moveTo(controlPoints[0].x, controlPoints[0].y);
        this.ctx.lineTo(controlPoints[1].x, controlPoints[1].y);
        this.ctx.stroke();

        // P2 to P3
        this.ctx.beginPath();
        this.ctx.moveTo(controlPoints[2].x, controlPoints[2].y);
        this.ctx.lineTo(controlPoints[3].x, controlPoints[3].y);
        this.ctx.stroke();

        this.ctx.setLineDash([]);
    }

    /**
     * Draw text information on canvas
     */
    drawText(x, y, text, fontSize = 14, color = Colors.text) {
        this.ctx.fillStyle = color;
        this.ctx.font = `${fontSize}px Arial`;
        this.ctx.textAlign = 'left';
        this.ctx.textBaseline = 'top';
        this.ctx.fillText(text, x, y);
    }

    /**
     * Draw arc length information
     */
    drawArcLengthInfo(curve, x, y) {
        const arcLength = curve.arcLength(50);
        this.drawText(x, y, `Arc Length: ${arcLength.toFixed(2)}px`, 12, Colors.textSecondary);
    }

    /**
     * Draw FPS counter
     */
    drawFPS(fps, x = 10, y = 10) {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        this.ctx.fillRect(x, y, 100, 30);

        this.ctx.fillStyle = '#00ff00';
        this.ctx.font = 'bold 14px monospace';
        this.ctx.textAlign = 'left';
        this.ctx.textBaseline = 'top';
        this.ctx.fillText(`FPS: ${fps.toFixed(1)}`, x + 5, y + 5);
    }

    /**
     * Draw complete scene
     */
    drawScene(curve, showTangents = true, showControlPoints = true, showGrid = true, fps = 0) {
        this.clear();

        if (showGrid) {
            this.drawGrid(50);
        }

        // Draw control lines
        const controlPoints = curve.getControlPoints();
        this.drawControlLines(controlPoints);

        // Draw the Bézier curve
        this.drawBezierCurve(curve, 3, 0.01);

        // Draw tangents if enabled
        if (showTangents) {
            this.drawTangents(curve, 12, 25);
        }

        // Draw control points if enabled
        if (showControlPoints) {
            this.drawControlPoints(controlPoints);
        }

        // Draw FPS
        this.drawFPS(fps);

        // Draw arc length info
        this.drawArcLengthInfo(curve, this.width - 200, 10);
    }

    /**
     * Get canvas dimensions
     */
    getDimensions() {
        return {
            width: this.width,
            height: this.height
        };
    }

    /**
     * Resize canvas to fit window
     */
    resize() {
        this.setupCanvas();
        return this.getDimensions();
    }

    /**
     * Convert screen coordinates to canvas coordinates
     */
    screenToCanvas(x, y) {
        const rect = this.canvas.getBoundingClientRect();
        return {
            x: x - rect.left,
            y: y - rect.top
        };
    }

    /**
     * Draw animated loading indicator
     */
    drawLoadingIndicator(x, y, size = 20, color = Colors.curve) {
        const angle = (Date.now() / 10) % 360;
        this.ctx.save();
        this.ctx.translate(x, y);
        this.ctx.rotate((angle * Math.PI) / 180);

        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, size, 0, (Math.PI * 3) / 2);
        this.ctx.stroke();

        this.ctx.restore();
    }

    /**
     * Create glow effect around control point
     */
    drawGlowEffect(x, y, radius = 15, glowIntensity = 0.5) {
        const gradient = this.ctx.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, `rgba(255, 107, 107, ${glowIntensity})`);
        gradient.addColorStop(1, 'rgba(255, 107, 107, 0)');

        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    }
}

/**
 * Animation helper for smooth frame-based animations
 */
class AnimationFrame {
    constructor() {
        this.frameCount = 0;
        this.fps = 0;
        this.lastTime = Date.now();
        this.frameTimings = [];
    }

    /**
     * Update frame statistics
     */
    update() {
        this.frameCount++;
        const now = Date.now();
        const delta = now - this.lastTime;

        this.frameTimings.push(delta);
        if (this.frameTimings.length > 60) {
            this.frameTimings.shift();
        }

        if (delta >= 1000) {
            this.fps = this.frameCount * (1000 / delta);
            this.frameCount = 0;
            this.lastTime = now;
        }

        return this.fps;
    }

    /**
     * Get average frame time in milliseconds
     */
    getAverageFrameTime() {
        if (this.frameTimings.length === 0) return 0;
        const sum = this.frameTimings.reduce((a, b) => a + b, 0);
        return sum / this.frameTimings.length;
    }

    /**
     * Get FPS
     */
    getFPS() {
        return this.fps;
    }
}
