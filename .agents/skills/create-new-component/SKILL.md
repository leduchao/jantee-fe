---
name: create-new-component
description: 'Automatically create new React components with a standardized folder structure and file organization.'
---

# Component Creation Skill

## Purpose
Automatically create new React components with a standardized folder structure and file organization, organized by domain.

## Trigger
When the user asks to create a new component, add a component, or make a new UI element.

## Workflow

### Step 1: Determine Component Details
- Ask the user for the component name (or infer from context)
- Ask for any specific props or functionality needed
- Determine the domain/category the component belongs to

### Step 2: Determine Domain Folder
Map the component to its relevant domain (use lowercase with hyphens):

| Domain | Folder | Examples |
|--------|--------|----------|
| Auth | `src/components/auth/` | login-form, register-form, forgot-password |
| Layout | `src/components/layout/` | header, footer, sidebar, navbar |
| UI | `src/components/ui/` | button, input, card, modal |
| Forms | `src/components/forms/` | form-field, checkbox, select |
| Other | `src/components/` | Domain-specific components |

### Step 3: Create Component Folder Structure
Create a new folder at `src/components/{domain}/{component-name}/` containing:

| File | Purpose |
|------|---------|
| `index.tsx` | The React component implementation |
| `index.module.css` | Custom CSS (only when Bootstrap can't handle it) |

### Step 4: Scaffold Files

**index.tsx:**
```tsx
// filepath: src/components/{domain}/{component-name}/index.tsx
interface {ComponentName}Props {
  // Define props here
}

export function {ComponentName}({ props }: {ComponentName}Props) {
  return (
    <div className="container">
      {/* Use Bootstrap classes: https://getbootstrap.com/docs/5.3/ */}
      {/* e.g., d-flex, justify-content-center, mt-3, p-2, etc. */}
    </div>
  );
}
```

**index.module.css:**
```css
/* filepath: src/components/{domain}/{component-name}/index.module.css */
/* Only create this file if Bootstrap cannot handle the styling */
/* Use Bootstrap utility classes first, then add custom CSS only for what Bootstrap doesn't support */
```

### Step 5: Export Component
Ensure the component is exported from `src/components/{domain}/index.ts` if such a barrel file exists.

## Styling Guidelines

### Use Bootstrap First
- Always prefer Bootstrap utility classes over custom CSS
- Reference: https://getbootstrap.com/docs/5.3/utilities/

### Common Bootstrap Classes
| Purpose | Classes |
|---------|---------|
| Layout | `d-flex`, `justify-content-between`, `align-items-center`, `container`, `row`, `col-*` |
| Spacing | `m-*, mt-*, mb-*, mx-*, my-*`, `p-*, pt-*, pb-*, `px-*, py-*` (0-5) |
| Typography | `text-center`, `text-start`, `text-end`, `fw-bold`, `fs-*` |
| Colors | `text-primary`, `bg-light`, `bg-white`, `border` |
| Components | `btn btn-primary`, `form-control`, `card`, `navbar`, `container` |

### When to Use Custom CSS
Only create `index.module.css` when:
- Bootstrap doesn't have a utility for the effect
- Complex animations or transitions
- Custom component-specific states

## Quality Checks
- [ ] Folder created at correct path: `src/components/{domain}/{component-name}/`
- [ ] `index.tsx` exists with Bootstrap classes
- [ ] `index.module.css` only exists if truly needed
- [ ] Props interface is defined if component accepts props
- [ ] Component is importable via `components/{domain}/{ComponentName}`

## Example Prompts
- "Create a login form" → `src/components/auth/login-form/` (uses Bootstrap form classes)
- "Create a header" → `src/components/layout/header/` (uses Bootstrap navbar)
- "Create a button" → `src/components/ui/button/` (uses Bootstrap btn classes)