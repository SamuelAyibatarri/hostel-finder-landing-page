
SOFTWARE REQUIREMENTS SPECIFICATION
Version 2.0  ·  May 2026

Hostel Finder
Student Accommodation Discovery Platform

Team A
IEEE Std 830-1998 Compliant

  Table of Contents




1.  Introduction

1.1  Purpose
This document is the authoritative Software Requirements Specification (SRS) for Hostel Finder, a cross-platform student accommodation discovery application. It defines functional requirements, non-functional requirements, data models, system architecture, security constraints, and compliance obligations for all development, testing, and maintenance activities.
The document conforms to IEEE Std 830-1998 and is intended for developers, product owners, QA engineers, administrators, legal counsel, and future maintainers.
1.2  Scope
Hostel Finder is a peer-to-peer accommodation discovery platform targeted at Nigerian university students. The platform allows verified students to list available hostel spaces and enables seekers to discover, compare, and initiate contact with hosts through a secure, moderated environment.
The platform is delivered as:
    • A cross-platform mobile application (Android and iOS) built with React Native and Expo.
    • A companion web application compiled from the same Expo codebase.
    • An administrative dashboard accessible via web browser.
    • A backend API deployed on Cloudflare Workers (edge-hosted).

1.3  Glossary
Field	Type / Description	Notes
Host	A student or commercial landlord listing accommodation	May list multiple units
Seeker	A student searching for accommodation	Can also list rooms
Commercial Host	Large-scale landlord / hostel operator	Cannot seek accommodation
Administrator	Platform staff managing moderation and verification	Full system access
Listing	An accommodation advertisement created by a Host	
Escort Booking	Paid physical house inspection with an assigned agent	Paid via Paystack
NIN	National Identification Number — verified via QoreID	Never stored raw
Proof of Studentship	Student ID, admission letter, fee receipt, or result statement	Manually reviewed
D1	Cloudflare serverless SQLite database	
Durable Object	Cloudflare stateful compute for real-time operations	Used for messaging
R2	Cloudflare object storage (images, documents, videos)	
Better Auth	Authentication framework for sessions and login	
QoreID	Biometric and NIN verification API	No raw NIN stored
Paystack	Nigerian payment gateway used for escort booking payments	
EAS	Expo Application Services — cloud build and deploy	

1.4  References
    • IEEE Std 830-1998 — IEEE Recommended Practice for Software Requirements Specifications
    • Cloudflare Workers, D1, Durable Objects, and R2 Documentation
    • Better Auth Documentation
    • QoreID API Documentation
    • Paystack Developer Documentation
    • Twilio Verify API Documentation
    • Expo SDK and Expo Router Documentation


2.  Overall Description

2.1  System Environment
Hostel Finder operates as a cross-platform mobile and web application. The mobile clients (Android/iOS) are built with React Native and Expo. The web application shares the same Expo Router codebase and compiles to standard React DOM for browser delivery. Both clients communicate with an API layer deployed as Cloudflare Workers at the edge.
Persistent relational data is stored in Cloudflare D1 (serverless SQLite). Real-time messaging sessions are coordinated by Cloudflare Durable Objects using WebSocket connections. Binary assets (images, videos, documents) are stored in Cloudflare R2 and served through Cloudflare's global CDN.
Authentication and session management are handled by Better Auth, which supports email/password, phone/OTP, and Google OAuth flows. Identity verification is delegated to QoreID for NIN biometric checks. Payment processing uses Paystack. SMS and OTP delivery uses Twilio Verify.
2.2  User Characteristics
Seekers and Hosts are expected to possess basic smartphone literacy and access to either Android or iOS devices. They may be first-time smartphone users and the UI must be designed accordingly.
Commercial Hosts may be individuals managing multiple units or small hostel businesses. They require richer listing management capabilities but the same UX simplicity.
Administrators are platform staff expected to understand document verification, moderation queues, account management, and basic analytics interpretation.


3.  Platform Scope

The platform targets the following delivery surfaces:
    • Android (minimum API 26 / Android 8.0)
    • iOS (minimum iOS 14)
    • Progressive Web App via Expo for Web (same codebase)
    • Admin Dashboard (separate React web application)
    • Backend API: Cloudflare Workers (edge-deployed, no traditional server)

