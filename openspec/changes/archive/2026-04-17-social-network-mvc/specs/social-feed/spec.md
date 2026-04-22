# Social Feed Specification

## Purpose

Define the feed, post creation, and incremental post interactions.

## Requirements

### Requirement: Feed Listing and Publishing

The system MUST render a main feed ordered with newest posts first. Authenticated users SHALL be able to create text posts that appear in the feed and in their own profile activity summary during the same session.

#### Scenario: Publish post
- GIVEN an authenticated user enters valid post content
- WHEN the publish action succeeds
- THEN a new post is stored in memory and appears at the top of the feed

#### Scenario: Reject empty post
- GIVEN an authenticated user submits blank post content
- WHEN the publish action is processed
- THEN no post is created and the UI shows a validation error

### Requirement: Incremental Post Actions and MVC Boundaries

The system MUST support like and post-favorite actions without full-page reload. Each action SHALL return only the data or partial markup needed to refresh the affected UI fragment. Route handlers MUST delegate HTTP orchestration to controllers, business rules to services, and state mutation to in-memory repositories.

#### Scenario: Like post without reload
- GIVEN an authenticated user is viewing the feed
- WHEN the user toggles like on a post
- THEN the page stays loaded and only that post card updates its liked state and count

#### Scenario: Verify feed layering
- GIVEN the feed feature source is inspected
- WHEN a post mutation path is traced
- THEN routing, controller, service, and repository responsibilities are defined in separate modules
