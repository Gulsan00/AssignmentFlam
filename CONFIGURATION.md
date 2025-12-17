# Configuration Guide

## Physics Parameters Tuning

### Default Configuration
```javascript
Stiffness: 0.12  (spring constant k)
Damping: 0.22    (damping coefficient c)
```

### Preset Configurations

#### 1. **Bouncy/Springy** (Elastic Rope)
```javascript
stiffness = 0.18
damping = 0.15
```
- Very responsive to input
- Oscillates and bounces
- Good for springy visual effects

#### 2. **Smooth/Fluid** (Silk Ribbon)
```javascript
stiffness = 0.08
damping = 0.28
```
- Slow, graceful motion
- Minimal overshoot
- Good for organic, flowing effects

#### 3. **Snappy** (Quick Response)
```javascript
stiffness = 0.25
damping = 0.20
```
- Very fast response to input changes
- Some springiness
- Good for interactive feedback

#### 4. **Sluggish/Heavy** (Wet Rope)
```javascript
stiffness = 0.06
damping = 0.35
```
- Very slow, heavy motion
- Lots of inertia
- Good for dramatic, deliberate effects

#### 5. **Critical Damping** (No Overshoot)
```javascript
stiffness = 0.10
damping = 0.20  // Approximately 2*sqrt(k)
```
- Reaches target fastest without overshoot
- Good for UI animations

### How to Apply

Edit `app.js`, in the `initializePhysics()` method:

```javascript
initializePhysics() {
    const controlPoints = this.curve.getControlPoints();
    
    // Change these values:
    const stiffness = 0.12;
    const damping = 0.22;
    
    this.p1Spring = this.physicsController.createSpring(
        controlPoints[1],
        controlPoints[1],
        stiffness,  // ← Change here
        damping     // ← Change here
    );
    
    this.p2Spring = this.physicsController.createSpring(
        controlPoints[2],
        controlPoints[2],
        stiffness,
        damping
    );
}
```

---

## Input Sensitivity Tuning

### Mouse/Touch Smoothing

Edit `app.js`, in the constructor:

```javascript
this.inputPhysicsBridge = new InputPhysicsBridge(
    this.inputManager, 
    width, 
    height
);
// Adjust smoothing (0-1, higher = more lag):
this.inputPhysicsBridge.setSmoothingFactor(0.8);  // Default
```

**Effect:**
- 0.0: Raw input, very responsive, jittery
- 0.5: Balanced
- 1.0: Maximum lag, very smooth, unresponsive

### Control Point Range

Edit `input.js`, in `calculateControlPointTargets()`:

```javascript
// These values control how far P1/P2 move from the input point:
const p1Target = new Vector2D(
    inputPos.x - 100 + offsetX * 0.5,  // ← Adjust -100
    inputPos.y - 80 + offsetY * 0.5    // ← Adjust -80
);
```

**Effect:**
- Larger offset = wider curve movement range
- Smaller offset = tighter, subtler effects

---

## Rendering Quality

### Curve Resolution

Edit `rendering.js`, in `drawBezierCurve()`:

```javascript
drawBezierCurve(curve, thickness = 3, resolution = 0.01)
                                            ↑
```

Or in `app.js`, in `render()`:

```javascript
this.renderer.drawScene(
    this.curve,
    this.showTangents,
    this.showControlPoints,
    this.showGrid,
    this.animationFrame.getFPS(),
    resolution: 0.005  // Higher quality (slower)
);
```

**Presets:**
- 0.02: Fast (50 points) - mobile
- 0.01: Balanced (100 points) - default
- 0.005: High quality (200 points) - desktop

### Tangent Visualization

Edit `rendering.js`, in `drawTangents()`:

```javascript
drawTangents(curve, intervals = 12, tangentLength = 25)
                     ↑ number of     ↑ line length
                     tangent lines   (pixels)
```

**Presets:**
- intervals = 6, tangentLength = 15: Minimal
- intervals = 12, tangentLength = 25: Default
- intervals = 20, tangentLength = 40: Detailed

### Grid Spacing

Edit `rendering.js`, in `drawGrid()`:

```javascript
drawGrid(spacing = 50)  // ← Pixel spacing
```

**Presets:**
- 30: Dense grid
- 50: Default
- 100: Sparse grid

---

## Advanced Tweaks

### Time Scale (Slow Motion)

Edit `app.js`, in `update()` method (add after `physicsController.updateAllSprings()`):

```javascript
// Slow motion effect (0.5x speed):
this.physicsController.setTimeScale(0.5);

// Fast motion (2x speed):
this.physicsController.setTimeScale(2.0);
```

