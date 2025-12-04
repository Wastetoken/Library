# Design Document

## Overview

This design document outlines the architecture and implementation strategy for transforming the volumetric component library into a dual-theme system. The solution involves two parallel tracks: (1) refactoring existing components to use a "Glowing Lava Orange" color scheme while preserving volumetric design characteristics, and (2) creating a complete parallel set of "Military/Industrial" themed components with a tactical, hardware-inspired aesthetic.

The design maintains the existing component architecture (React functional components with TypeScript) and category organization while introducing theme-specific styling patterns. Both theme variants will coexist in the same component showcase, allowing side-by-side comparison.

### Design Goals

1. **Minimal Disruption**: Refactor existing components without breaking functionality or component structure
2. **Consistency**: Establish clear design systems for both Orange and Industrial themes
3. **Scalability**: Create reusable styling patterns that can be applied across all 30+ components
4. **Maintainability**: Keep theme-specific code clearly separated and well-documented
5. **Visual Distinction**: Ensure both themes are visually distinct and serve different use cases

## Architecture

### Component Structure

The application follows a standard React component architecture:

```
src/
├── components/
│   ├── [Existing Orange Components]
│   │   ├── AccordionControl.tsx
│   │   ├── ButtonControl.tsx
│   │   ├── CardPanel.tsx
│   │   └── ... (30+ components)
│   ├── [New Industrial Components]
│   │   ├── IndustrialAccordion.tsx
│   │   ├── IndustrialButton.tsx
│   │   ├── IndustrialCard.tsx
│   │   └── ... (30+ components)
│   └── ComponentWrapper.tsx (shared)
├── constants/
│   ├── styles.ts (Orange theme constants)
│   └── industrialStyles.ts (NEW: Industrial theme constants)
├── componentList.ts (component registry)
└── index.css (global styles including terminal-screen)
```

### Theme System Architecture

**Orange Theme (Refactored Existing)**
- Modify existing component files in place
- Update `constants/styles.ts` with orange color values
- Preserve volumetric design language (soft rounded corners, deep shadows, gradients)
- Maintain existing component names and file structure

**Industrial Theme (New Parallel Set)**
- Create new component files with "Industrial" prefix
- Create new `constants/industrialStyles.ts` for theme-specific constants
- Implement hardware-inspired design language (sharp corners, terminal aesthetics, tactical colors)
- Mirror existing component functionality with Industrial styling

### Component Registration

The `componentList.ts` file serves as the central registry for all components. It will be updated to include both theme variants:

```typescript
{
  name: 'Forms & Controls',
  components: [
    { name: 'Button Control', key: 'Button', component: ButtonControl },
    { name: 'Button Control (Industrial)', key: 'IndustrialButton', component: IndustrialButton },
    // ... more components
  ]
}
```

## Components and Interfaces

### Orange Theme Design System

#### Color Palette

**Primary Accent**: Glowing Lava Orange
- Base: `#FF6B00` (rgb(255, 107, 0))
- Light: `#FF8533` (for hover states)
- Dark: `#CC5500` (for active states)
- Glow: `rgba(255, 107, 0, 0.6)` (for shadow effects)

**Background Colors** (unchanged from existing)
- Base: `#0a0a0f`
- Card: `#1D1D1D`
- Inner Well: `#131313`
- Button Pill: `#3C3C3C`

**Neutral Colors** (unchanged)
- White with opacity for text
- Black with opacity for shadows
- Gray scale for secondary elements

#### Typography
- Font Family: System default (unchanged)
- Font Weights: Regular (400), Medium (500), Bold (700)
- Text Sizes: Responsive scale from text-xs to text-lg
- Letter Spacing: tracking-wide, tracking-widest for labels

#### Styling Constants (Updated)

```typescript
// constants/styles.ts (UPDATED)
export const VOLUMETRIC_ACTIVE_STYLE =
  "bg-orange-700/60 border-orange-500/30 shadow-[0_4px_12px_rgba(255,107,0,0.6),inset_0_1px_2px_rgba(255,255,255,0.1)]";

export const VOLUMETRIC_HOVER_STYLE =
  "hover:bg-orange-600/70 hover:border-orange-500/50 hover:shadow-[0_6px_16px_rgba(255,107,0,0.8),inset_0_1px_2px_rgba(255,255,255,0.2)]";

export const ORANGE_GLOW_STYLE =
  "shadow-[0_0_8px_rgba(255,107,0,0.4)]";

export const ORANGE_FOCUS_STYLE =
  "focus:shadow-[0_0_12px_rgba(255,107,0,0.6)] focus:border-orange-500/50";
```

