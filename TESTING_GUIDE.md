# Testing & Demo Guide

## 🧪 Testing Checklist

### Basic Functionality Tests

#### ✓ Canvas Rendering
- [ ] Canvas displays with light gray background
- [ ] Grid lines visible (if enabled)
- [ ] Bézier curve drawn with gradient color
- [ ] No graphical glitches or artifacts
- [ ] Smooth rendering without tearing

#### ✓ Mouse Input
- [ ] Move mouse over canvas → curve moves smoothly
- [ ] Stop mouse → curve continues briefly (spring effect)
- [ ] Fast swipe → curve overshoots then settles
- [ ] Move out of canvas → curve stays in place

#### ✓ Control Points
- [ ] P₀ (start) - fixed endpoint on left
- [ ] P₁ (control 1) - moves with input, labeled
- [ ] P₂ (control 2) - moves with input, labeled
- [ ] P₃ (end) - fixed endpoint on right
- [ ] All labeled correctly

#### ✓ UI Controls
- [ ] Reset button → curve returns to initial state
- [ ] Physics ON/OFF → button text and behavior changes
- [ ] Show Tangents checkbox → tangent lines appear/disappear
- [ ] Show Control Points checkbox → control points appear/disappear
- [ ] Show Grid checkbox → grid appears/disappears

#### ✓ Physics
- [ ] Enabled: Smooth, springy motion
- [ ] Disabled: Instant follow (no smoothing)
- [ ] Spring settles after movement stops
- [ ] No jittering or instability

#### ✓ Tangents
- [ ] When enabled: ~12 tangent lines visible
- [ ] Tangent direction follows curve shape
- [ ] Small circles mark tangent base points
- [ ] Cyan color for visibility

#### ✓ Performance
- [ ] FPS counter shows ~60 FPS
- [ ] No stuttering during interaction
- [ ] Smooth at 60 FPS consistently
- [ ] Responsive to input (no lag)

#### ✓ Info Panel
- [ ] P₀, P₁, P₂, P₃ coordinates update in real-time
- [ ] FPS counter shows live frame rate
- [ ] Curve Points shows number of sampled points
- [ ] All values update smoothly

### Keyboard Controls Test

```javascript
Test each key:
R → [Expect] Curve resets to initial position
P → [Expect] Physics button toggles, curve behavior changes
T → [Expect] Tangent lines appear/disappear
C → [Expect] Control points appear/disappear
G → [Expect] Grid appears/disappears
Space → [Expect] Animation pauses/resumes
```

### Mobile Testing

#### ✓ Touch Input (Tablet/Phone)
- [ ] Touch and drag on canvas → curve follows
- [ ] Touch off canvas → input stops
- [ ] Multi-touch ignored (uses first touch)
- [ ] No page scroll interference

#### ✓ Responsive Design
- [ ] Portrait mode: canvas fills width
- [ ] Landscape mode: canvas fills height
- [ ] Buttons accessible on small screens
- [ ] Text readable on mobile

#### ✓ Gyroscope (iOS)
- [ ] "Gyroscope: Available" button appears
- [ ] Click button → permission prompt
- [ ] Grant permission → button says "ENABLED"
- [ ] Tilt phone → curve moves accordingly
- [ ] Behavior matches mouse input quality

---

## 🎬 Demo Script (30 seconds)

### Presentation Flow

**[0:00-0:05] - Introduction**
```
"This is an interactive Bézier curve with physics and sensor control.
The curve responds to real-time input with natural, springy motion."
```

**[0:05-0:10] - Show Static Curve**
```
- Show: Grid, control points, tangent lines
- Demonstrate: P₀ and P₃ are fixed endpoints
- Demonstrate: P₁ and P₂ are dynamic control points
```

**[0:10-0:15] - Smooth Motion**
```
- Move mouse slowly around canvas in circles
- Show: Curve follows smoothly
- Show: Tangent vectors align with curve direction
```

**[0:15-0:20] - Spring Physics**
```
- Quick mouse swipe to the right
- Stop suddenly
- Show: Control points overshoot then settle (spring effect)
- Explain: Natural damping creates smooth deceleration
```

**[0:20-0:25] - Toggle Features**
```
- Click Reset button → curve resets
- Toggle Physics ON/OFF → show behavior difference
- Toggle Tangents, Control Points → visualizations change
- Show FPS counter holding 60 FPS
```

**[0:25-0:30] - Conclusion (Optional)**
```
"The entire system is implemented from scratch:
- Bézier math with tangent computations
- Spring-damping physics simulation
- Canvas-based rendering
- Multi-input handling (mouse, touch, gyroscope)
All optimized for 60 FPS performance."
```

---

## 📹 Screen Recording Instructions

### Windows
```
1. Open index.html in browser
2. Press Win + G (Game Bar)
3. Click "Start Recording"
4. Perform demo actions
5. Press Win + G → Stop Recording
6. Video saved to Videos/Captures
```

### macOS
```
1. Open index.html in browser
2. Press Cmd + Shift + 5
3. Select "Record Selected Portion"
4. Draw rectangle over browser
5. Click "Record"
6. Perform demo actions
7. Click "Stop"
8. Video saved to Desktop
```

### Linux / Any OS
```
1. Install OBS Studio (free)
2. Create new scene with screen source
3. Start recording
4. Perform demo actions
5. Stop recording
6. Video saved to Videos folder
```

