/**
 * math.js - Bézier Curve Mathematics
 * Implements cubic Bézier curve calculations and tangent computations from scratch
 */

/**
 * Vector2D class - Basic 2D vector operations
 */
class Vector2D {
    constructor(x = 0, y = 0) {
        this.x = x;
        this.y = y;
    }

    /**
     * Add another vector to this one
     */
    add(v) {
        return new Vector2D(this.x + v.x, this.y + v.y);
    }

    /**
     * Subtract another vector from this one
     */
    subtract(v) {
        return new Vector2D(this.x - v.x, this.y - v.y);
    }

    /**
     * Multiply by a scalar
     */
    multiply(scalar) {
        return new Vector2D(this.x * scalar, this.y * scalar);
    }

    /**
     * Calculate dot product
     */
    dot(v) {
        return this.x * v.x + this.y * v.y;
    }

    /**
     * Calculate magnitude (length)
     */
    magnitude() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
    }

    /**
     * Normalize to unit vector
     */
    normalize() {
        const mag = this.magnitude();
        if (mag === 0) return new Vector2D(0, 0);
        return new Vector2D(this.x / mag, this.y / mag);
    }

    /**
     * Distance to another vector
     */
    distance(v) {
        return this.subtract(v).magnitude();
    }

    /**
     * Clone this vector
     */
    clone() {
        return new Vector2D(this.x, this.y);
    }

    /**
     * Linear interpolation with another vector
     */
    lerp(v, t) {
        return new Vector2D(
            this.x + (v.x - this.x) * t,
            this.y + (v.y - this.y) * t
        );
    }

    /**
     * Convert to object
     */
    toObject() {
        return { x: this.x, y: this.y };
    }

    /**
     * Create vector from object
     */
    static fromObject(obj) {
        return new Vector2D(obj.x, obj.y);
    }
}

/**
 * Cubic Bézier Curve class
 * B(t) = (1-t)³P₀ + 3(1-t)²t·P₁ + 3(1-t)t²·P₂ + t³P₃
 */
class CubicBezierCurve {
    constructor(p0, p1, p2, p3) {
        this.p0 = p0.clone();
        this.p1 = p1.clone();
        this.p2 = p2.clone();
        this.p3 = p3.clone();
    }

    /**
     * Evaluate Bézier curve at parameter t (0 to 1)
     * B(t) = (1-t)³P₀ + 3(1-t)²t·P₁ + 3(1-t)t²·P₂ + t³P₃
     */
    evaluate(t) {
        const mt = 1 - t;
        const mt2 = mt * mt;
        const mt3 = mt2 * mt;
        const t2 = t * t;
        const t3 = t2 * t;

        // Bernstein basis functions
        const b0 = mt3;
        const b1 = 3 * mt2 * t;
        const b2 = 3 * mt * t2;
        const b3 = t3;

        const x = b0 * this.p0.x + b1 * this.p1.x + b2 * this.p2.x + b3 * this.p3.x;
        const y = b0 * this.p0.y + b1 * this.p1.y + b2 * this.p2.y + b3 * this.p3.y;

        return new Vector2D(x, y);
    }

    /**
     * Calculate tangent (derivative) at parameter t
     * B'(t) = 3(1-t)²(P₁-P₀) + 6(1-t)t(P₂-P₁) + 3t²(P₃-P₂)
     */
    tangent(t) {
        const mt = 1 - t;
        const mt2 = mt * mt;
        const t2 = t * t;

        const p1_p0 = this.p1.subtract(this.p0);
        const p2_p1 = this.p2.subtract(this.p1);
        const p3_p2 = this.p3.subtract(this.p2);

        const tangent = p1_p0.multiply(3 * mt2)
            .add(p2_p1.multiply(6 * mt * t))
            .add(p3_p2.multiply(3 * t2));

        return tangent;
    }

    /**
     * Get normalized tangent direction at parameter t
     */
    tangentDirection(t) {
        return this.tangent(t).normalize();
    }

    /**
     * Sample the curve at intervals and return array of points
     * @param {number} step - t increment (smaller = more points, higher precision)
     * @returns {Array<Vector2D>} Array of points along the curve
     */
    sample(step = 0.01) {
        const points = [];
        for (let t = 0; t <= 1; t += step) {
            points.push(this.evaluate(t));
        }
        points.push(this.evaluate(1)); // Ensure end point is included
        return points;
    }

    /**
     * Get control points
     */
    getControlPoints() {
        return [this.p0, this.p1, this.p2, this.p3];
    }

    /**
     * Update control points
     */
    setControlPoints(p0, p1, p2, p3) {
        this.p0 = p0.clone();
        this.p1 = p1.clone();
        this.p2 = p2.clone();
        this.p3 = p3.clone();
    }

    /**
     * Get specific control point
     */
    getControlPoint(index) {
        switch(index) {
            case 0: return this.p0.clone();
            case 1: return this.p1.clone();
            case 2: return this.p2.clone();
            case 3: return this.p3.clone();
            default: return null;
        }
    }

    /**
     * Set specific control point
     */
    setControlPoint(index, point) {
        switch(index) {
            case 0: this.p0 = point.clone(); break;
            case 1: this.p1 = point.clone(); break;
            case 2: this.p2 = point.clone(); break;
            case 3: this.p3 = point.clone(); break;
        }
    }

    /**
     * Get approximate arc length of the curve
     */
    arcLength(samples = 100) {
        const points = this.sample(1 / samples);
        let length = 0;
        for (let i = 1; i < points.length; i++) {
            length += points[i].distance(points[i - 1]);
        }
        return length;
    }

    /**
     * Clone this curve
     */
    clone() {
        return new CubicBezierCurve(this.p0, this.p1, this.p2, this.p3);
    }
}

/**
 * Utility function to create a default Bézier curve centered on canvas
 */
function createDefaultBezierCurve(width, height) {
    const p0 = new Vector2D(width * 0.1, height * 0.5);
    const p1 = new Vector2D(width * 0.35, height * 0.2);
    const p2 = new Vector2D(width * 0.65, height * 0.8);
    const p3 = new Vector2D(width * 0.9, height * 0.5);
    
    return new CubicBezierCurve(p0, p1, p2, p3);
}
