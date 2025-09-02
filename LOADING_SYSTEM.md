# Treez Enterprise Loading System

A comprehensive loading system designed to provide smooth, branded loading experiences throughout the Treez Enterprise website.

## Features

### 🎨 Beautiful Loading Page
- **Branded Design**: Features the Treez Enterprise logo with elegant animations
- **Progress Bar**: Real-time loading progress with smooth animations
- **Animated Elements**: Floating particles, rotating backgrounds, and smooth transitions
- **Responsive**: Works perfectly on all device sizes

### 🔄 Multiple Loading Components
- **Full Page Loading**: Complete screen loading with branding
- **Loading Spinner**: Compact spinner for inline loading states
- **Skeleton Loaders**: Placeholder content for better perceived performance
- **Page Transitions**: Smooth transitions between loading and content states

### ⚡ Performance Optimized
- **Minimum Loading Time**: Ensures consistent UX with configurable minimum loading duration
- **Smooth Transitions**: CSS-based animations for optimal performance
- **Reduced Motion Support**: Respects user accessibility preferences

## Components

### LoadingPage
The main full-screen loading component with Treez Enterprise branding.

```tsx
import { LoadingPage } from "@/components/loading-page"

<LoadingPage 
  message="Loading your experience..." 
  showProgress={true} 
/>
```

### LoadingSpinner
Compact spinner for inline loading states.

```tsx
import { LoadingSpinner } from "@/components/loading-page"

<LoadingSpinner size="md" className="ml-2" />
```

### SkeletonLoader
Placeholder content for better perceived performance.

```tsx
import { SkeletonLoader } from "@/components/loading-page"

<SkeletonLoader className="h-4 w-32" />
```

### PageLoadingWrapper
Wraps entire pages with loading functionality.

```tsx
import { PageLoadingWrapper } from "@/components/page-loading-wrapper"

<PageLoadingWrapper loadingMessage="Welcome to Treez Enterprise...">
  <YourPageContent />
</PageLoadingWrapper>
```

## Usage Examples

### Basic Page Loading
```tsx
export default function MyPage() {
  return (
    <PageLoadingWrapper loadingMessage="Loading page...">
      <main>
        {/* Your page content */}
      </main>
    </PageLoadingWrapper>
  )
}
```

### Dynamic Component Loading
```tsx
const DynamicComponent = dynamic(() => import("./MyComponent"), {
  loading: () => <LoadingSpinner size="lg" />
})
```

### Manual Loading Control
```tsx
import { usePageLoading } from "@/components/page-loading-wrapper"

function MyComponent() {
  const { isLoading, startLoading, stopLoading } = usePageLoading()
  
  const handleAction = async () => {
    startLoading("Processing...")
    await someAsyncOperation()
    stopLoading()
  }
  
  return (
    <div>
      {isLoading && <LoadingSpinner />}
      <button onClick={handleAction}>Do Something</button>
    </div>
  )
}
```

## Customization

### Loading Messages
Customize loading messages for different contexts:
- "Welcome to Treez Enterprise..."
- "Loading your dashboard..."
- "Preparing your experience..."
- "Almost ready..."

### Animation Timing
Adjust animation durations in `styles/animations.css`:
```css
.animate-fade-in-up {
  animation: fadeInUp 0.6s ease-out forwards;
}
```

### Brand Colors
Loading components use the emerald color scheme defined in your CSS variables:
- Primary: `#059669` (emerald-600)
- Secondary: `#10b981` (emerald-500)
- Background: `#ffffff` (white)

## Integration Points

### App Router
- `app/loading.tsx`: Global loading component for Next.js app router
- `app/page.tsx`: Main page with PageLoadingWrapper

### Dynamic Components
- `components/dynamic-wrapper.tsx`: Enhanced loading states for dynamic imports
- Navbar and Footer: Improved skeleton loading states

### Development
- `app/loading-demo/page.tsx`: Demo page showcasing all loading components
- Available only in development mode via navigation

## Best Practices

1. **Consistent Timing**: Use minimum loading times to prevent flashy loading states
2. **Meaningful Messages**: Provide context-specific loading messages
3. **Progressive Loading**: Show skeleton loaders for better perceived performance
4. **Accessibility**: Respect reduced motion preferences
5. **Mobile Optimization**: Ensure loading states work well on all devices

## Browser Support

- Modern browsers with CSS Grid and Flexbox support
- Graceful degradation for older browsers
- Mobile-first responsive design

## Performance

- CSS-based animations for optimal performance
- Minimal JavaScript for loading logic
- Efficient re-renders with React hooks
- Optimized bundle size with tree-shaking

---

*Built with ❤️ for Treez Enterprise*
