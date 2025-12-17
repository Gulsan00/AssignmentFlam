/**
 * physics.js - Spring-Damping Physics System
 * Implements natural motion simulation for control points
 */

/**
 * Spring-damping system for smooth, natural motion
 * acceleration = -k * (position - target) - damping * velocity
 */
class SpringDamper {
    constructor(position, target, stiffness = 0.15, damping = 0.25) {
        this.position = position.clone();
        this.target = target.clone();
        this.velocity = new Vector2D(0, 0);
        this.stiffness = stiffness;      // Spring constant (controls strength)
        this.damping = damping;          // Damping factor (controls oscillation)
    }

    /**
     * Update physics for one timestep
     * @param {number} dt - Delta time in seconds
     */
    update(dt) {
        // Calculate spring force: F = -k * (x - target)
        const displacement = this.position.subtract(this.target);
        const springForce = displacement.multiply(-this.stiffness);

        // Calculate damping force: F = -c * v
        const dampingForce = this.velocity.multiply(-this.damping);

        // Total acceleration: a = (F_spring + F_damping) / mass (mass = 1)
        const acceleration = springForce.add(dampingForce);

        // Update velocity: v += a * dt
        this.velocity = this.velocity.add(acceleration.multiply(dt));

        // Update position: x += v * dt
        this.position = this.position.add(this.velocity.multiply(dt));

        // Clamp velocity to prevent numerical instability
        const velMag = this.velocity.magnitude();
        if (velMag > 500) {
            this.velocity = this.velocity.normalize().multiply(500);
        }
    }

    /**
     * Set target position for the spring
     */
    setTarget(newTarget) {
        this.target = newTarget.clone();
    }

    /**
     * Get current position
     */
    getPosition() {
        return this.position.clone();
    }

    /**
     * Reset to initial state
     */
    reset(position, target) {
        this.position = position.clone();
        this.target = target.clone();
        this.velocity = new Vector2D(0, 0);
    }

    /**
     * Check if spring has settled (low velocity)
     */
    isSettled(threshold = 0.5) {
        return this.velocity.magnitude() < threshold;
    }

    /**
     * Set physics parameters
     */
    setParameters(stiffness, damping) {
        this.stiffness = stiffness;
        this.damping = damping;
    }

    /**
     * Clone this spring-damper
     */
    clone() {
        const sd = new SpringDamper(this.position, this.target, this.stiffness, this.damping);
        sd.velocity = this.velocity.clone();
        return sd;
    }
}

/**
 * Physics controller for managing multiple spring-dampers
 */
class PhysicsController {
    constructor() {
        this.springs = [];
        this.enabled = true;
        this.timeScale = 1.0;  // Slow motion / fast motion multiplier
    }

    /**
     * Create spring-damper for a control point
     */
    createSpring(position, target, stiffness = 0.15, damping = 0.25) {
        const spring = new SpringDamper(position, target, stiffness, damping);
        this.springs.push(spring);
        return spring;
    }

    /**
     * Update all springs
     */
    updateAllSprings(dt) {
        if (!this.enabled) return;

        const scaledDt = dt * this.timeScale;
        for (let spring of this.springs) {
            spring.update(scaledDt);
        }
    }

    /**
     * Update specific spring target
     */
    updateSpringTarget(index, target) {
        if (index >= 0 && index < this.springs.length) {
            this.springs[index].setTarget(target);
        }
    }

    /**
     * Get spring position
     */
    getSpringPosition(index) {
        if (index >= 0 && index < this.springs.length) {
            return this.springs[index].getPosition();
        }
        return null;
    }

    /**
     * Reset all springs
     */
    resetAllSprings() {
        this.springs = [];
    }

    /**
     * Toggle physics on/off
     */
    togglePhysics() {
        this.enabled = !this.enabled;
        return this.enabled;
    }

    /**
     * Check if all springs have settled
     */
    allSettled() {
        if (!this.enabled) return true;
        return this.springs.every(s => s.isSettled());
    }

    /**
     * Set time scale for slow-motion/fast-motion effects
     */
    setTimeScale(scale) {
        this.timeScale = Math.max(0.1, Math.min(5, scale)); // Clamp between 0.1 and 5
    }

    /**
     * Get number of springs
     */
    getSpringCount() {
        return this.springs.length;
    }

    /**
     * Get all spring velocities
     */
    getAllVelocities() {
        return this.springs.map(s => s.velocity.clone());
    }
}

/**
 * Interpolation utilities for smooth animations
 */
class Interpolation {
    /**
     * Linear interpolation
     */
    static linear(a, b, t) {
        return a + (b - a) * t;
    }

    /**
     * Smoothstep interpolation (cubic Hermite spline)
     */
    static smoothstep(a, b, t) {
        const smoothT = t * t * (3 - 2 * t); // Smooth interpolation
        return a + (b - a) * smoothT;
    }

    /**
     * Ease-in-out cubic
     */
    static easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    /**
     * Ease-out quadratic
     */
    static easeOutQuad(t) {
        return 1 - (1 - t) * (1 - t);
    }

    /**
     * Elastic easing (bouncy effect)
     */
    static easeOutElastic(t) {
        const c5 = (2 * Math.PI) / 4.5;
        return t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c5) + 1;
    }
}

/**
 * Collision/Constraint system (optional advanced feature)
 */
class ConstraintSystem {
    constructor() {
        this.constraints = [];
    }

    /**
     * Add distance constraint between two positions
     */
    addDistanceConstraint(p1, p2, targetDistance) {
        this.constraints.push({
            type: 'distance',
            p1: p1,
            p2: p2,
            targetDistance: targetDistance
        });
    }

    /**
     * Add boundary constraint to keep point within bounds
     */
    addBoundaryConstraint(position, minX, maxX, minY, maxY) {
        this.constraints.push({
            type: 'boundary',
            position: position,
            minX, maxX, minY, maxY
        });
    }

    /**
     * Apply all constraints
     */
    applyConstraints() {
        for (let constraint of this.constraints) {
            if (constraint.type === 'distance') {
                this.resolveDistanceConstraint(constraint);
            } else if (constraint.type === 'boundary') {
                this.resolveBoundaryConstraint(constraint);
            }
        }
    }

    /**
     * Resolve distance constraint (not fully implemented, for extension)
     */
    resolveDistanceConstraint(constraint) {
        // This would involve adjusting positions to maintain target distance
    }

    /**
     * Resolve boundary constraint
     */
    resolveBoundaryConstraint(constraint) {
        const { position, minX, maxX, minY, maxY } = constraint;
        position.x = Math.max(minX, Math.min(maxX, position.x));
        position.y = Math.max(minY, Math.min(maxY, position.y));
    }

    /**
     * Clear all constraints
     */
    clear() {
        this.constraints = [];
    }
}