Expo Managed Workflow is used with EAS Build for production binaries. Expo Router v3 provides file-based navigation and deep linking across all platforms. Native modules that require custom native code will be handled through Expo Config Plugins or Prebuild where necessary.
Note: React Native does compile to web through Expo for Web, but some third-party native modules (e.g. certain map SDKs) may require web-specific fallbacks. All components must be tested on web and flagged if they are mobile-only.


4.  User Roles & Permissions

4.1  Role Definitions
Guest
An unauthenticated visitor. Guests have no access to any platform features. All screens require authentication. Guest sessions are not supported.
Seeker
A verified student who is searching for accommodation. Seekers can also create personal listings (they may have a spare bed or be sub-letting). Seekers cannot operate as Commercial Hosts.
Host (Private)
A verified student who owns or manages a room or flat and wishes to list it. Private Hosts are subject to the same verification requirements as Seekers and must additionally provide a valid rent receipt and rent expiry date for each listing.
Host (Commercial)
A landlord, property manager, or hostel operator managing multiple units. Commercial Hosts are required to provide business registration documents in addition to standard verification. Commercial Hosts cannot seek accommodation through the platform.
Administrator
A platform staff member with full access to the moderation queue, verification dashboard, analytics, audit logs, and user management tools. Administrator accounts are created manually and are not accessible through the public registration flow.

4.2  Permissions Matrix
Action / Permission	Guest	Seeker	Host	Admin
Browse listings	✗	✓	✓	✓
Search & filter listings	✗	✓	✓	✓
View listing detail	✗	✓	✓	✓
Create listing (private)	✗	✓	✓	✓
Create listing (commercial)	✗	✗	✓	✓
Edit / delete own listing	✗	✓	✓	✓
Save to favourites	✗	✓	✓	✓
Message users	✗	✓	✓	✓
Block users	✗	✓	✓	✓
Report listing / user	✗	✓	✓	✓
Book physical escort	✗	✓	✗	✗
Verify own documents	✗	✓	✓	✓
Verify other accounts	✗	✗	✗	✓
Approve / reject listings	✗	✗	✗	✓
Suspend / ban users	✗	✗	✗	✓
View moderation queue	✗	✗	✗	✓
Access analytics dashboard	✗	✗	✗	✓
View audit logs	✗	✗	✗	✓


5.  Authentication & Verification

5.1  Authentication Methods
The platform supports the following authentication methods, all managed through Better Auth:
    • Email + Password (school or personal email accepted)
    • Phone Number + OTP (Twilio Verify)
    • Google OAuth 2.0
Note: Magic links are not supported in this version.

5.2  Registration Flow
    1. User provides: full name, email address, phone number, and password (or selects Google OAuth).
    2. System sends an email verification link and an SMS OTP simultaneously.
    3. User must verify both email and phone number before proceeding.
    4. User completes NIN verification step — QoreID biometric API is called; a verified/not-verified boolean is returned. The raw NIN number is never stored in the Hostel Finder database.
    5. User uploads Proof of Studentship: one of — student ID card, admission letter, school fee receipt, or signed statement of results.
    6. Proof of Studentship enters the manual admin review queue. Until approved, the account is in a 'pending verification' state.
    7. Upon admin approval, the account is fully activated and the user receives a push notification, email, and SMS confirming activation.

Note: No unverified user may access any part of the application. All routes are protected. A pending verification screen is shown after registration until the admin approves.
5.3  Verification States
Field	Type / Description	Notes
unverified	Email/phone not yet confirmed	Cannot access app
pending_review	Email + phone confirmed, NIN passed, awaiting doc review	Cannot access app
verified	Fully approved, all checks passed	Full access
rejected	Document review failed	Must re-submit or appeal
suspended	Admin-imposed suspension	Cannot access; appeal possible
banned	Permanent platform ban	No access, no appeal

5.4  Session Management
Better Auth manages JWT-based sessions. Sessions expire after 30 days of inactivity. Users may maintain multiple concurrent sessions across devices. All active sessions are visible and revocable from the account settings screen.
Password reset uses a time-limited (15-minute) token sent to the verified email address. Account recovery also supports OTP to the verified phone number.


