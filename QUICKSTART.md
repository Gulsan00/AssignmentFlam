# Quick Start Guide

## 🚀 Get Started in 30 Seconds

### 1. Open the Project
```
1. Navigate to the bezier-curve-physics folder
2. Double-click index.html
3. Your browser opens with the interactive curve
```

### 2. Try It Now
```
✓ Move your mouse around the canvas
✓ Click buttons: Reset, Physics ON/OFF
✓ Check/uncheck visualization options
✓ On iOS: Click "Gyroscope: Available" button
```

### 3. Explore Controls

| Key | Action |
|-----|--------|
| R | Reset |
| P | Toggle Physics |
| T | Toggle Tangents |
| C | Toggle Control Points |
| G | Toggle Grid |
| Space | Pause/Resume |

---

## 🎯 What to Look For

### Physics in Action
1. Move mouse **quickly** to the right
2. **Stop** suddenly
3. Watch P₁ and P₂ **overshoot** then settle

### Curve Smoothness
1. Enable "Show Tangents"
2. Move mouse **slowly** in circles
3. Tangent lines show curve **direction** at each point

### Responsiveness
1. Toggle "Physics: ON" button on/off
2. Notice difference in curve behavior:
   - **ON**: Smooth, springy motion
   - **OFF**: Instant response

---

## 🔧 Basic Customization (5 Minutes)

### Change Physics Feel

Edit `app.js`, line ~35:

**Before:**
```javascript
this.p1Spring = this.physicsController.createSpring(
    controlPoints[1],
    controlPoints[1],
    0.12,   // ← Stiffness
    0.22    // ← Damping
);
```

**After (Bouncy):**
```javascript
this.p1Spring = this.physicsController.createSpring(
    controlPoints[1],
    controlPoints[1],
    0.18,   // More springy
    0.15    // Less damping
);
```

Save and refresh browser. Try again!

### Change Colors

Edit `rendering.js`, line ~10:

```javascript
const Colors = {
    curve: '#667eea',              // Change to '#ff6b6b'
    curveGradient: ['#667eea', '#764ba2'],  // Change colors
    controlPoint: '#ff6b6b',       // Change to '#00ff00'
    // ... etc
};
```

---

## 📱 Mobile Testing

### Android
1. Open `index.html` on Chrome/Firefox
2. Move mouse (works like desktop)
3. Gyroscope support varies by device

### iOS
1. Open `index.html` in Safari
2. Click the blue "Gyroscope" status button
3. Grant permission
4. Tilt phone to control curve

---

## 🐛 Common Issues

### "Curve is not responding to mouse"
- ✓ Move mouse **over the canvas**
- ✓ Press 'R' to reset
- ✓ Check "Show Control Points" is enabled

### "FPS is low"
- ✓ Uncheck "Show Tangents" (demanding)
- ✓ Uncheck "Show Grid"
- ✓ Reduce browser tabs/apps

### "Physics feels wrong"
- ✓ Adjust stiffness and damping values
- ✓ See CONFIGURATION.md for presets

### "Page looks broken on mobile"
- ✓ Rotate to landscape for better view
- ✓ Use latest browser version
- ✓ Try Safari (iOS) or Chrome (Android)

---

## 🎓 Understanding the Code

### 3 Main Parts

1. **Math** (`math.js`)
   - Vector2D: 2D math operations
   - CubicBezierCurve: Curve calculations

2. **Physics** (`physics.js`)
   - SpringDamper: Single spring
   - PhysicsController: Manages springs

3. **Rendering** (`rendering.js`)
   - Renderer: Draws everything
   - AnimationFrame: FPS tracking

4. **Input** (`input.js`)
   - InputManager: Mouse/Touch/Gyro
   - InputPhysicsBridge: Maps input to physics

5. **App** (`app.js`)
   - BezierCurveApp: Ties it all together

---

## 📚 Learn More

- `README.md` - Full documentation
- `CONFIGURATION.md` - Advanced tweaking
- Comments in source code - Detailed explanations

---

## 🎬 Recording a Demo

### For Screen Recording Assignment

**What to show:**
1. Static scene (2 seconds)
2. Move mouse smoothly (5 seconds)
3. Quick mouse movements (3 seconds)
4. Toggle features on/off (3 seconds)
5. Gyroscope control (if available) (3 seconds)

**Tools to use:**
- Windows: Built-in Game Bar (Win + G)
- Mac: Command + Shift + 5
- Any OS: OBS Studio (free)

**Example Script:**
```
"Here's an interactive Bézier curve with spring physics.
The curve responds to mouse movement with natural, bouncy motion.
You can see the control points and tangent vectors.
Physics can be toggled on and off.
The visualization includes grid and real-time FPS counter."
```

---

## 🚀 Next Steps

1. **Try the demo** - interact with the curve
2. **Read README.md** - understand the math
3. **Tweak CONFIGURATION.md** - experiment with settings
4. **Explore source code** - learn the implementation
5. **Extend it** - add your own features!

---

**Happy exploring! 🎨**
