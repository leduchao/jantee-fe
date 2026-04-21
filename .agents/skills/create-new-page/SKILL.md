---
name: create-new-page
description: 'Automatically create new React pages with a standardized folder structure and file organization.'
---

# Page Creation Skill

## Purpose
Automatically create new Next.js pages with a standardized folder structure and file organization.

## Trigger
When the user asks to create a new page, add a page, or make a new UI element.

## Workflow

### Step 1: Determine Page Details
- Ask the user for the page name (or infer from context)
- Ask for any specific props or functionality needed

### Step 2: Create Page Folder Structure
Create a new folder at `src/app/{page-path}/` containing:

| File | Purpose |
|------|---------|
| `page.tsx` | The React page implementation |
| `page.module.css` | Custom CSS (only when Bootstrap can't handle it) |

### Step 3: Scaffold Files

**page.tsx:**
```tsx
// filepath: src/app/{page-path}/page.tsx
interface {PageName}Props {
  // Define props here
}

export default function Page({ props }: {PageName}Props) {
  return (
    <div className="container">
      {/* Use Bootstrap classes: https://getbootstrap.com/docs/5.3/ */}
    </div>
  );
}
```

**page.module.css:**
```css
/* filepath: src/app/{page-path}/page.module.css */
/* Only create this file if Bootstrap cannot handle the styling */
```

### Step 4: Export Component
Ensure the component is exported from `src/components/index.ts` if such a barrel file exists.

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

### When to Use Custom CSS
Only create `page.module.css` when:
- Bootstrap doesn't have a utility for the effect
- Complex animations or transitions

## Quality Checks
- [ ] Folder created at correct path: `src/app/{page-path}/`
- [ ] `page.tsx` exists with Bootstrap classes
- [ ] `page.module.css` only exists if truly needed
- [ ] Props interface is defined if page accepts props

## Example Prompts
- "Create a login page" → `src/app/(auth)/login/page.tsx` (uses Bootstrap)
- "Create a dashboard page" → `src/app/dashboard/page.tsx`