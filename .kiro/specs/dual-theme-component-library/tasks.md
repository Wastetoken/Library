# Implementation Plan

## Overview

This implementation plan breaks down the dual-theme component library feature into discrete, actionable coding tasks. Each task builds incrementally on previous work, starting with theme foundation, then refactoring existing components to Orange theme, creating Industrial theme components, and finally integrating both themes in the showcase.

---

## Tasks

- [x] 1. Update Orange theme constants and refactor existing components





  - Update `constants/styles.ts` with Glowing Lava Orange color values for VOLUMETRIC_ACTIVE_STYLE, VOLUMETRIC_HOVER_STYLE, and add new ORANGE_GLOW_STYLE and ORANGE_FOCUS_STYLE constants
  - Refactor all existing components to replace indigo/purple/cyan color references with orange equivalents (text-indigo-400 → text-orange-400, etc.)
  - Update button labels and text content as needed for clarity
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_

- [ ] 2. Create Industrial theme foundation



  - [ ] 2.1 Create industrialStyles.ts constants file

    - Write `constants/industrialStyles.ts` with all Industrial theme constants including INDUSTRIAL_FRAME_STYLE, INDUSTRIAL_BEZEL_STYLE, button styles, text styles, and container styles
    - Export all constants for use in Industrial components
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

  - [ ] 2.2 Create first Industrial component as reference

    - Implement `IndustrialButton.tsx` using the Industrial design language extracted from MilButtonControl
    - Apply INDUSTRIAL_BUTTON_BASE, PRIMARY, SECONDARY, and DANGER styles
    - Use uppercase monospaced typography and proper button gradients
    - _Requirements: 3.4, 3.5, 5.1, 5.2, 5.3, 5.4, 5.5_

- [ ] 3. Create Industrial Forms & Controls components
  - [ ] 3.1 Implement IndustrialInput.tsx
    - Create input field with bezel-style frame and terminal screen background
    - Apply terminal green text with glow effect for input content
    - Implement focus states with orange highlight for critical validation
    - Use monospaced font for input text
    - _Requirements: 3.1, 3.5, 5.2, 5.3, 5.4, 6.1, 6.2, 6.3, 6.4, 6.5_

  - [ ] 3.2 Implement IndustrialDropdown.tsx
    - Create dropdown with dark gray gradient container and sharp corners
    - Use terminal green for selected option text
    - Apply multi-layered borders and inset shadows
    - Use uppercase labels with monospaced font
    - _Requirements: 3.1, 3.5, 5.1, 5.2, 5.3, 6.1, 6.2, 6.3, 6.4_

  - [ ] 3.3 Implement IndustrialSwitch.tsx
    - Create toggle switch with industrial hardware aesthetic
    - Use amber gradient for active state, olive drab for inactive
    - Apply sharp corners and tactile shadow effects
    - Use uppercase monospaced labels
    - _Requirements: 3.1, 3.5, 5.1, 5.2, 5.5, 6.1, 6.2, 6.3_

  - [ ] 3.4 Implement IndustrialCheckbox.tsx
    - Create checkbox with frame-style border and bezel effect
    - Use terminal green checkmark with glow effect when checked
    - Apply dark gray gradient background
    - Use uppercase monospaced labels
    - _Requirements: 3.1, 3.5, 5.1, 5.2, 5.3, 6.1, 6.2, 6.3, 6.4_

  - [ ] 3.5 Implement IndustrialRadioGroup.tsx
    - Create radio group with industrial panel styling
    - Use terminal green for selected radio indicator
    - Apply frame-style containers with multi-layered borders
    - Use uppercase monospaced labels for options
    - _Requirements: 3.1, 3.5, 5.1, 5.2, 5.3, 6.1, 6.2, 6.3, 6.4_

  - [ ] 3.6 Implement IndustrialSlider.tsx
    - Create slider with hardware-inspired track and thumb
    - Use amber gradient for thumb, dark gray for track
    - Display value in monospaced terminal green text
    - Apply sharp corners and tactical styling
    - _Requirements: 3.1, 3.5, 5.2, 5.3, 6.1, 6.2, 6.3_

  - [ ] 3.7 Implement IndustrialFileUploader.tsx
    - Create file upload area with frame and bezel styling
    - Use terminal green for file names and upload status
    - Apply amber gradient button for upload action
    - Use uppercase monospaced labels and file information
    - _Requirements: 3.1, 3.5, 5.1, 5.2, 5.3, 6.1, 6.2, 6.3, 6.4, 6.5_

  - [ ] 3.8 Implement IndustrialCalendar.tsx
    - Create calendar picker with industrial panel design
    - Use terminal green for selected date, orange for current date
    - Apply dark gray gradient background with sharp corners
    - Use monospaced font for date numbers and month labels
    - _Requirements: 3.1, 3.5, 5.2, 5.3, 5.4, 6.1, 6.2, 6.3, 6.4_