### Input Radius Modifier

Edit `input.js`, in `calculateControlPointTargets()`:

```javascript
// Increase control radius:
const offsetX = (inputPos.x - centerX) * 0.7;  // Was 0.5
const offsetY = (inputPos.y - centerY) * 0.7;  // Was 0.5
```

### Fixed vs Free Endpoints

Edit `app.js`, in `updateControlPoints()`:

```javascript
// Currently P0 and P3 are fixed (hardcoded)
const p0 = this.curve.p0;
const p3 = this.curve.p3;

// To make them responsive:
const p0 = this.p0Spring.getPosition();  // Add p0Spring
const p3 = this.p3Spring.getPosition();  // Add p3Spring
```

---

## Performance Optimization

### Reduce Canvas Redraws

Comment out unnecessary draws in `rendering.js`:

```javascript
drawScene(curve, showTangents, showControlPoints, showGrid, fps) {
    this.clear();
    if (showGrid) this.drawGrid(50);  // Skip for speed
    // ...
}
```

### Limit Control Point Updates

Edit `app.js`, in `update()`:

```javascript
update(deltaTime) {
    // Skip input updates on slower devices:
    if (Date.now() % 2 === 0) return;  // Update every other frame
    // ...
}
```

### Reduce Tangent Count

Edit `rendering.js`:

```javascript
// In drawScene():
if (showTangents) {
    this.drawTangents(curve, 6, 20);  // 6 instead of 12
}
```

---

## Color Customization

Edit `rendering.js`, in the `Colors` object:

```javascript
const Colors = {
    background: '#f9f9f9',
    curve: '#667eea',           // Main curve color
    curveGradient: ['#667eea', '#764ba2'],  // Start and end
    controlPoint: '#ff6b6b',    // P1, P2 color
    controlPointActive: '#ff0000',
    tangent: '#4ecdc4',
    grid: 'rgba(102, 126, 234, 0.1)',
    text: '#333333',
    textSecondary: '#666666'
};
```

### Color Schemes

**Dark Mode:**
```javascript
const Colors = {
    background: '#1e1e1e',
    curve: '#00d9ff',
    curveGradient: ['#00d9ff', '#ff006e'],
    controlPoint: '#ffbe0b',
    tangent: '#8338ec',
    grid: 'rgba(255, 255, 255, 0.05)',
    text: '#ffffff',
    textSecondary: '#aaaaaa'
};
```

**Pastel Mode:**
```javascript
const Colors = {
    background: '#faf7f2',
    curve: '#b4846c',
    curveGradient: ['#b4846c', '#d4a5a5'],
    controlPoint: '#f9a875',
    tangent: '#9d84b7',
    grid: 'rgba(0, 0, 0, 0.03)',
    text: '#333333',
    textSecondary: '#999999'
};
```

---

## Debugging

### Enable Logging

Add to `app.js`, in `constructor()`:

```javascript
console.log('Initial Curve:', this.curve);
console.log('Physics Controller:', this.physicsController);
console.log('Input Manager:', this.inputManager);
```

### Monitor Physics State

Add to `app.js`, in `update()`:

```javascript
if (Date.now() % 1000 < 16) {  // Every ~1 second
    console.log('P1 velocity:', this.p1Spring.velocity);
    console.log('P2 position:', this.p2Spring.position);
}
```

### Freeze Curve for Inspection

Edit `app.js`, in `updateControlPoints()`:

```javascript
// Temporarily disable physics updates:
// return;  // Uncomment to freeze

this.curve.setControlPoints(p0, p1, p2, p3);
```

---

## Mobile-Specific Tweaks

### Gyroscope Sensitivity

Edit `input.js`, in `calculatePositionFromGyro()`:

```javascript
// Increase sensitivity (multiply factor):
const x = ((this.gyroData.beta + 180) / 360) * canvasWidth * 1.5;
const y = ((this.gyroData.gamma + 90) / 180) * canvasHeight * 1.5;
```

### Touch Input Smoothing

Edit `app.js`, constructor:

```javascript
this.inputPhysicsBridge.setSmoothingFactor(0.85);  // More smoothing
```

### Reduce Quality for Mobile

Add in `app.js`, constructor:

```javascript
const isMobile = /iPhone|iPad|Android/i.test(navigator.userAgent);
if (isMobile) {
    // Use lower quality for mobile
    renderResolution = 0.02;
    this.showTangents = false;  // Disable tangents
}
```

---

## Next Steps

1. Experiment with different physics parameters
2. Try custom color schemes
3. Adjust rendering quality for your hardware
4. Create presets for different interaction styles

For more details, see `README.md` and inline code comments.
