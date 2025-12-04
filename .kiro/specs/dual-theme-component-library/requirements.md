# Requirements Document

## Introduction

This feature transforms the existing volumetric component library to support dual theming: a refactored "Glowing Lava Orange" theme for existing components and a new "Military/Industrial" theme with a complete parallel set of components. Both theme variants will be displayed side-by-side in the component showcase, allowing users to compare and select between the vibrant orange aesthetic and the tactical, hardware-inspired industrial design.

## Glossary

- **Component Library**: The React-based UI component showcase application that displays reusable UI components organized by category
- **Volumetric Design**: The existing 3D-effect design language featuring depth, shadows, and gradients to create physical realism
- **Glowing Lava Orange Theme**: The new primary color scheme replacing purple/cyan/indigo accents with orange (#FF6B00 range) while maintaining volumetric effects
- **Military/Industrial Theme**: A tactical, hardware-inspired design language based on MilCardPanel and MilButtonControl featuring dark grays, terminal green, amber buttons, and monospaced typography
- **Theme Variant**: A distinct visual implementation of a component following either the Orange or Industrial design language
- **Component Category**: A grouping of related components (Forms & Controls, Layout & Navigation, Feedback & Utility)
- **Reference Components**: MilCardPanel.tsx and MilButtonControl.tsx that define the Industrial theme's design language
- **Terminal Green**: The glowing green color (text-green-400) used for primary text in Industrial theme
- **Amber Gradient**: The yellow-brown gradient (#B8860B to #8B4513) used for primary Industrial buttons

## Requirements

### Requirement 1

**User Story:** As a UI designer, I want all existing volumetric components to use a "Glowing Lava Orange" accent color instead of purple/cyan/indigo, so that the component library has a cohesive warm color palette

#### Acceptance Criteria

1. WHEN the Component Library renders, THE Component Library SHALL display all existing components with orange accent colors replacing all purple, cyan, and indigo color references
2. THE Component Library SHALL preserve the volumetric design characteristics including shadows, gradients, borders, and depth effects when applying the orange theme
3. THE Component Library SHALL update the VOLUMETRIC_ACTIVE_STYLE and VOLUMETRIC_HOVER_STYLE constants to use orange color values in the range of #FF6B00 with appropriate opacity and glow effects
4. THE Component Library SHALL maintain all existing component functionality and interactivity when the orange theme is applied
5. THE Component Library SHALL update button labels and text content as specified by the user during implementation

### Requirement 2

**User Story:** As a developer, I want to extract the precise design language from MilCardPanel.tsx and MilButtonControl.tsx, so that I can create consistent Industrial theme components

#### Acceptance Criteria

1. THE Component Library SHALL document the Industrial theme color palette including dark gray backgrounds (#2e3135 to #1a1c1e), terminal green (text-green-400), and highlight orange (text-orange-400)
2. THE Component Library SHALL document the Industrial theme button gradients including amber primary (#B8860B to #8B4513), olive drab secondary (#464B3B to #2C3023), and red danger (#A52A2A to #8B0000)
3. THE Component Library SHALL document the Industrial theme styling patterns including sharp corners (rounded-lg, rounded-md), complex inset shadows, multi-layered borders, and uppercase monospaced typography
4. THE Component Library SHALL document the Industrial theme terminal screen effect including background gradients, bezel styling, and glowing text effects
5. THE Component Library SHALL use the documented design language consistently across all new Industrial components

### Requirement 3

**User Story:** As a UI designer, I want a complete set of Industrial/Military themed components parallel to the existing orange components, so that I can choose between two distinct visual styles

#### Acceptance Criteria

1. THE Component Library SHALL create Industrial theme variants for all components in the Forms & Controls category including buttons, inputs, dropdowns, switches, checkboxes, radio groups, sliders, file uploaders, and calendar pickers
2. THE Component Library SHALL create Industrial theme variants for all components in the Layout & Navigation category including cards, tabs, pagination, breadcrumbs, segmented controls, accordions, steppers, tree views, and search bars
3. THE Component Library SHALL create Industrial theme variants for all components in the Feedback & Utility category including progress bars, loaders, tooltips, toasts, alerts, modals, avatars, tags, badges, dividers, tables, status boards, notification bells, and avatar groups
4. THE Component Library SHALL name all Industrial components with the "Industrial" prefix (e.g., IndustrialAccordion.tsx, IndustrialCard.tsx)
5. THE Component Library SHALL implement Industrial components with dark gradient gray backgrounds, sharp corners, complex shadows, terminal green primary text, amber gradient primary buttons, olive drab secondary buttons, red danger buttons, and uppercase monospaced typography

### Requirement 4

**User Story:** As a user of the component library, I want to see both Orange and Industrial theme components displayed side-by-side in their respective categories, so that I can compare and evaluate both design languages

#### Acceptance Criteria

1. THE Component Library SHALL display both Orange and Industrial variants of each component within the same category section
2. THE Component Library SHALL update the componentList.ts configuration to include all Industrial components alongside their Orange counterparts
3. THE Component Library SHALL label Industrial components with "(Industrial)" suffix in the component name display (e.g., "Button Control (Industrial)")
4. THE Component Library SHALL maintain the existing three-category organization (Forms & Controls, Layout & Navigation, Feedback & Utility) when displaying both theme variants
5. THE Component Library SHALL render both theme variants with equal visual prominence in the showcase interface

### Requirement 5

**User Story:** As a developer, I want the Industrial theme to use consistent typography and text styling, so that all Industrial components have a cohesive utilitarian machine-interface aesthetic

#### Acceptance Criteria

1. WHEN an Industrial component renders text labels, THE Component Library SHALL apply uppercase transformation to all label text
2. WHEN an Industrial component renders data or readout values, THE Component Library SHALL use monospaced font (font-mono) for terminal-like display
3. WHEN an Industrial component renders primary text or icons, THE Component Library SHALL apply terminal green color (text-green-400) with text-shadow glow effect
4. WHEN an Industrial component renders critical or warning information, THE Component Library SHALL apply highlight orange color (text-orange-400) with text-shadow glow effect
5. THE Component Library SHALL use tracking-widest letter spacing for uppercase labels in Industrial components to enhance readability

### Requirement 6

**User Story:** As a developer, I want Industrial components to use consistent container and border styling, so that all components appear as physical hardware panels

#### Acceptance Criteria

1. WHEN an Industrial component renders a container, THE Component Library SHALL apply dark gradient gray background (linear-gradient from #2e3135 to #1a1c1e)
2. WHEN an Industrial component renders a container, THE Component Library SHALL apply multi-layered box shadows including inset highlights and deep outer shadows
3. WHEN an Industrial component renders a container, THE Component Library SHALL apply sharp corner radius (rounded-lg or rounded-md) instead of the soft rounded-xl used in Orange theme
4. WHEN an Industrial component renders borders, THE Component Library SHALL apply multi-layered borders with light top-left edges and dark bottom-right edges to simulate depth
5. WHEN an Industrial component renders an inner content area, THE Component Library SHALL apply bezel-style inset shadows and darker background gradients

### Requirement 7

**User Story:** As a developer maintaining the component library, I want clear separation between Orange and Industrial component files, so that I can easily locate and modify theme-specific implementations

#### Acceptance Criteria

1. THE Component Library SHALL maintain all existing component files (AccordionControl.tsx, ButtonControl.tsx, etc.) for the Orange theme without renaming
2. THE Component Library SHALL create new component files with "Industrial" prefix for all Industrial theme variants
3. THE Component Library SHALL store all component files in the src/components directory regardless of theme
4. THE Component Library SHALL import and register both Orange and Industrial components in componentList.ts
5. THE Component Library SHALL maintain consistent file naming conventions where Industrial components mirror Orange component names with "Industrial" prefix