#### Component Patterns

**Buttons**: Rounded-xl corners, orange gradient backgrounds, deep shadows with orange glow
**Inputs**: Inner well style with orange focus glow
**Cards**: Volumetric shadows with subtle orange radial gradients
**Interactive Elements**: Orange accent colors for active/selected states
**Icons**: Orange tint for primary icons (replacing indigo/purple)

### Industrial Theme Design System

#### Color Palette

**Container Colors**
- Frame Gradient: `linear-gradient(145deg, #2e3135, #1a1c1e)`
- Bezel Gradient: `linear-gradient(to bottom, #222, #111)`
- Terminal Screen: `#0a140a` (dark green-black)
- Border Highlight: `rgba(255, 255, 255, 0.1)` (top/left)
- Border Shadow: `rgba(0, 0, 0, 0.6)` (bottom/right)

**Text Colors**
- Primary (Terminal Green): `#3f3` / `text-green-400`
- Highlight (Warning Orange): `#f97316` / `text-orange-400`
- Secondary: `#D4D4C8` (light gray)
- Disabled: `#777`

**Button Gradients**
- Primary (Amber): `linear-gradient(to bottom, #B8860B, #8B4513)`
- Secondary (Olive Drab): `linear-gradient(to bottom, #464B3B, #2C3023)`
- Danger (Red): `linear-gradient(to bottom, #A52A2A, #8B0000)`
- Disabled: `#3A3A3A`

#### Typography

**Font Families**
- Labels: `font-mono` (Courier New, monospace)
- Data Readouts: `font-mono`
- All text: Monospaced for terminal aesthetic

**Text Transformations**
- Labels: `uppercase`
- Letter Spacing: `tracking-wider`, `tracking-widest`

**Text Effects**
- Terminal Green Glow: `text-shadow: 0 0 2px rgba(0,255,0,0.7), 0 0 5px rgba(0,255,0,0.7), 0 0 10px rgba(0,255,0,0.7)`
- Orange Glow: `text-shadow: 0 0 5px #f97316`

#### Styling Constants (New)