6.  Listings System

6.1  Listing Fields
Field	Description	Required?
listing_id	UUID primary key	Auto-generated
host_id	Foreign key → users	Required
title	Listing headline (max 120 chars)	Required
description	Full description (max 2000 chars)	Required
hostel_type	ENUM: private_room / shared_room / self_contain / flat / commercial_hostel	Required
price	Monthly rent in NGN	Required
caution_fee	Refundable deposit in NGN	Required
gender_restriction	ENUM: male / female / mixed	Required
room_capacity	Total number of occupant slots	Required
current_occupants	Number currently occupied	Required
utilities_included	JSON: {electricity, water, wifi, security}	Required
amenities	JSON array: [generator, borehole, CCTV …]	Optional
coordinates	lat/lng point (PostGIS-style)	Required
address	Human-readable street address	Required
distance_from_school	Metres to nearest campus gate	Auto-computed
school_id	FK → schools table	Required
availability_status	ENUM: available / occupied / coming_soon	Required
available_from	ISO date room will be free	Required
roommate_preferences	JSON free-form preferences text	Optional
images	Array of R2 object URLs (max 10)	Required ≥1
video_url	Single R2 object URL	Optional
rent_receipt_url	Proof host has paid rent (host required)	Required (hosts)
rent_due_date	Date host's rent expires	Required (hosts)
is_verified	Admin-verified flag	System
is_active	Soft-delete flag	System
created_at	ISO timestamp	System
updated_at	ISO timestamp	System

6.2  Listing Lifecycle
    8. Host creates a draft listing and submits it for review.
    9. Admin reviews the listing (and rent receipt for private hosts).
    10. Admin approves or rejects. On rejection, a reason is provided.
    11. Approved listing is published and appears in search results.
    12. Host may edit the listing; edits to price, availability, or images trigger a re-review.
    13. Host may mark listing as occupied or delete it at any time.
    14. System auto-archives listings where rent_due_date has passed and host has not renewed.

Note: Private Hosts must provide a valid rent receipt proving they have paid rent and the remaining lease period covers the advertised availability window. This is manually reviewed during listing approval.
6.3  Hostel Type Enum Values
    • private_room — A single-occupant room within a shared property
    • shared_room — A room shared between multiple occupants
    • self_contain — A self-contained studio or bedsitter with private bathroom/kitchen
    • flat — A full apartment with multiple rooms
    • commercial_hostel — A purpose-built student hostel with multiple units (Commercial Hosts only)


7.  Search & Filtering

7.1  Filter Parameters
Filter	Values	Required?
price_min / price_max	Number range in NGN	Required
gender	ENUM: male / female / mixed	Required
room_size	ENUM: single / double / triple / open	Optional
type	private / shared / self_contain / commercial	Optional
water_availability	Boolean	Optional
electricity_reliability	ENUM: stable / generator / irregular	Optional
is_furnished	Boolean	Optional
distance_km	Max km from campus	Optional
min_rating	1–5 decimal	Optional
verified_host_only	Boolean	Optional
available_now	Boolean (status = available)	Optional
school_id	FK filter by nearest school	Required
sort_by	price_asc / price_desc / rating / distance / newest	Optional

7.2  Search Behaviour
    • Search results are paginated (25 items per page) with cursor-based pagination for performance.
    • Default sort order is by distance from the selected campus gate, ascending.
    • Listings marked as occupied are excluded from all search results by default.
    • Verified host listings are surfaced above unverified listings of equal score.
    • Search queries are debounced at 400ms on the client to reduce API calls.
    • Map view displays all results within the current viewport bounds; markers cluster at zoom levels below 14.


8.  Messaging System

8.1  Scope
The messaging system supports one-to-one conversations only. Group chats are out of scope for this version.
8.2  Features
    • Text messages with a 2000-character limit per message
    • Attachments: images and PDFs (max 10 MB per file, 5 files per message)
    • Read receipts (double tick when message is read)
    • Push notifications for new messages (Expo Notifications + FCM/APNs)
    • Block user: blocked users cannot initiate or reply to conversations
    • Report conversation: sends conversation to moderation queue