- [ ] 4. Create Industrial Layout & Navigation components
  - [ ] 4.1 Implement IndustrialCard.tsx
    - Create card component matching MilCardPanel design language
    - Apply INDUSTRIAL_FRAME_STYLE and INDUSTRIAL_BEZEL_STYLE
    - Use terminal-screen class for inner content area
    - Display data readouts with terminal green and orange highlight
    - _Requirements: 3.2, 3.5, 5.2, 5.3, 5.4, 6.1, 6.2, 6.3, 6.4, 6.5_

  - [ ] 4.2 Implement IndustrialTab.tsx
    - Create tab control with industrial button styling
    - Use amber gradient for active tab, olive drab for inactive
    - Apply uppercase monospaced labels with tracking-widest
    - Implement sharp corners and border-b-4 for active state
    - _Requirements: 3.2, 3.5, 5.1, 5.2, 5.5, 6.1, 6.2, 6.3_

  - [ ] 4.3 Implement IndustrialPagination.tsx
    - Create pagination controls with industrial button styling
    - Use amber gradient for current page, olive drab for other pages
    - Display page numbers in monospaced terminal green
    - Apply tactical button styling with sharp corners
    - _Requirements: 3.2, 3.5, 5.1, 5.2, 6.1, 6.2, 6.3_

  - [ ] 4.4 Implement IndustrialBreadcrumbs.tsx
    - Create breadcrumb navigation with terminal green text
    - Use monospaced font for path segments
    - Apply uppercase transformation to labels
    - Use orange highlight for current page
    - _Requirements: 3.2, 3.5, 5.1, 5.2, 5.3, 5.4, 6.1_

  - [ ] 4.5 Implement IndustrialSegmentedControl.tsx
    - Create segmented control with industrial button group styling
    - Use amber gradient for selected segment, olive drab for unselected
    - Apply border-b-4 effect and sharp corners
    - Use uppercase monospaced labels
    - _Requirements: 3.2, 3.5, 5.1, 5.2, 5.5, 6.1, 6.2, 6.3_

  - [ ] 4.6 Implement IndustrialAccordion.tsx
    - Create accordion with frame-style containers
    - Use amber gradient for expanded header, olive drab for collapsed
    - Display content in bezel-style inner panel with terminal green text
    - Use uppercase monospaced labels for section titles
    - _Requirements: 3.2, 3.5, 5.1, 5.2, 5.3, 6.1, 6.2, 6.3, 6.4, 6.5_

  - [ ] 4.7 Implement IndustrialStepper.tsx
    - Create stepper with industrial panel styling for each step
    - Use terminal green for completed steps, amber for current step
    - Apply frame and bezel styling to step containers
    - Use monospaced uppercase labels for step titles
    - _Requirements: 3.2, 3.5, 5.1, 5.2, 5.3, 5.4, 6.1, 6.2, 6.3, 6.4_

  - [ ] 4.8 Implement IndustrialTreeView.tsx
    - Create tree view with terminal green text and icons
    - Use monospaced font for tree node labels
    - Apply dark gray gradient background for containers
    - Use orange highlight for selected nodes
    - _Requirements: 3.2, 3.5, 5.2, 5.3, 5.4, 6.1, 6.2_

  - [ ] 4.9 Implement IndustrialSearchBar.tsx
    - Create search bar with bezel-style input frame
    - Use terminal green for search text and results
    - Apply amber gradient button for search action
    - Use monospaced font for input and results
    - _Requirements: 3.2, 3.5, 5.2, 5.3, 6.1, 6.2, 6.3, 6.4, 6.5_

