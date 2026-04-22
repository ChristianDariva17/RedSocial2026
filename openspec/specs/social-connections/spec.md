# Social Connections Specification

## Purpose

Define contact management and a dedicated favorites view for authenticated users.

## Requirements

### Requirement: Contact List and Add Flow

The system MUST provide a contacts page for authenticated users and allow adding a visible user as a contact only once. Newly added contacts SHALL appear immediately in the current user's contact list for the active process.

#### Scenario: Add new contact
- GIVEN an authenticated user views another visible user not yet in contacts
- WHEN the user chooses to add that contact
- THEN the relationship is stored in memory and the contact appears in the list immediately

#### Scenario: Prevent duplicate contact
- GIVEN an authenticated user already has a contact relationship with a user
- WHEN the add action is repeated
- THEN no duplicate relationship is created and the UI shows the existing state

### Requirement: Dedicated Favorites View

The system MUST provide `/favorites` as a dedicated authenticated view reachable from the main navigation, separate from feed and contacts. The favorites view SHALL group saved items into posts, photos, and contacts, and toggling a favorite for any supported type SHALL update only the corresponding group during the same session.

#### Scenario: Open standalone favorites page
- GIVEN an authenticated user is browsing any authenticated page
- WHEN the user navigates to `/favorites`
- THEN the system renders a dedicated favorites page instead of reusing the feed or contacts view

#### Scenario: Show grouped favorites
- GIVEN an authenticated user has favorited at least one post, photo, and contact
- WHEN the favorites view renders
- THEN the response shows separate sections for posts, photos, and contacts

#### Scenario: Toggle contact favorite
- GIVEN an authenticated user is viewing a contact card
- WHEN the user toggles favorite for that contact
- THEN only the contact favorite state changes and post/photo favorites remain unchanged