Note: Voice notes, typing indicators, and end-to-end encryption are deferred to a future version. All messages are encrypted in transit via HTTPS/WSS. Messages are stored encrypted at rest in D1.
8.3  Architecture
Each conversation is managed by a dedicated Cloudflare Durable Object instance. The Durable Object maintains a WebSocket connection to both participants and persists message history in its own storage. When participants are offline, messages are queued and delivered upon reconnection. Push notifications are dispatched via Expo Notifications when a recipient is offline.


9.  Booking & Payment Model

9.1  Model: Discovery + Physical Escort
Hostel Finder is a listing and discovery platform, not a full booking platform. Rent payments are made directly between seekers and hosts offline. The platform does not handle rent collection, escrow, or deposits.
The single in-app payment feature is the Physical Escort Booking: a seeker may pay a platform-assigned agent (escort) to physically visit and inspect a listing on their behalf before committing to a rental.
9.2  Escort Booking Flow
    15. Seeker views a listing and taps 'Book Inspection'.
    16. Platform displays available inspection time slots and escort fee.
    17. Seeker pays the escort fee via Paystack (card, bank transfer, or USSD).
    18. Platform assigns an available agent to the booking.
    19. Agent visits the property and submits a structured inspection report with photos.
    20. Seeker receives the report in-app and via email.
    21. Refunds are available if no agent can be assigned within 24 hours.

Note: Additional payment models (e.g. deposit escrow, online booking fees, commissions) are noted as future roadmap items and are out of scope for v1.
9.3  Paystack Integration
Payment is initiated client-side using the Paystack React Native SDK. Payment verification is confirmed server-side via Paystack's webhook and their verify transaction endpoint. The Cloudflare Worker handles all payment callbacks and updates booking status in D1.


10.  Moderation System

10.1  Reportable Items
    • Listings (fraudulent, misleading, inappropriate)
    • Users (impersonation, abuse, harassment)
    • Messages / conversations (threats, spam, illegal content)
    • Uploaded images (inappropriate, NSFW, copyrighted)
10.2  Moderation Pipeline
    22. User submits a report with a category and optional description.
    23. Automated AI content filter (Claude API) screens for explicitly illegal content: hate speech, racial slurs, sexist language, threats. Flagged items are auto-hidden pending review.
    24. Report enters the admin moderation queue with priority score.
    25. Admin reviews and takes one of: dismiss, warn, content removal, temporary suspension, permanent ban.

10.3  Strike System
Field	Type / Description	Notes
1st strike	Formal warning sent via email and in-app notification	
2nd strike	7-day temporary suspension	
3rd strike	30-day suspension or permanent ban at admin discretion	
Permanent ban	Account terminated; device ID logged to block re-registration	No appeal

10.4  Appeals
Users may appeal a suspension through a dedicated in-app form within 7 days of the suspension notice. The appeal is reviewed by a different administrator than the one who issued the suspension. Permanent bans are not appealable.


11.  Notifications

11.1  Channels
    • Push Notifications: Expo Notifications with FCM (Android) and APNs (iOS)
    • Email: Resend / SendGrid transactional email
    • SMS: Twilio Verify / Twilio SMS
    • In-App: Notification centre within the app
11.2  Notification Events
Field	Type / Description	Notes
new_message	New message received	Push + in-app
listing_approved	Admin approved a listing	Push + email + SMS
listing_rejected	Admin rejected a listing (with reason)	Push + email
verification_approved	Account fully verified	Push + email + SMS
verification_rejected	Document review failed	Push + email
escort_assigned	Agent assigned to inspection booking	Push + email + SMS
inspection_report	Escort report ready to view	Push + email
listing_saved_update	A saved listing changes availability	Push + in-app
account_warning	Strike or moderation action taken	Push + email + SMS
account_suspended	Account suspended	Email + SMS
new_review	Someone reviewed your listing	Push + in-app
payment_success	Payment confirmed	Push + email
payment_failed	Payment failed	Push + email + SMS


12.  Data Model