- [ ] 5. Create Industrial Feedback & Utility components (Part 1)
  - [ ] 5.1 Implement IndustrialProgressBar.tsx
    - Create progress bar with dark gray track and amber fill
    - Display percentage in monospaced terminal green text
    - Apply frame-style container with multi-layered borders
    - Use sharp corners for industrial aesthetic
    - _Requirements: 3.3, 3.5, 5.2, 5.3, 6.1, 6.2, 6.3_

  - [ ] 5.2 Implement IndustrialLoader.tsx
    - Create loading spinner with terminal green animation
    - Use monospaced uppercase "LOADING..." text
    - Apply dark gray gradient background container
    - Implement hardware-inspired rotation animation
    - _Requirements: 3.3, 3.5, 5.1, 5.2, 5.3, 6.1, 6.2_

  - [ ] 5.3 Implement IndustrialTooltip.tsx
    - Create tooltip with frame and bezel styling
    - Use terminal green text with glow effect
    - Apply dark gray gradient background with sharp corners
    - Use monospaced font for tooltip content
    - _Requirements: 3.3, 3.5, 5.2, 5.3, 6.1, 6.2, 6.3, 6.4_

  - [ ] 5.4 Implement IndustrialToast.tsx
    - Create toast notification with industrial panel styling
    - Use terminal green for info, orange for warnings, red gradient for errors
    - Apply frame-style container with multi-layered shadows
    - Use uppercase monospaced labels for notification type
    - _Requirements: 3.3, 3.5, 5.1, 5.2, 5.3, 5.4, 6.1, 6.2, 6.3, 6.4_

  - [ ] 5.5 Implement IndustrialAlert.tsx
    - Create alert component with frame and bezel styling
    - Use terminal green for info alerts, orange for warnings, red gradient for danger
    - Apply dark gray gradient background with sharp corners
    - Use monospaced uppercase labels and content text
    - _Requirements: 3.3, 3.5, 5.1, 5.2, 5.3, 5.4, 6.1, 6.2, 6.3, 6.4_

  - [ ] 5.6 Implement IndustrialModal.tsx
    - Create modal dialog with industrial frame styling
    - Use terminal-screen class for modal content area
    - Apply amber gradient for primary action button, olive drab for secondary
    - Use uppercase monospaced labels for title and buttons
    - _Requirements: 3.3, 3.5, 5.1, 5.2, 5.3, 6.1, 6.2, 6.3, 6.4, 6.5_

  - [ ] 5.7 Implement IndustrialAvatar.tsx
    - Create avatar with frame-style border and dark gray background
    - Use terminal green for initials text
    - Apply multi-layered borders for depth effect
    - Use monospaced font for initials
    - _Requirements: 3.3, 3.5, 5.2, 6.1, 6.2, 6.3, 6.4_