### File Specifications
```
Format: MP4 or WebM
Duration: 20-30 seconds
Resolution: 1280x720 or higher
Frame Rate: 30 or 60 FPS
Bitrate: 5000 kbps (sufficient quality)
```

---

## 🔍 Visual Inspection Checklist

### Color & Aesthetics
- [ ] Gradient curve (purple to pink) looks smooth
- [ ] Control points (red circles) clearly visible
- [ ] Tangent lines (cyan) not distracting
- [ ] Grid subtle but visible
- [ ] Overall layout balanced and professional

### Curve Shape Tests

**Test 1: Straight Line**
```
Move mouse on same horizontal line
Expected: Curve should approximate a straight line
```

**Test 2: Circle Arc**
```
Move mouse in a circular pattern
Expected: Curve should follow arc smoothly
```

**Test 3: S-Curve**
```
Move mouse in S-pattern (fast left-up, then right-down)
Expected: Curve should form elongated S shape
```

**Test 4: Rapid Oscillation**
```
Move mouse back and forth quickly
Expected: Curve should overshoot and oscillate
```

---

## ⚙️ Physics Behavior Tests

### Test: Spring Stiffness
```
Default (k=0.12): Moderate response
Too low (k=0.05): Very sluggish
Too high (k=0.25): Overly responsive

Expected: Should feel natural like a rope
```

### Test: Damping
```
Default (c=0.22): Settles smoothly
Too low (c=0.10): Many oscillations
Too high (c=0.35): Very sluggish

Expected: Should dampen without overdamping
```

### Test: Combined Effect
```
Move mouse → Stop → Observe settling behavior

Expected sequence:
1. Curve follows mouse instantly
2. Stop → curve overshoots slightly
3. Spring pulls back
4. Minor oscillations
5. Settles to rest position (~1 second)
```

---

## 🐛 Debugging Scenarios

### Scenario: Physics Not Working

**Diagnosis:**
1. Check if Physics button is ON
2. Open DevTools (F12) → Console
3. Look for error messages
4. Try pressing 'P' key to toggle

**Solution:**
```javascript
// In browser console:
console.log(window.app.physicsController.enabled);
// Should log: true
```

### Scenario: Mouse Not Following

**Diagnosis:**
1. Move mouse over canvas area
2. Check if cursor changes to crosshair
3. Try pressing 'R' to reset
4. Try different browser tab

**Solution:**
```javascript
// In browser console:
console.log(window.app.inputManager.mouseOverCanvas);
// Should log: true when over canvas
```

### Scenario: Low FPS

**Diagnosis:**
1. Open DevTools → Performance tab
2. Record frame activity
3. Look for long frames (>16.67ms)

**Solution:**
- Uncheck "Show Tangents" (heavy rendering)
- Uncheck "Show Grid"
- Close other browser tabs
- Try different browser (Chrome typically fastest)

### Scenario: Gyroscope Not Working

**Diagnosis:**
1. Check device support: iOS Safari or Android Chrome
2. Check permission status
3. Check if button is clickable

**Solution:**
- iOS: Must use Safari browser
- Grant permission when prompted
- Rotate device to verify
- Try different app after permission

---

## 📊 Performance Profiling

### Using Browser DevTools

**Step 1: Open Performance Tab**
```
F12 → Performance tab
```

**Step 2: Record Session**
```
Click Record → Interact for 5 seconds → Stop
```

**Step 3: Analyze Results**
```
Look for:
- Frame time: Should be ~16.67ms for 60 FPS
- Long tasks: Anything > 20ms is problematic
- Gaps: Drop frames appear as tall bars
- GPU work: Show GPU rendering time
```

**Step 4: Interpret**
```
✓ Consistent 16.67ms frames = Good performance
⚠ Occasional spikes = Acceptable
✗ Regular frames > 20ms = Performance issue
```

### Expected Metrics

| Metric | Good | Warning | Bad |
|--------|------|---------|-----|
| FPS | 60 | 50-60 | <50 |
| Frame Time | 16.67ms | 16.67-20ms | >20ms |
| Render Time | 2-4ms | 5-8ms | >10ms |
| Physics Time | 0.1ms | 0.2ms | >0.5ms |
| Input Time | 0.5ms | 1ms | >2ms |

---

## ✅ Final Verification Checklist

Before submission, verify:

- [ ] `index.html` opens without errors
- [ ] No console errors in DevTools
- [ ] Curve renders smoothly at 60 FPS
- [ ] All buttons functional
- [ ] All keyboard shortcuts work
- [ ] Mouse input responsive
- [ ] Physics simulation stable
- [ ] Touch input works (on mobile)
- [ ] Gyroscope works (on iOS)
- [ ] All documentation files present
- [ ] README.md is complete
- [ ] Source code well-commented
- [ ] No external dependencies
- [ ] Code follows consistent style
- [ ] Demo video recorded (max 30s)

---

## 🎓 Expected Output

### Successful Demonstration Should Show:

1. **Mathematical Correctness**
   - Bézier curve passes through P₀ and P₃
   - Tangent vectors align with curve direction
   - Smooth, no sharp angles

2. **Physics Accuracy**
   - Spring behavior visible
   - Damping prevents oscillation
   - Natural settling motion

3. **Interactive Responsiveness**
   - Real-time input following
   - Low latency (~16ms or less)
   - No stuttering

4. **Code Quality**
   - Well-organized modules
   - Comprehensive documentation
   - No external libraries

---

**Ready to test? Open `index.html` and start interacting! 🚀**