12.1  users
Field	Type / Description	Notes
id	UUID PK	
full_name	VARCHAR(120)	
email	VARCHAR(255) UNIQUE	School or personal
phone	VARCHAR(20) UNIQUE	E.164 format
password_hash	VARCHAR(255)	bcrypt; NULL for OAuth
auth_provider	ENUM: email / google / phone	
nin_verified	BOOLEAN DEFAULT false	Result only; no NIN stored
email_verified	BOOLEAN DEFAULT false	
phone_verified	BOOLEAN DEFAULT false	
role	ENUM: seeker / host_private / host_commercial / admin	
verification_status	ENUM: unverified / pending_review / verified / rejected / suspended / banned	
avatar_url	R2 URL	Optional
gender	ENUM: male / female / prefer_not_to_say	
school_id	FK → schools	
created_at	TIMESTAMP	
updated_at	TIMESTAMP	
deleted_at	TIMESTAMP NULL	Soft delete

12.2  verifications
Field	Type / Description	Notes
id	UUID PK	
user_id	FK → users	
document_type	ENUM: student_id / admission_letter / fee_receipt / statement_of_results / business_reg	
document_url	R2 URL	Encrypted at rest
status	ENUM: pending / approved / rejected	
reviewed_by	FK → users (admin)	NULL until reviewed
review_note	TEXT	Reason for rejection
submitted_at	TIMESTAMP	
reviewed_at	TIMESTAMP NULL	

12.3  listings
See Section 6.1 for complete field definitions. The listings table maps 1:1 to those fields. Additional relational tables:
    • listing_images: { id, listing_id, url, order_index, created_at }
    • listing_amenities: { id, listing_id, amenity_key } (normalised)

12.4  conversations
Field	Type / Description	Notes
id	UUID PK	Also the Durable Object ID
participant_a	FK → users	
participant_b	FK → users	
listing_id	FK → listings NULL	Originating listing context
last_message_at	TIMESTAMP	
created_at	TIMESTAMP	

12.5  messages
Field	Type / Description	Notes
id	UUID PK	
conversation_id	FK → conversations	
sender_id	FK → users	
content	TEXT ENCRYPTED	Encrypted at rest
attachments	JSON array of R2 URLs	NULL if none
read_at	TIMESTAMP NULL	NULL = unread
created_at	TIMESTAMP	

12.6  Other Entities
    • favourites: { id, user_id, listing_id, created_at }
    • reports: { id, reporter_id, target_type ENUM, target_id, category, description, status, resolved_by, created_at }
    • notifications: { id, user_id, type, title, body, data JSON, read_at, created_at }
    • reviews: { id, reviewer_id, listing_id, rating 1-5, body, created_at }
    • escort_bookings: { id, seeker_id, listing_id, agent_id, slot_time, status, paystack_ref, report_url, created_at }
    • moderation_logs: { id, admin_id, action, target_type, target_id, note, created_at }
    • sessions: Managed by Better Auth (not in D1 directly)
    • schools: { id, name, address, coordinates, created_at }


13.  Non-Functional Requirements

13.1  Performance
    • Search results must return within 3 seconds under normal load.
    • Listing detail pages must load within 2 seconds on a 4G connection.
    • The messaging system must deliver messages with under 500ms latency for online users.
    • Images are served through Cloudflare's CDN with automatic format optimisation (WebP on supported clients).
    • Client-side image uploads are compressed before upload (max 1024px wide, 80% JPEG quality).
    • Pagination uses cursor-based strategy (keyset pagination) for O(1) performance regardless of dataset size.
    • Infinite scroll is implemented on listing feeds.
13.2  Scalability & Reliability
    • Cloudflare Workers scale automatically to handle traffic spikes without configuration.
    • Cloudflare's global network provides 99.99% uptime SLA.
    • D1 supports automatic read replicas in multiple regions.
    • Durable Objects provide fault-tolerant stateful compute for messaging.
    • R2 provides 11 nines (99.999999999%) durability for stored objects.
13.3  Offline & Caching
    • The application does not support full offline mode.
    • Browsed listing images are cached by the OS HTTP cache layer.
    • TanStack Query caches API responses in memory for the duration of the session; stale data is refreshed on window focus.
    • No background sync or service worker is implemented for v1.
