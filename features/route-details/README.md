# Route Details

Route details owns the first vertical slice of the guidebook experience:

- route detail domain types
- route detail data access contracts
- sample data for layout and interaction work
- React Native route detail screen and view components
- loading, not-found, and error states for a specific route

The sample route is placeholder content. Replace it with verified guidebook data before publishing.

```tsx
import { RouteDetailScreen } from '@/features/route-details';

export function Screen() {
  return <RouteDetailScreen routeId="sample-blue-mountains-route" />;
}
```
