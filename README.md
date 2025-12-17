# 🎨 Interactive Bézier Curve with Physics & Sensor Control

## Project Overview

This is a **from-scratch implementation** of an interactive cubic Bézier curve that behaves like a springy rope responding to real-time input. The project demonstrates:

- **Pure Mathematics**: Cubic Bézier curve calculations with tangent computations
- **Physics Simulation**: Spring-damping model for natural motion
- **Real-time Graphics**: Canvas-based rendering with optimization
- **Multi-input Handling**: Mouse, touch, and gyroscope support
- **Performance**: Maintains 60 FPS with efficient algorithms

---

## 🎯 Core Features

### 1. **Cubic Bézier Curve Implementation**
- Full mathematical implementation from scratch
- Formula: `B(t) = (1−t)³P₀ + 3(1−t)²tP₁ + 3(1−t)t²P₂ + t³P₃`
- Efficient point sampling with configurable resolution
- Derivative-based tangent computation for visualization

### 2. **Spring-Damping Physics**
- Natural motion simulation using Hooke's law
- Acceleration = -k × (position - target) - c × velocity
- Configurable stiffness and damping parameters
- Smooth, non-jittery curves with energy dissipation

### 3. **Interactive Control**
- **P₀ & P₃**: Fixed endpoints (anchors)
- **P₁ & P₂**: Dynamic control points responding to input
- **Mouse**: Real-time cursor tracking
- **Touch**: Mobile/tablet support
- **Gyroscope**: iOS device orientation (with permission)

### 4. **Rich Visualization**
- Gradient-colored Bézier curve
- Control points with labels and highlighting
- Tangent vectors at multiple points
- Grid background for spatial reference
- Real-time FPS counter and curve statistics

---

## 📐 Mathematical Foundations

### Cubic Bézier Curve

A cubic Bézier curve is defined by 4 control points and a parameter t ∈ [0,1]:

```
B(t) = (1-t)³·P₀ + 3(1-t)²t·P₁ + 3(1-t)t²·P₂ + t³·P₃
```

**Bernstein Basis Functions:**
- b₀(t) = (1-t)³
- b₁(t) = 3(1-t)²t
- b₂(t) = 3(1-t)t²
- b₃(t) = t³

### Tangent Vector (First Derivative)

The tangent vector shows the curve's direction at any point:

```
B'(t) = 3(1-t)²(P₁-P₀) + 6(1-t)t(P₂-P₁) + 3t²(P₃-P₂)
```

**Properties:**
- Direction: indicates curve flow
- Magnitude: rate of change
- Normalized: unit vector for direction only

### Spring-Damping System

**Hooke's Law + Damping:**
```
F_spring = -k(x - x_target)
F_damping = -c·v
a = (F_spring + F_damping) / m
```

**Parameters:**
- k (stiffness) = 0.12: Controls spring strength
- c (damping) = 0.22: Prevents oscillation
- Mass = 1 (implicit)

**Discretization (Euler Integration):**
```
v(t+dt) = v(t) + a(t)·dt
x(t+dt) = x(t) + v(t+dt)·dt
```

---

## 🏗️ Architecture

### Module Structure

```
math.js
├── Vector2D (2D vector operations)
└── CubicBezierCurve (curve calculations)

physics.js
├── SpringDamper (single spring system)
├── PhysicsController (manages multiple springs)
└── Interpolation (utility functions)

rendering.js
├── Colors (color palette)
├── Renderer (canvas drawing)
└── AnimationFrame (FPS tracking)

input.js
├── InputManager (mouse/touch/gyro)
├── InputPhysicsBridge (input→physics mapping)
└── GestureRecognizer (advanced gestures)

app.js
└── BezierCurveApp (orchestration)
```

### Data Flow

```
INPUT (Mouse/Touch/Gyro)
    ↓
InputManager (raw position)
    ↓
InputPhysicsBridge (smoothing + mapping)
    ↓
Spring Targets (P₁, P₂ targets)
    ↓
PhysicsController (acceleration, velocity, position)
    ↓
Curve (updated control points)
    ↓
Renderer (draw curve + tangents + points)
```

---

## 💻 Installation & Usage

### Quick Start

1. **Open in Browser**: Simply open `index.html` in any modern browser
2. **No Build Required**: Pure HTML5 + JavaScript (no bundler needed)
3. **No Dependencies**: All code written from scratch

### Controls

| Input | Action |
|-------|--------|
| **Mouse** | Move cursor to control curve |
| **Touch** | Touch screen to control curve (mobile) |
| **Gyroscope** | Tilt device (iOS - click status to enable) |
| **R Key** | Reset scene |
| **P Key** | Toggle physics on/off |
| **T Key** | Toggle tangent visualization |
| **C Key** | Toggle control points |
| **G Key** | Toggle grid |
| **Space** | Pause/Resume |

### UI Buttons

- 🔄 **Reset**: Restore initial state
- ⚙️ **Physics**: Enable/disable spring dynamics
- **Checkboxes**: Toggle visualization options
- 📱 **Gyroscope Status**: Click to enable on iOS

---

## 🔧 Configuration

### Physics Parameters

Edit `app.js` in the `initializePhysics()` method:

```javascript
this.p1Spring = this.physicsController.createSpring(
    controlPoints[1],
    controlPoints[1],
    0.12,  // ← Stiffness (higher = faster response)
    0.22   // ← Damping (higher = less oscillation)
);
```