13.4  Accessibility
    • All interactive elements must have accessible labels (accessibilityLabel on React Native).
    • Minimum touch target size: 44x44dp.
    • Colour contrast ratio must meet WCAG 2.1 AA (4.5:1 for text, 3:1 for UI components).
    • Screen reader support (TalkBack on Android, VoiceOver on iOS) must be verified for all primary flows.
13.5  UI/UX
    • Dark mode support using NativeWind's dark: variant.
    • Skeleton loaders shown for all data-fetching states.
    • Onboarding flow (3-step carousel) shown on first launch.
    • Animations via React Native Reanimated for transitions and micro-interactions.
    • English language only for v1; localisation infrastructure should be in place for future Hausa/Yoruba/Igbo support.


14.  Security Requirements

14.1  Transport & Storage
    • All client-server communication uses HTTPS/TLS 1.3. WebSocket connections use WSS.
    • Passwords are hashed with bcrypt (work factor ≥ 12). Better Auth handles this automatically.
    • Sensitive fields (message content, document URLs) are encrypted at rest using AES-256-GCM with keys managed in Cloudflare Workers secrets.
    • NIN numbers are never stored. Only a boolean nin_verified flag is persisted.
    • Uploaded documents are stored in a private R2 bucket. Signed, time-limited URLs (15 minutes) are generated on demand for authorised access.
14.2  File Uploads
    • Allowed image types: JPEG, PNG, WebP (validated by MIME type and magic bytes).
    • Allowed document types: PDF, JPEG, PNG.
    • Maximum file size: 10 MB for images and documents; 50 MB for listing videos.
    • Maximum images per listing: 10.
    • Cloudflare Workers validates file type and size before forwarding to R2.
Note: Malware scanning is deferred to v2. Document URLs are inaccessible to the public; access requires a valid session token with the correct user_id.
14.3  Rate Limiting & Anti-Spam
    • Cloudflare WAF and rate limiting rules are applied at the edge.
    • Registration endpoint: 5 requests per IP per hour.
    • Login endpoint: 10 attempts per IP per 15 minutes; exponential backoff after 5 failures.
    • Messaging endpoint: 60 messages per user per minute.
    • Report endpoint: 10 reports per user per day.
14.4  Access Control
    • All API routes are protected by JWT validation in the Cloudflare Worker middleware.
    • Role-based access control (RBAC) is enforced at the API layer; role is embedded in the JWT.
    • Users may only modify their own listings, profiles, and messages.
    • Admin endpoints are isolated under /admin prefix and require the admin role.
14.5  Account Security
    • Password reset: time-limited token (15 minutes) sent to verified email.
    • Account recovery: OTP to verified phone number as fallback.
    • Account deletion: immediate soft-delete; hard-delete scheduled after 30 days. All listings are archived; messages are retained for 90 days for legal compliance.
    • Data retention: user data is retained for 3 years after account deletion per Nigerian data obligations; document images are deleted at hard-delete time.
    • Device/session tracking: active sessions are visible and revocable in account settings.


15.  Technology Stack

Layer	Technology	Notes
Mobile App	React Native + Expo (SDK 52+)	Managed workflow; EAS Build
Web App	Expo for Web (React DOM)	Same codebase via Expo Router
Routing	Expo Router v3	File-based; deep linking
State Management	Zustand	Lightweight global state
Server State	TanStack Query v5	Caching, pagination, mutations
Styling	NativeWind v4 (Tailwind for RN)	Consistent cross-platform UI
API Layer	Cloudflare Workers (Hono.js)	Edge-deployed REST API
Database	Cloudflare D1 (SQLite at edge)	Relational persistent store
Realtime	Cloudflare Durable Objects + WS	1-to-1 messaging sessions
Auth	Better Auth	Email, phone, Google, OTP
File Storage	Cloudflare R2	Images, videos, documents
Push Notifications	Expo Notifications + FCM/APNs	Cross-platform push
SMS / OTP	Twilio Verify	Phone verification & OTP
Email	Resend or SendGrid	Transactional email
Maps	React Native Maps + Google Maps SDK	Hostel location & directions
Payments	Paystack	Escort booking payments
Identity (NIN)	QoreID Biometrics API	NIN verification (no storage)
Analytics	PostHog	Product analytics
Error Tracking	Sentry	Crash reporting
CDN / Images	Cloudflare R2 + Images	Optimised image delivery


