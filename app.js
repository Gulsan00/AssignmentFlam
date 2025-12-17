/**
 * app.js - Main Application
 * Orchestrates all components: math, physics, rendering, and input
 */

class BezierCurveApp {
    constructor() {
        this.canvas = document.getElementById('canvas');
        this.renderer = new Renderer(this.canvas);
        this.animationFrame = new AnimationFrame();
        
        // Get canvas dimensions after renderer setup
        const { width, height } = this.renderer.getDimensions();
        
        // Initialize Bézier curve
        this.curve = createDefaultBezierCurve(width, height);
        
        // Initialize physics
        this.physicsController = new PhysicsController();
        this.initializePhysics();
        
        // Initialize input
        this.inputManager = new InputManager(this.canvas);
        this.inputPhysicsBridge = new InputPhysicsBridge(this.inputManager, width, height);
        
        // UI state
        this.showTangents = true;
        this.showControlPoints = true;
        this.showGrid = true;
        this.running = true;
        
        this.setupUIControls();
        this.setupKeyboardControls();
        this.startAnimation();
    }

    /**
     * Initialize physics springs for control points P1 and P2
     */
    initializePhysics() {
        const controlPoints = this.curve.getControlPoints();
        
        // Create springs for P1 and P2 (P0 and P3 are fixed endpoints)
        this.p1Spring = this.physicsController.createSpring(
            controlPoints[1],
            controlPoints[1],
            0.12,  // Stiffness
            0.22   // Damping
        );
        
        this.p2Spring = this.physicsController.createSpring(
            controlPoints[2],
            controlPoints[2],
            0.12,
            0.22
        );
    }

    /**
     * Setup UI control event listeners
     */
    setupUIControls() {
        // Reset button
        document.getElementById('resetBtn').addEventListener('click', () => {
            this.resetScene();
        });

        // Physics toggle button
        const physicsBtn = document.getElementById('togglePhysicsBtn');
        physicsBtn.addEventListener('click', () => {
            const enabled = this.physicsController.togglePhysics();
            physicsBtn.textContent = enabled ? '⚙️ Physics: ON' : '⚙️ Physics: OFF';
            physicsBtn.classList.toggle('active');
        });

        // Tangents checkbox
        document.getElementById('showTangentsCheckbox').addEventListener('change', (e) => {
            this.showTangents = e.target.checked;
        });

        // Control points checkbox
        document.getElementById('showControlPointsCheckbox').addEventListener('change', (e) => {
            this.showControlPoints = e.target.checked;
        });

        // Grid checkbox
        document.getElementById('showGridCheckbox').addEventListener('change', (e) => {
            this.showGrid = e.target.checked;
        });

        // Gyroscope button (if supported)
        if (this.inputManager.isGyroSupported()) {
            const gyroStatus = document.getElementById('gyroStatus');
            gyroStatus.textContent = '📱 Gyroscope: Available (Click to Enable)';
            gyroStatus.classList.remove('warning');
            gyroStatus.classList.add('success');
            gyroStatus.style.cursor = 'pointer';
            
            gyroStatus.addEventListener('click', async () => {
                const enabled = await this.inputManager.requestGyroPermission();
                if (enabled) {
                    gyroStatus.textContent = '📱 Gyroscope: ENABLED ✓';
                    gyroStatus.classList.remove('warning');
                    gyroStatus.classList.add('success');
                } else {
                    gyroStatus.textContent = '📱 Gyroscope: Permission Denied';
                    gyroStatus.classList.remove('success');
                    gyroStatus.classList.add('error');
                }
            });
        }
    }

    /**
     * Setup keyboard controls for debugging/advanced features
     */
    setupKeyboardControls() {
        document.addEventListener('keydown', (e) => {
            switch(e.key.toLowerCase()) {
                case 'r':
                    this.resetScene();
                    break;
                case 'p':
                    this.physicsController.togglePhysics();
                    break;
                case 't':
                    this.showTangents = !this.showTangents;
                    break;
                case 'c':
                    this.showControlPoints = !this.showControlPoints;
                    break;
                case 'g':
                    this.showGrid = !this.showGrid;
                    break;
                case ' ':
                    e.preventDefault();
                    this.running = !this.running;
                    break;
            }
        });
    }

