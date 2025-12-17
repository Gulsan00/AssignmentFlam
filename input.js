/**
 * input.js - Input Handling System
 * Manages mouse, touch, and gyroscope input for interactive control
 */

/**
 * Input Manager - Handles all user input sources
 */
class InputManager {
    constructor(canvas) {
        this.canvas = canvas;
        this.mousePos = new Vector2D(0, 0);
        this.touchPos = new Vector2D(0, 0);
        this.gyroData = { alpha: 0, beta: 0, gamma: 0 };
        this.isDragging = false;
        this.activeTouch = null;
        this.gyroSupported = false;
        this.gyroEnabled = false;
        this.mouseOverCanvas = false;

        this.setupMouseListeners();
        this.setupTouchListeners();
        this.setupGyroListeners();
    }

    /**
     * Setup mouse event listeners
     */
    setupMouseListeners() {
        this.canvas.addEventListener('mousemove', (e) => this.onMouseMove(e));
        this.canvas.addEventListener('mousedown', (e) => this.onMouseDown(e));
        this.canvas.addEventListener('mouseup', (e) => this.onMouseUp(e));
        this.canvas.addEventListener('mouseleave', (e) => this.onMouseLeave(e));
        this.canvas.addEventListener('mouseenter', (e) => this.onMouseEnter(e));
    }

    /**
     * Setup touch event listeners for mobile
     */
    setupTouchListeners() {
        document.addEventListener('touchstart', (e) => this.onTouchStart(e));
        document.addEventListener('touchmove', (e) => this.onTouchMove(e));
        document.addEventListener('touchend', (e) => this.onTouchEnd(e));
    }

    /**
     * Setup gyroscope event listener
     */
    setupGyroListeners() {
        if (typeof DeviceOrientationEvent !== 'undefined') {
            if (typeof DeviceOrientationEvent.requestPermission === 'function') {
                // iOS 13+ requires user permission
                this.gyroSupported = true;
            } else {
                // Non-iOS or older iOS
                this.gyroSupported = true;
                window.addEventListener('deviceorientation', (e) => this.onDeviceOrientation(e));
            }
        }
    }

    /**
     * Request gyroscope permission (iOS 13+)
     */
    async requestGyroPermission() {
        if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
            try {
                const permission = await DeviceOrientationEvent.requestPermission();
                if (permission === 'granted') {
                    window.addEventListener('deviceorientation', (e) => this.onDeviceOrientation(e));
                    this.gyroEnabled = true;
                    return true;
                }
            } catch (error) {
                console.error('Gyroscope permission error:', error);
            }
        } else if (this.gyroSupported) {
            this.gyroEnabled = true;
            return true;
        }
        return false;
    }

    /**
     * Mouse move handler
     */
    onMouseMove(event) {
        const rect = this.canvas.getBoundingClientRect();
        this.mousePos.x = event.clientX - rect.left;
        this.mousePos.y = event.clientY - rect.top;
    }

    /**
     * Mouse down handler
     */
    onMouseDown(event) {
        this.isDragging = true;
    }

    /**
     * Mouse up handler
     */
    onMouseUp(event) {
        this.isDragging = false;
    }

    /**
     * Mouse leave handler
     */
    onMouseLeave(event) {
        this.mouseOverCanvas = false;
        this.isDragging = false;
    }

    /**
     * Mouse enter handler
     */
    onMouseEnter(event) {
        this.mouseOverCanvas = true;
    }

    /**
     * Touch start handler
     */
    onTouchStart(event) {
        if (event.touches.length > 0) {
            const touch = event.touches[0];
            const rect = this.canvas.getBoundingClientRect();
            this.touchPos.x = touch.clientX - rect.left;
            this.touchPos.y = touch.clientY - rect.top;
            this.activeTouch = touch.identifier;
        }
    }

    /**
     * Touch move handler
     */
    onTouchMove(event) {
        for (let touch of event.touches) {
            if (touch.identifier === this.activeTouch) {
                const rect = this.canvas.getBoundingClientRect();
                this.touchPos.x = touch.clientX - rect.left;
                this.touchPos.y = touch.clientY - rect.top;
            }
        }
    }

    /**
     * Touch end handler
     */
    onTouchEnd(event) {
        for (let touch of event.changedTouches) {
            if (touch.identifier === this.activeTouch) {
                this.activeTouch = null;
            }
        }
    }

    /**
     * Device orientation handler
     */
    onDeviceOrientation(event) {
        this.gyroData.alpha = event.alpha || 0; // Z axis rotation (0-360)
        this.gyroData.beta = event.beta || 0;   // X axis rotation (-180 to 180)
        this.gyroData.gamma = event.gamma || 0; // Y axis rotation (-90 to 90)
    }

    /**
     * Get current input position based on priority
     * Priority: Touch > Mouse > Gyroscope
     */
    getInputPosition(canvasWidth, canvasHeight) {
        // If touch is active, use touch position
        if (this.activeTouch !== null) {
            return this.touchPos.clone();
        }

        // If mouse is over canvas, use mouse position
        if (this.mouseOverCanvas) {
            return this.mousePos.clone();
        }

        // If gyroscope is enabled, use gyroscope to calculate position
        if (this.gyroEnabled) {
            return this.calculatePositionFromGyro(canvasWidth, canvasHeight);
        }

        // Default: center of canvas
        return new Vector2D(canvasWidth / 2, canvasHeight / 2);
    }

    /**
     * Calculate position from gyroscope data
     * Maps gyroscope rotation to canvas position
     */
    calculatePositionFromGyro(canvasWidth, canvasHeight) {
        // Normalize gyro data to canvas coordinates
        // Beta: -180 to 180 -> 0 to canvasWidth
        // Gamma: -90 to 90 -> 0 to canvasHeight

        const x = ((this.gyroData.beta + 180) / 360) * canvasWidth;
        const y = ((this.gyroData.gamma + 90) / 180) * canvasHeight;

        // Clamp to canvas bounds
        const clampedX = Math.max(0, Math.min(canvasWidth, x));
        const clampedY = Math.max(0, Math.min(canvasHeight, y));

        return new Vector2D(clampedX, clampedY);
    }

    /**
     * Get gyroscope data
     */
    getGyroData() {
        return {
            alpha: this.gyroData.alpha,
            beta: this.gyroData.beta,
            gamma: this.gyroData.gamma
        };
    }

    /**
     * Check if gyroscope is supported
     */
    isGyroSupported() {
        return this.gyroSupported;
    }

    /**
     * Check if gyroscope is enabled
     */
    isGyroEnabled() {
        return this.gyroEnabled;
    }

    /**
     * Get mouse position
     */
    getMousePosition() {
        return this.mousePos.clone();
    }

    /**
     * Get touch position
     */
    getTouchPosition() {
        return this.touchPos.clone();
    }

    /**
     * Check if any input is active
     */
    isInputActive() {
        return this.mouseOverCanvas || this.activeTouch !== null || this.gyroEnabled;
    }
}

