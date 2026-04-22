# Demo Auth Specification

## Purpose

Define demo login, registration, logout, and auth state using memory-only data.

## Requirements

### Requirement: Demo Login and Registration

The system MUST provide login and registration forms for guests. Successful registration SHALL create an in-memory user with unique username and email, start a session immediately, and redirect to the feed. Successful login SHALL accept seeded or registered credentials and start a session.

#### Scenario: Register new demo user
- GIVEN a guest submits a unique username, email, and password
- WHEN the registration request is accepted
- THEN the user is stored in memory, a session is created, and the response redirects to the feed

#### Scenario: Reject duplicate registration
- GIVEN a guest submits a username or email already stored in memory
- WHEN the registration request is processed
- THEN the response keeps the guest unauthenticated and shows a validation error

### Requirement: Session Gating and Memory Scope

The system MUST restrict feed, profile editing, contacts, albums, and favorites to authenticated sessions. Logout MUST clear the session. Authentication data MUST exist only in server memory and MUST reset after application restart.

#### Scenario: Block guest from protected page
- GIVEN no active session exists
- WHEN the guest requests a protected page
- THEN the response redirects to login

#### Scenario: Reset demo auth on restart
- GIVEN a user was registered during a previous process execution
- WHEN the application restarts
- THEN that user and its session are no longer available
