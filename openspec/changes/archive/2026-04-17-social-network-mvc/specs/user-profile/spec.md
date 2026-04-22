# User Profile Specification

## Purpose

Define public profile viewing and editing for the authenticated owner.

## Requirements

### Requirement: Profile View and Activity Summary

The system MUST provide a profile page showing display identity, bio fields, and recent user activity derived from in-memory data. Viewing another user's profile SHALL be read-only.

#### Scenario: View own profile
- GIVEN an authenticated user opens the own profile page
- WHEN the page renders
- THEN the response includes editable profile fields and recent activity summary

#### Scenario: View another profile
- GIVEN an authenticated user opens another user's profile page
- WHEN the page renders
- THEN the response shows profile data without edit controls

### Requirement: Editable Responsive Profile UI

The system MUST allow the authenticated owner to update editable profile fields and persist them only in memory for the current process. Profile pages SHALL preserve the same navigation, spacing, and component hierarchy on mobile and desktop layouts.

#### Scenario: Save profile changes
- GIVEN an authenticated owner submits valid profile edits
- WHEN the update request succeeds
- THEN the new values are shown immediately on the profile page during the same session

#### Scenario: Preserve usable mobile layout
- GIVEN the profile page is rendered on a narrow viewport
- WHEN the user accesses navigation and edit actions
- THEN controls remain visible, ordered, and usable without horizontal scrolling
