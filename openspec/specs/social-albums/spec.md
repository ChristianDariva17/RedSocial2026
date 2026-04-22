# Social Albums Specification

## Purpose

Define album browsing, gallery viewing, and photo-focused interactions.

## Requirements

### Requirement: Albums and Gallery Modal

The system MUST provide album lists per user and photo thumbnails for each album. Selecting a thumbnail SHALL open a modal gallery view without navigating away from the current page.

#### Scenario: Open photo modal
- GIVEN an authenticated user is viewing an album page
- WHEN the user selects a photo thumbnail
- THEN a modal opens with the selected photo and related metadata

#### Scenario: Close modal in place
- GIVEN a gallery modal is open
- WHEN the user closes it
- THEN the underlying album page remains on the same scroll and route context

### Requirement: Photo Favorites Without Reload

The system MUST allow authenticated users to favorite or unfavorite photos through incremental requests. The favorite state SHALL be reflected in the album UI and favorites views during the same session.

#### Scenario: Favorite photo incrementally
- GIVEN an authenticated user is viewing a photo card or modal
- WHEN the user toggles photo favorite
- THEN only the affected photo UI updates and the page is not reloaded
