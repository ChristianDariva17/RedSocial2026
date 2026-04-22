# Social Search Specification

## Purpose

Define V1 incremental search over users and contacts only.

## Requirements

### Requirement: Incremental Search Results

The system MUST provide a search input accessible from the authenticated UI shell. Search SHALL match only users and contacts available in memory during V1 and return results without full-page reload. The system MUST NOT claim or return post/content-wide matches in this version.

#### Scenario: Search users and contacts
- GIVEN an authenticated user enters a query matching visible users or existing contacts
- WHEN the search request is submitted
- THEN only the results region updates with matching user/contact items from in-memory data

#### Scenario: Ignore post-only matches in V1
- GIVEN an authenticated user enters a query that matches only post text and no users or contacts
- WHEN the search request completes
- THEN the results region shows no user/contact matches and does not return post results

#### Scenario: Empty result state
- GIVEN an authenticated user enters a query with no matches
- WHEN the search request completes
- THEN the results region shows a consistent empty state and the page remains loaded

### Requirement: Consistent Responsive Search Experience

The system MUST keep the same navigation entry points, result card styling, and action affordances across feed, profile, contacts, albums, and search pages. Search controls and results SHALL remain usable on mobile and desktop layouts.

#### Scenario: Reuse consistent shell
- GIVEN an authenticated user navigates between searchable pages
- WHEN each page is rendered
- THEN the primary navigation and shared interactive components keep consistent placement and styling