16.  Legal & Compliance

16.1  Required Legal Documents
    • Privacy Policy: Details collection and use of personal data, NIN verification process, document handling, and data retention. Must be accepted at registration.
    • Terms of Service: Platform rules, prohibited content, listing policies, escort booking terms, and dispute resolution. Must be accepted at registration.
    • Fraud Disclaimer: Explicit notice that Hostel Finder is a discovery platform and does not guarantee accommodation quality, authenticity, or availability. Users are advised to perform due diligence.
    • Document Retention Policy: Internal policy specifying retention periods for uploaded verification documents.
16.2  Age Restriction
Users must be 18 years or older to register. Date of birth is collected during registration and validated against the NIN result returned by QoreID.
16.3  NIN & Identity Compliance
NIN verification is performed through QoreID's API. The platform receives only a verification result (verified / failed). No NIN number, biometric data, or identity document details are stored in Hostel Finder's database. QoreID's own data handling is subject to their privacy policy and Nigeria Data Protection Regulation (NDPR) compliance.
16.4  Housing & Accommodation Disclaimer
Hostel Finder does not own, operate, or endorse any listed property. All listings are user-generated content. The platform provides tools for verification and moderation but cannot guarantee the accuracy of any listing. Seekers are strongly advised to use the escort booking feature or conduct personal inspections before making any payment to a host.
16.5  Payment Compliance
All payment processing is handled by Paystack, which is CBN-licensed and PCI-DSS compliant. Hostel Finder does not store card details or banking credentials. Payment records are retained for 7 years per Nigerian financial regulations.


17.  Admin Dashboard

17.1  Scope
The Admin Dashboard is a separate web application (React + Vite) accessible only to Administrator accounts. It connects to the same Cloudflare Workers API using admin-role JWT tokens. The dashboard is not part of the Expo mobile build.
17.2  Features
    • User Management: search users by name, email, or phone; view profile and verification documents; manually verify, reject, suspend, or permanently ban users.
    • Listing Management: review listing queue; approve or reject with notes; view reported listings; remove listings.
    • Verification Queue: paginated list of pending proof-of-studentship submissions; inline document viewer; approve/reject with typed reason.
    • Moderation Queue: reported listings, users, messages; prioritised by severity; assign to self, take action, log outcome.
    • Analytics: total users, new registrations, listings published, searches performed, messages sent, escort bookings. Time-series charts powered by PostHog.
    • Audit Logs: immutable append-only log of all admin actions with timestamp, admin ID, action type, and target.
    • Escort Agent Management: create and manage agent profiles; assign agents to bookings; view inspection reports.
    • Fraud Detection: view flagged accounts (multiple registrations from same device, NIN mismatch, high report count).

18.  Feature Prioritisation (MoSCoW)

Must Have (v1.0)
    • User registration, verification, and authentication
    • Listing creation, editing, and admin approval
    • Search and filter with map view
    • 1-to-1 messaging with read receipts and push notifications
    • Favourites
    • Report system
    • Escort booking with Paystack payment
    • Admin dashboard: verification, moderation, listing approval
    • Push + email + SMS notifications
    • Android and iOS builds via EAS

Should Have (v1.x)
    • Hostel ratings and reviews
    • Verified host and trusted badge display
    • Saved searches and availability alerts
    • Hostel safety ratings (water, light, security, WiFi)
    • Compare listings feature
    • Distance from campus auto-computed display
    • Web app (Expo for Web)

Could Have (v2.0)
    • Roommate matching system
    • AI-generated listing description suggestions (Claude API)
    • Smart recommendation engine
    • Voice notes in messaging
    • End-to-end encryption for messages
    • Malware scanning for uploads
    • Escrow / deposit payment model
    • Hausa / Yoruba / Igbo localisation

Won't Have (v1)
    • Group chats
    • Offline mode / background sync
    • In-app video calls
    • Landlord / tenant contract generation

End of Document — Hostel Finder SRS v2.0 — Team A — May 2026