    /**
     * Update curve control points from physics
     */
    updateControlPoints() {
        const p0 = this.curve.p0;
        const p1 = this.p1Spring.getPosition();
        const p2 = this.p2Spring.getPosition();
        const p3 = this.curve.p3;

        this.curve.setControlPoints(p0, p1, p2, p3);
    }

    /**
     * Update physics from input
     */
    updatePhysicsFromInput(deltaTime) {
        if (!this.inputManager.isInputActive()) {
            return;
        }

        const { width, height } = this.renderer.getDimensions();
        const targets = this.inputPhysicsBridge.calculateControlPointTargets(width, height);

        this.p1Spring.setTarget(targets.p1Target);
        this.p2Spring.setTarget(targets.p2Target);
    }

    /**
     * Reset the scene to initial state
     */
    resetScene() {
        const { width, height } = this.renderer.getDimensions();
        
        // Reset curve
        this.curve = createDefaultBezierCurve(width, height);
        
        // Reset physics
        this.physicsController.resetAllSprings();
        this.initializePhysics();
        
        // Reset input bridge
        this.inputPhysicsBridge.updateDimensions(width, height);
    }

    /**
     * Update information panel
     */
    updateInfoPanel() {
        const cp = this.curve.getControlPoints();
        
        document.getElementById('infoP0').textContent = 
            `${cp[0].x.toFixed(0)}, ${cp[0].y.toFixed(0)}`;
        document.getElementById('infoP1').textContent = 
            `${cp[1].x.toFixed(0)}, ${cp[1].y.toFixed(0)}`;
        document.getElementById('infoP2').textContent = 
            `${cp[2].x.toFixed(0)}, ${cp[2].y.toFixed(0)}`;
        document.getElementById('infoP3').textContent = 
            `${cp[3].x.toFixed(0)}, ${cp[3].y.toFixed(0)}`;
        document.getElementById('infoFPS').textContent = 
            `${this.animationFrame.getFPS().toFixed(1)}`;
        document.getElementById('infoCurvePoints').textContent = 
            `${this.curve.sample(0.01).length}`;
    }

    /**
     * Main update loop
     */
    update(deltaTime) {
        if (!this.running) return;

        // Update physics from input
        this.updatePhysicsFromInput(deltaTime);

        // Update physics springs
        this.physicsController.updateAllSprings(deltaTime);

        // Update curve control points
        this.updateControlPoints();

        // Update info panel
        this.updateInfoPanel();
    }

    /**
     * Main render loop
     */
    render() {
        this.renderer.drawScene(
            this.curve,
            this.showTangents,
            this.showControlPoints,
            this.showGrid,
            this.animationFrame.getFPS()
        );
    }

    /**
     * Handle window resize
     */
    onWindowResize() {
        const { width, height } = this.renderer.resize();
        this.inputPhysicsBridge.updateDimensions(width, height);
    }

    /**
     * Start animation loop (RequestAnimationFrame)
     */
    startAnimation() {
        let lastTime = performance.now();

        const animate = (currentTime) => {
            // Calculate delta time in seconds
            const deltaTime = (currentTime - lastTime) / 1000;
            lastTime = currentTime;

            // Cap delta time to prevent large jumps
            const cappedDeltaTime = Math.min(deltaTime, 0.016); // ~60 FPS max

            // Update
            this.update(cappedDeltaTime);

            // Render
            this.render();

            // Update FPS counter
            this.animationFrame.update();

            // Continue animation
            requestAnimationFrame(animate);
        };

        requestAnimationFrame(animate);
    }
}

/**
 * Initialize application when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    // Create application instance
    const app = new BezierCurveApp();

    // Handle window resize
    window.addEventListener('resize', () => {
        app.onWindowResize();
    });

    // Log initialization
    console.log('🎨 Bézier Curve Physics App initialized successfully!');
    console.log('📝 Keyboard Controls:');
    console.log('  R - Reset scene');
    console.log('  P - Toggle physics');
    console.log('  T - Toggle tangents');
    console.log('  C - Toggle control points');
    console.log('  G - Toggle grid');
    console.log('  Space - Pause/Resume animation');
});