```typescript
// constants/industrialStyles.ts (NEW FILE)
export const INDUSTRIAL_FRAME_STYLE = {
  background: 'linear-gradient(145deg, #2e3135, #1a1c1e)',
  boxShadow: `
    inset 0 2px 3px rgba(255, 255, 255, 0.05),
    inset 0 -2px 5px rgba(0, 0, 0, 0.8),
    0 10px 20px rgba(0, 0, 0, 0.6),
    0 5px 10px rgba(0, 0, 0, 0.4)
  `,
  borderTop: '1px solid rgba(255, 255, 255, 0.1)',
  borderLeft: '1px solid rgba(255, 255, 255, 0.08)',
  borderRight: '1px solid rgba(0, 0, 0, 0.5)',
  borderBottom: '1px solid rgba(0, 0, 0, 0.6)',
};

export const INDUSTRIAL_BEZEL_STYLE = {
  background: 'linear-gradient(to bottom, #222, #111)',
  boxShadow: 'inset 0 3px 6px rgba(0,0,0,0.7), 0 1px 1px rgba(255,255,255,0.05)',
};

export const INDUSTRIAL_BUTTON_BASE =
  "px-6 py-3 rounded-md text-sm font-bold uppercase tracking-wider transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2 border-b-4 active:border-b-2 font-mono";

export const INDUSTRIAL_BUTTON_PRIMARY = `
  bg-gradient-to-b from-[#B8860B] to-[#8B4513] 
  text-white text-shadow-[0_1px_1px_rgba(0,0,0,0.5)]
  border-[#6B3510] active:border-t-2 active:border-[#B8860B]
  shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_2px_3px_rgba(0,0,0,0.5)]
  hover:from-[#CD950C] hover:to-[#A0522D]
`;

export const INDUSTRIAL_BUTTON_SECONDARY = `
  bg-gradient-to-b from-[#464B3B] to-[#2C3023] 
  text-[#D4D4C8] text-shadow-[0_1px_1px_rgba(0,0,0,0.7)]
  border-[#1E2119] active:border-t-2 active:border-[#464B3B]
  shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),0_2px_3px_rgba(0,0,0,0.5)]
  hover:from-[#5A614A] hover:to-[#3C4033]
`;

export const INDUSTRIAL_BUTTON_DANGER = `
  bg-gradient-to-b from-[#A52A2A] to-[#8B0000] 
  text-white text-shadow-[0_1px_1px_rgba(0,0,0,0.5)]
  border-[#5E0000] active:border-t-2 active:border-[#A52A2A]
  shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_2px_3px_rgba(0,0,0,0.5)]
  hover:from-[#B22222] hover:to-[#A52A2A]
`;

export const INDUSTRIAL_TEXT_PRIMARY = "text-green-400 glowing-text";
export const INDUSTRIAL_TEXT_HIGHLIGHT = "text-orange-400";
export const INDUSTRIAL_CONTAINER = "rounded-lg bg-gradient-to-b from-[#2e3135] to-[#1a1c1e]";
```

#### Component Patterns

**Containers**: Sharp corners (rounded-lg/md), dark gray gradients, multi-layered borders, deep inset shadows
**Buttons**: Tactile 3D effect with border-b-4, gradient backgrounds, active state compression
**Text**: Uppercase monospaced labels, glowing terminal green for primary content
**Inputs**: Bezel-style frames with terminal screen backgrounds
**Data Displays**: Monospaced readouts with terminal green, critical values in orange
**Interactive Elements**: Amber/olive/red color coding for action hierarchy

### Component Wrapper Integration

Both themes will use the existing `ComponentWrapper` component for consistent showcase presentation. The wrapper provides:
- Title and description display
- Consistent spacing and layout
- Max-width constraints
- Dark background context

No modifications needed to ComponentWrapper itself.

## Data Models

### Component Registry Model

```typescript
interface ComponentDefinition {
  name: string;           // Display name (e.g., "Button Control (Industrial)")
  key: string;            // Unique identifier (e.g., "IndustrialButton")
  component: React.FC;    // Component reference
}

interface ComponentCategory {
  name: string;                    // Category name
  icon: LucideIcon;               // Category icon
  components: ComponentDefinition[]; // Array of components
}
```

### Theme Configuration Model

```typescript
interface ThemeColors {
  primary: string;
  primaryHover: string;
  primaryActive: string;
  primaryGlow: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
}

interface ThemeStyles {
  borderRadius: 'rounded-xl' | 'rounded-lg' | 'rounded-md';
  fontFamily: 'default' | 'mono';
  textTransform: 'none' | 'uppercase';
  shadowStyle: 'volumetric' | 'industrial';
}
```

## Error Handling

### Component Rendering Errors

**Strategy**: Graceful degradation with error boundaries
- Each component should handle its own state errors
- Invalid props should fall back to default values
- Missing icons should render without breaking layout

### Theme Application Errors

**Strategy**: Fallback to base styles
- If theme constants are undefined, use inline fallback values
- CSS class application failures should not break component functionality
- Missing color values should default to neutral grays

### Import Errors

**Strategy**: Clear error messages during development
- TypeScript will catch missing component imports at compile time
- Component registry will validate all component references
- Console warnings for missing theme constants

## Testing Strategy

### Visual Regression Testing

**Approach**: Manual visual inspection in showcase
- Compare Orange components against original purple/cyan versions
- Verify Industrial components match MilCardPanel/MilButtonControl aesthetic
- Check side-by-side display in all three categories
- Test responsive behavior at different viewport sizes

### Functional Testing

**Approach**: Interactive testing in browser
- Verify all interactive components maintain functionality (buttons click, inputs accept text, etc.)
- Test state management (accordion open/close, tab switching, modal display)
- Verify hover, focus, and active states for both themes
- Test keyboard navigation and accessibility

### Theme Consistency Testing

**Approach**: Systematic review checklist
- **Orange Theme**: Verify all purple/cyan/indigo references replaced with orange
- **Industrial Theme**: Verify all components use terminal green, amber buttons, monospaced fonts
- Check color contrast ratios for accessibility
- Verify consistent spacing and sizing across theme variants

### Cross-Component Integration Testing

**Approach**: Test component combinations
- Verify components work together (e.g., buttons in modals, inputs in cards)
- Test theme mixing (Orange and Industrial components on same page)
- Verify ComponentWrapper works with both themes
- Test component list rendering and navigation

### Browser Compatibility Testing

**Approach**: Test in major browsers
- Chrome/Edge (Chromium)
- Firefox
- Safari
- Verify CSS gradient support
- Test shadow rendering
- Verify custom font rendering (monospace for Industrial)

## Implementation Phases

### Phase 1: Orange Theme Refactoring
1. Update `constants/styles.ts` with orange color values
2. Refactor existing components to use orange accents
3. Replace all indigo/purple/cyan color references
4. Test visual consistency across all components

### Phase 2: Industrial Theme Foundation
1. Create `constants/industrialStyles.ts`
2. Document Industrial design patterns
3. Create first Industrial component (IndustrialButton) as reference
4. Validate against MilButtonControl aesthetic

### Phase 3: Industrial Component Creation
1. Create Industrial variants for Forms & Controls category (10 components)
2. Create Industrial variants for Layout & Navigation category (10 components)
3. Create Industrial variants for Feedback & Utility category (14 components)
4. Ensure consistent styling across all Industrial components

### Phase 4: Integration and Display
1. Update `componentList.ts` to register all Industrial components
2. Add "(Industrial)" suffix to component names
3. Verify side-by-side display in showcase
4. Test navigation and component switching

### Phase 5: Polish and Validation
1. Visual consistency review
2. Functional testing of all components
3. Accessibility audit
4. Performance optimization
5. Documentation updates

## Design Decisions and Rationales

### Decision 1: In-Place Refactoring vs. New Files for Orange Theme

**Decision**: Refactor existing component files in place
**Rationale**: 
- Minimizes file proliferation
- Maintains existing import paths
- Orange theme is the "primary" theme replacing purple/cyan
- Reduces maintenance burden

### Decision 2: Separate Constants File for Industrial Theme

**Decision**: Create new `industrialStyles.ts` instead of adding to existing `styles.ts`
**Rationale**:
- Clear separation of concerns
- Prevents constant naming conflicts
- Makes Industrial theme self-contained
- Easier to maintain and update independently

### Decision 3: Component Naming Convention

**Decision**: Use "Industrial" prefix for all Industrial components
**Rationale**:
- Clear, descriptive naming
- Consistent with existing "Mil" prefix pattern
- Easy to search and filter
- Avoids confusion with Orange variants

### Decision 4: Shared ComponentWrapper

**Decision**: Use existing ComponentWrapper for both themes
**Rationale**:
- Maintains consistent showcase presentation
- Reduces code duplication
- ComponentWrapper is theme-agnostic
- Simplifies maintenance

### Decision 5: CSS-in-JS for Industrial Frame Styles

**Decision**: Use inline style objects for complex Industrial frame effects
**Rationale**:
- Complex multi-layered shadows difficult to express in Tailwind
- Matches existing MilCardPanel pattern
- Provides precise control over gradients and borders
- Easier to maintain complex style objects

### Decision 6: Global CSS for Terminal Effects

**Decision**: Keep terminal-screen and glowing-text in global CSS
**Rationale**:
- Effects are reused across multiple Industrial components
- Pseudo-elements (::before, ::after) require CSS
- Animation keyframes need global scope
- Matches existing implementation pattern

### Decision 7: Side-by-Side Display Strategy

**Decision**: Interleave Orange and Industrial components in same category
**Rationale**:
- Enables direct comparison
- Maintains category organization
- Provides clear visual distinction
- Supports user choice between themes

### Decision 8: Preserve Existing Functionality

**Decision**: Industrial components mirror Orange component functionality exactly
**Rationale**:
- Ensures feature parity
- Simplifies testing
- Meets user expectations
- Reduces implementation complexity