- [ ] 6. Create Industrial Feedback & Utility components (Part 2)
  - [ ] 6.1 Implement IndustrialTag.tsx
    - Create tag/pill with dark gray gradient background
    - Use terminal green text with sharp rounded-md corners
    - Apply subtle border and shadow effects
    - Use uppercase monospaced labels
    - _Requirements: 3.3, 3.5, 5.1, 5.2, 6.1, 6.2, 6.3_

  - [ ] 6.2 Implement IndustrialBadge.tsx
    - Create status badge with color-coded backgrounds (green/orange/red)
    - Use monospaced uppercase text for status labels
    - Apply sharp corners and tactical styling
    - Implement glow effects for active statuses
    - _Requirements: 3.3, 3.5, 5.1, 5.2, 5.3, 5.4, 6.1, 6.2, 6.3_

  - [ ] 6.3 Implement IndustrialDivider.tsx
    - Create section divider with multi-layered border effect
    - Use dark gray gradient with highlight and shadow borders
    - Apply sharp geometric styling
    - Optional terminal green label text in monospaced font
    - _Requirements: 3.3, 3.5, 5.2, 6.1, 6.2, 6.3, 6.4_

  - [ ] 6.4 Implement IndustrialTable.tsx
    - Create data table with frame-style container
    - Use terminal green for header text, regular green for data cells
    - Apply bezel-style borders between rows
    - Use monospaced font for all table content
    - _Requirements: 3.3, 3.5, 5.2, 5.3, 6.1, 6.2, 6.3, 6.4, 6.5_

  - [ ] 6.5 Implement IndustrialStatusBoard.tsx
    - Create status board with multiple terminal-screen panels
    - Display metrics in terminal green with orange highlights for critical values
    - Apply frame and bezel styling to each panel
    - Use monospaced uppercase labels for metric names
    - _Requirements: 3.3, 3.5, 5.1, 5.2, 5.3, 5.4, 6.1, 6.2, 6.3, 6.4, 6.5_

  - [ ] 6.6 Implement IndustrialNotificationBell.tsx
    - Create notification bell icon with terminal green color
    - Use red gradient badge for notification count
    - Apply glow effect to icon when notifications present
    - Display count in monospaced font
    - _Requirements: 3.3, 3.5, 5.2, 5.3, 5.4, 6.1, 6.2_

  - [ ] 6.7 Implement IndustrialAvatarGroup.tsx
    - Create avatar group with frame-style borders
    - Use terminal green for initials in each avatar
    - Apply dark gray gradient backgrounds
    - Use monospaced font for all text
    - _Requirements: 3.3, 3.5, 5.2, 6.1, 6.2, 6.3, 6.4_

- [ ] 7. Update component registry and integrate both themes
  - [ ] 7.1 Update componentList.ts with Industrial components
    - Import all Industrial components at the top of the file
    - Add Industrial component entries to each category array with "(Industrial)" suffix in display names
    - Ensure Orange and Industrial variants are listed adjacently for easy comparison
    - Verify all 30+ Industrial components are registered
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 7.1, 7.2, 7.3, 7.4, 7.5_

  - [ ] 7.2 Verify side-by-side display in showcase
    - Test that both Orange and Industrial components render correctly in all three categories
    - Verify component labels clearly distinguish between themes
    - Check that navigation and component switching works properly
    - Ensure visual layout accommodates both theme variants
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

- [ ] 8. Final validation and polish
  - [ ] 8.1 Visual consistency review
    - Review all Orange components to ensure complete purple/cyan/indigo removal
    - Review all Industrial components to ensure consistent use of terminal green, amber buttons, and monospaced fonts
    - Verify color contrast ratios meet accessibility standards
    - Check that all components maintain proper spacing and alignment
    - _Requirements: 1.1, 1.2, 1.3, 3.5, 5.1, 5.2, 5.3, 5.4, 5.5, 6.1, 6.2, 6.3, 6.4, 6.5_

  - [ ] 8.2 Functional testing
    - Test all interactive components in both themes (buttons, inputs, dropdowns, etc.)
    - Verify state management works correctly (accordions, tabs, modals, etc.)
    - Test hover, focus, and active states for all interactive elements
    - Verify keyboard navigation and accessibility features
    - _Requirements: 1.4, 3.5, 4.5_

  - [ ] 8.3 Cross-browser compatibility check
    - Test in Chrome/Edge to verify gradient and shadow rendering
    - Test in Firefox to ensure CSS compatibility
    - Test in Safari if available to check webkit-specific issues
    - Verify monospaced font rendering across browsers
    - _Requirements: 1.2, 3.5, 6.1, 6.2_
