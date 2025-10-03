# Early Access Component

A reusable, customizable early access component that automatically adapts its content based on the current page route.

## Features

- **Automatic Content**: Content is automatically loaded based on the current page route
- **Fully Customizable**: All content can be overridden via props
- **Multiple Variants**: Supports default, gradient, and minimal styling variants
- **Responsive Design**: Built with Tailwind CSS for mobile-first design
- **TypeScript Support**: Fully typed with TypeScript interfaces

## Usage

### Basic Usage (Automatic Content)

```tsx
import EarlyAccess from '@/components/early-access';

// Content will be automatically loaded based on current route
<EarlyAccess />
```

### Custom Content

```tsx
<EarlyAccess 
  title="Custom Title"
  subtitle="Custom subtitle text"
  primaryButtonText="Custom Button"
  variant="gradient"
/>
```

### With Event Handlers

```tsx
<EarlyAccess 
  onPrimaryClick={() => handleSignup()}
  onSecondaryClick={() => handleLearnMore()}
  submitted={isSubmitted}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | Route-based | Custom title text |
| `subtitle` | `string` | Route-based | Custom subtitle text |
| `disclaimer` | `string` | Route-based | Custom disclaimer text |
| `primaryButtonText` | `string` | Route-based | Primary button text |
| `secondaryButtonText` | `string` | Route-based | Secondary button text |
| `showSecondaryButton` | `boolean` | `true` | Whether to show secondary button |
| `variant` | `'default' \| 'gradient' \| 'minimal'` | `'default'` | Styling variant |
| `className` | `string` | `''` | Additional CSS classes |
| `onPrimaryClick` | `() => void` | - | Primary button click handler |
| `onSecondaryClick` | `() => void` | - | Secondary button click handler |
| `submitted` | `boolean` | `false` | Whether form is submitted |
| `showIcon` | `boolean` | `true` | Whether to show lightning icon |
| `showIconOnLargeScreens` | `boolean` | `true` | Whether to show lightning icon on large screens (lg and above) |
| `showBackground` | `boolean` | `true` | Whether to show background shapes |
| `minHeight` | `string` | `'min-h-[400px]'` | Minimum height CSS class |

## Variants

### Default
- Blue background (`bg-royalBlue`)
- White buttons with blue text
- Full icon and background

### Gradient
- Blue to indigo gradient background
- White buttons with blue text
- Full icon and background

### Minimal
- Transparent background
- Blue buttons with white text
- Full icon and background

## Content Data

Content is automatically loaded from `src/data/early-access-data.json` based on the current route. The component will:

1. Get the current route using `window.location.pathname`
2. Look up content in the JSON file
3. Fall back to default content if route not found
4. Allow props to override any content

## Examples

### Tools Page
```tsx
// Automatically gets:
// - Title: "Get Early Access to Our Tools"
// - Subtitle: "Be among the first to experience our construction tools..."
// - Button: "Join Early Access"
```

### Privacy Policy Page
```tsx
// Automatically gets:
// - Title: "Stay Updated on Privacy & Security"
// - Subtitle: "Join our early access program to get the latest privacy features..."
// - Button: "Get Early Access"
// - Lightning icon hidden on large screens, visible on mobile
<EarlyAccess showIconOnLargeScreens={false} />
```

### Terms of Service Page
```tsx
// Automatically gets:
// - Title: "Stay Updated on Legal Terms & Updates"
// - Subtitle: "Join our early access program to get the latest terms updates..."
// - Button: "Get Early Access"
// - Lightning icon hidden on large screens, visible on mobile
<EarlyAccess showIconOnLargeScreens={false} />
```

## Migration

To migrate from the old early access component:

1. Replace import:
   ```tsx
   // Old
   import EarlyAccess from '@/sections/home-new/early-access';
   
   // New
   import EarlyAccess from '@/components/early-access';
   ```

2. Remove any hardcoded content (optional):
   ```tsx
   // Old
   <EarlyAccess />
   
   // New (same usage, but now dynamic)
   <EarlyAccess />
   ```

3. Customize if needed:
   ```tsx
   <EarlyAccess 
     variant="gradient"
     onPrimaryClick={handleSignup}
   />
   ```
