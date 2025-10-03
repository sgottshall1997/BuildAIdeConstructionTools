# OldToolCode Archive

## Purpose
This directory contains archived code from the BuildAIde project that has been replaced, superseded, or is no longer in active use. These files have been moved here to keep the main codebase clean while preserving them for reference.

## Date of Archival
**October 3, 2025**

## Context
These files represent iterations and experiments from the BuildAIde development process before the New BuildAIde migration. They were removed from active codebase during the consolidation and cleanup phase to improve maintainability and reduce confusion.

---

## Archived Files

### Pages (4 files)
Files from `client/src/pages/` that are no longer used:

1. **landing-old.tsx** - Previous version of the landing page, replaced by `landing.tsx`
2. **bid-generator-new.tsx** - Experimental version, functionality consolidated into `bid-generator.tsx`
3. **demo.tsx** - Original demo page, replaced by `enhanced-demo.tsx`
4. **not-found.tsx** - 404 page that was never implemented in routing

### Root Files (1 file)
Files from `client/src/` root:

1. **App-fixed.tsx** - Previous version of App.tsx with different routing structure

### Components (25 files)
Files from `client/src/components/` that are unused or have been superseded:

#### Layout Components (3 files)
- **page-layout.tsx** - Only used by archived App-fixed.tsx
- **unified-layout.tsx** - Imported but never actually used in routes
- **unified-navigation.tsx** - Related to unused unified-layout

#### Duplicate Component (1 file)
- **ai-assistant.tsx** - Single file version, superseded by `ai-assistant/` folder structure

#### AI & Analysis Components (3 files)
- **ai-flip-feedback.tsx** - Not imported anywhere
- **ai-risk-rating.tsx** - Not imported anywhere  
- **benchmark-analysis.tsx** - Not imported anywhere

#### Form & Feedback Components (7 files)
- **client-feedback.tsx** - Not imported anywhere
- **client-narrative.tsx** - Not imported anywhere
- **enhanced-export-options.tsx** - Not imported anywhere
- **enhanced-form-feedback.tsx** - Not imported anywhere
- **feedback-form.tsx** - Not imported anywhere
- **feedback-widget.tsx** - Not imported anywhere
- **form-validation-enhanced.tsx** - Not imported anywhere

#### UI & UX Components (5 files)
- **consumer-sidebar.tsx** - Not imported anywhere
- **file-upload.tsx** - Not imported anywhere
- **live-smart-assistant.tsx** - Not imported anywhere
- **onboarding-tooltip.tsx** - Not imported anywhere
- **conversational-estimator.tsx** - Not imported anywhere

#### Data & Input Components (2 files)
- **lead-input-form.tsx** - Not imported anywhere
- **past-projects-comparison.tsx** - Not imported anywhere

#### PDF Export Components (4 files)
Multiple iterations of PDF export functionality, all unused:
- **pdf-export.tsx** - Original version
- **pdf-export-clean.tsx** - Second iteration
- **pdf-export-fixed.tsx** - Bug fix attempt
- **simple-pdf-export.tsx** - Simplified version

### Server Files (Previously Archived)
The `server/` directory contains previously archived server-side code including:
- Old data files (gptCache.json, marketData.json, pastProjects.json)
- Legacy service implementations (ai.ts, benchmarking.ts, costEngine.ts, etc.)
- Deprecated routes and storage implementations

---

## Summary Statistics
- **Total Files Moved (This Session):** 30
  - 4 page files
  - 1 root file
  - 25 component files
- **Previously Archived Server Files:** ~17 files

## Reason for Archival
All files in this archive were moved for one or more of the following reasons:
1. **Not imported/used anywhere** - Dead code removal
2. **Replaced by newer implementation** - Superseded by enhanced or refactored versions
3. **Duplicate functionality** - Multiple versions of same component, keeping only active one
4. **Incomplete implementation** - Never fully integrated into the application
5. **Old naming convention** - Files with -old, -new, -fixed suffixes indicating experimental nature

## Notes
- These files are kept for historical reference and potential code recovery
- Before permanently deleting, consult with the development team
- Some patterns and logic from these files may still be valuable for future reference
- The server/ directory was previously archived and contains older backend implementations

## Restoration
If you need to restore any of these files:
1. Copy the file from OldToolCode/ back to its original location
2. Check for any import path updates needed
3. Verify the file integrates with current codebase structure
4. Update routing in App.tsx if restoring page components

---

**Archive Maintained By:** Replit Agent
**Last Updated:** October 3, 2025