/**
 * Input-to-Physics Bridge
 * Converts raw input to physics targets
 */
class InputPhysicsBridge {
    constructor(inputManager, canvasWidth, canvasHeight) {
        this.inputManager = inputManager;
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
        this.smoothingFactor = 0.8; // For smoothing input changes
        this.lastInput = new Vector2D(canvasWidth / 2, canvasHeight / 2);
    }

    /**
     * Get smoothed input position
     */
    getSmoothedInputPosition() {
        const currentInput = this.inputManager.getInputPosition(this.canvasWidth, this.canvasHeight);
        
        // Apply exponential smoothing
        const smoothed = new Vector2D(
            this.lastInput.x * this.smoothingFactor + currentInput.x * (1 - this.smoothingFactor),
            this.lastInput.y * this.smoothingFactor + currentInput.y * (1 - this.smoothingFactor)
        );

        this.lastInput = smoothed;
        return smoothed;
    }

    /**
     * Calculate control point targets based on input
     */
    calculateControlPointTargets(canvasWidth, canvasHeight) {
        const inputPos = this.getSmoothedInputPosition();

        // Calculate offset from center
        const centerX = canvasWidth / 2;
        const centerY = canvasHeight / 2;
        const offsetX = (inputPos.x - centerX) * 0.5;
        const offsetY = (inputPos.y - centerY) * 0.5;

        // P1 target: moves up-left from input
        const p1Target = new Vector2D(
            inputPos.x - 100 + offsetX * 0.5,
            inputPos.y - 80 + offsetY * 0.5
        );

        // P2 target: moves down-right from input
        const p2Target = new Vector2D(
            inputPos.x + 100 + offsetX * 0.5,
            inputPos.y + 80 + offsetY * 0.5
        );

        return { p1Target, p2Target };
    }

    /**
     * Update canvas dimensions
     */
    updateDimensions(width, height) {
        this.canvasWidth = width;
        this.canvasHeight = height;
    }

    /**
     * Set input smoothing factor (0-1)
     */
    setSmoothingFactor(factor) {
        this.smoothingFactor = Math.max(0, Math.min(1, factor));
    }
}

/**
 * Gesture recognition for advanced input handling
 */
class GestureRecognizer {
    constructor() {
        this.touchHistory = [];
        this.maxHistoryLength = 10;
        this.gestureCallbacks = {};
    }

    /**
     * Register gesture callback
     */
    on(gestureName, callback) {
        if (!this.gestureCallbacks[gestureName]) {
            this.gestureCallbacks[gestureName] = [];
        }
        this.gestureCallbacks[gestureName].push(callback);
    }

    /**
     * Trigger gesture callback
     */
    trigger(gestureName, data) {
        if (this.gestureCallbacks[gestureName]) {
            for (let callback of this.gestureCallbacks[gestureName]) {
                callback(data);
            }
        }
    }

    /**
     * Add touch point to history
     */
    addTouchPoint(position) {
        this.touchHistory.push({ pos: position.clone(), time: Date.now() });
        if (this.touchHistory.length > this.maxHistoryLength) {
            this.touchHistory.shift();
        }
    }

    /**
     * Calculate swipe velocity
     */
    calculateVelocity() {
        if (this.touchHistory.length < 2) return new Vector2D(0, 0);

        const latest = this.touchHistory[this.touchHistory.length - 1];
        const previous = this.touchHistory[0];

        const timeDiff = (latest.time - previous.time) / 1000; // Convert to seconds
        if (timeDiff === 0) return new Vector2D(0, 0);

        const displacement = latest.pos.subtract(previous.pos);
        return displacement.multiply(1 / timeDiff);
    }

    /**
     * Detect swipe gesture
     */
    detectSwipe(threshold = 50) {
        const velocity = this.calculateVelocity();
        const speed = velocity.magnitude();

        if (speed > threshold) {
            this.trigger('swipe', { velocity, speed });
            return true;
        }
        return false;
    }

    /**
     * Clear history
     */
    clear() {
        this.touchHistory = [];
    }
}
