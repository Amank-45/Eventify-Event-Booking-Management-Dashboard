# Eventify Design System Documentation

## 1. Setup
To use the design system in your SCSS files:
```scss
@use 'shared/styles/variables' as *;
@use 'shared/styles/mixins' as *;
// Or import everything
@use 'shared/styles' as ds;
```

## 2. Colors
| Variable | Value | Usage |
|----------|-------|-------|
| `$color-primary` | `#4f46e5` | Primary buttons, links, active states |
| `$color-accent` | `#f59e0b` | Warnings, highlights, calls to action |
| `$color-slate-900` | `#0f172a` | Main text |
| `$color-slate-500` | `#64748b` | Muted text |

## 3. Typography
- **Font Family**: Inter (`$font-family-base`)
- **Headings**: `h1` through `h6` are styled globally.
- **Utilities**: `.text-lead`, `.text-small`, `.text-tiny`.

## 4. Components

### Buttons
```html
<button class="btn btn-primary">Primary</button>
<button class="btn btn-secondary">Secondary</button>
<button class="btn btn-ghost">Ghost</button>
```

### Cards
```html
<div class="card card-hover-lift">
  <div class="card-header">
    <h3>Card Title</h3>
  </div>
  <div class="card-body">
    Content goes here...
  </div>
  <div class="card-footer">
    Footer info
  </div>
</div>
```

### Forms
```html
<div class="form-group">
  <label class="form-label">Email Address</label>
  <input type="email" class="form-control" placeholder="name@example.com">
</div>
```