**Recommendations:**
- Stiffness 0.08-0.15: Natural, smooth motion
- Damping 0.15-0.30: Controls oscillation
- Higher stiffness + lower damping = springy/bouncy
- Lower stiffness + higher damping = sluggish/smooth

### Curve Sampling Resolution

Edit `math.js` in `CubicBezierCurve.sample()`:

```javascript
sample(step = 0.01)  // ← 0.01 = 100 points, 0.02 = 50 points
```

- Smaller step = smoother curve, higher CPU usage
- Larger step = faster rendering, visible facets

### Tangent Display

Edit `rendering.js` in `drawTangents()`:

```javascript
drawTangents(curve, intervals = 12, tangentLength = 25)
//                      ↑ count         ↑ pixels
```

---

## 📊 Performance

### Target: 60 FPS

**Optimizations Implemented:**
1. **Efficient Sampling**: Pre-computed curve points (not point-by-point)
2. **Spring Update**: Single-pass physics (O(n) where n=2)
3. **Canvas Caching**: No layer-based rendering
4. **Input Smoothing**: Exponential moving average
5. **Frame Throttling**: Delta-time capped at ~16ms

### Performance Metrics

- **Curve Points**: ~100 per frame (0.01 step)
- **Physics Updates**: 2 springs × 1 update
- **Render Time**: ~2-4ms on modern hardware
- **Input Processing**: <0.5ms

### Profiling

Open browser DevTools (F12) → Performance tab:
1. Click Record
2. Interact with curve
3. Click Stop
4. Analyze frame times (aim for <16.67ms)

---

## 🎓 Learning Resources

### Understanding Bézier Curves

1. **Visual**: https://www.desmos.com/calculator (plot the formula)
2. **Interactive**: Adjust t from 0 to 1 to trace the curve
3. **Control Points**: Understand how each P affects the shape

### Understanding Physics

1. **Spring Concept**: Visualize stretching a spring back to rest
2. **Damping**: Friction that removes energy over time
3. **Euler Integration**: Simple discretization (v += a*dt, x += v*dt)

### Canvas API

- `ctx.beginPath()`, `ctx.moveTo()`, `ctx.lineTo()`: Draw paths
- `ctx.arc()`: Draw circles
- `ctx.createLinearGradient()`: Gradient fills
- `ctx.stroke()`, `ctx.fill()`: Render shapes

---

## 🚀 Extensions & Improvements

### Possible Enhancements

1. **Animation Presets**: Record and playback input sequences
2. **Multi-curve System**: Multiple Bézier curves interacting
3. **Particle Effects**: Spawn particles along the curve
4. **Audio Sync**: Play tones based on curve shape
5. **Export**: Save curve as SVG or image
6. **Advanced Physics**: Collisions, constraints, gravity
7. **Mobile App**: Convert to React Native/Flutter
8. **Haptic Feedback**: Vibrate on input (mobile)

### Code Suggestions

```javascript
// Add gravity to physics
acceleration = acceleration.add(new Vector2D(0, 9.8)); // 9.8 m/s²

// Add bounds constraint
if (position.x < 0) position.x = 0;

// Record curve state for playback
curveHistory.push(curve.clone());
```

---

## 🐛 Troubleshooting

### Low FPS
- Reduce curve sampling resolution (increase step in `sample()`)
- Disable tangent visualization
- Check browser DevTools for long-running tasks

### Physics Feels Sluggish
- Increase stiffness (0.15 → 0.18)
- Decrease damping (0.22 → 0.15)

### Gyroscope Not Working
- iOS: Need to click status button to grant permission
- Android: Try a different browser (Chrome/Firefox support varies)
- Desktop: Not available on laptops

### Curve Not Following Mouse
- Check `showControlPoints` is enabled
- Verify mouse is over canvas
- Press 'R' to reset if stuck

---

## 📝 Code Quality

### Design Patterns Used

1. **Class-Based**: OOP encapsulation
2. **Separation of Concerns**: Math/Physics/Rendering/Input isolated
3. **No Global State**: Everything in app instance
4. **Immutable Operations**: Return new objects (functional style)
5. **Error Handling**: Bounds checking and fallbacks

### Best Practices

- Clear variable names (`p0`, `stiffness`, `damping`)
- Comprehensive comments and JSDoc
- Consistent formatting and style
- No external dependencies
- DRY (Don't Repeat Yourself)

---

## 📄 License

This project is provided as-is for educational purposes. Feel free to modify, extend, and learn from the code.

---

## 🎬 Demo Tips

For the screen recording assignment:

1. **Show the Curve**: Move mouse slowly around canvas to demonstrate smoothness
2. **Show Physics**: Demonstrate spring behavior by moving quickly then stopping
3. **Show Tangents**: Keep tangent visualization enabled
4. **Show Interaction**: Quickly toggle features (reset, physics, etc.)
5. **Show Mobile (optional)**: If on iOS, demonstrate gyroscope control

**Recording Software**: OBS Studio (free) or built-in screen capture

---

## 📧 Questions?

Refer to the inline code comments for detailed explanations. Each file has:
- File-level documentation
- Class-level documentation
- Method-level documentation with examples

---

**Happy Coding! 🚀**
