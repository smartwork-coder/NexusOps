# Backend OAuth & Authentication Architecture

This document describes the design and integration contract for the backend authentication flow (Node.js/NestJS + MongoDB) that handles Google and GitHub OAuth, user reconciliation, and automated tenant provisioning for NexusOps.

## 1. Authentication Flow Overview

The frontend handles the popup/redirect UI for Google and GitHub, extracting either an `id_token` (Google) or a temporary `code` (GitHub). It then passes this credential to the backend via `POST /api/auth/[provider]`.

### A. Google OAuth Verification (`POST /api/auth/google`)
1. **Payload:** `{ token: string }`
2. **Verification:**
   Use the `google-auth-library` to securely verify the signature and audience of the token.
   ```typescript
   import { OAuth2Client } from 'google-auth-library';
   
   const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
   const ticket = await client.verifyIdToken({
     idToken: token,
     audience: process.env.GOOGLE_CLIENT_ID,
   });
   
   const payload = ticket.getPayload();
   // Extracts: payload.sub (Google ID), payload.email, payload.name, payload.picture
   ```

### B. GitHub OAuth Flow (`POST /api/auth/github`)
1. **Payload:** `{ code: string }`
2. **Exchange Code for Access Token:**
   The backend must make a server-to-server POST request to GitHub to exchange the `code` for an `access_token`.
   ```typescript
   const tokenResponse = await axios.post('https://github.com/login/oauth/access_token', {
     client_id: process.env.GITHUB_CLIENT_ID,
     client_secret: process.env.GITHUB_CLIENT_SECRET,
     code,
   }, { headers: { Accept: 'application/json' } });
   
   const { access_token } = tokenResponse.data;
   ```
3. **Fetch User Profile:**
   Use the `access_token` to fetch the user's details from GitHub.
   ```typescript
   const userResponse = await axios.get('https://api.github.com/user', {
     headers: { Authorization: `Bearer ${access_token}` }
   });
   // userResponse.data contains id, email, name, avatar_url
   ```

---

## 2. MongoDB Schema Design & User Reconciliation

Once the external provider identity is resolved, the backend must reconcile it with the primary database.

### Core Schemas (Mongoose)

**User Schema**
```typescript
const UserSchema = new Schema({
  email: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  avatar: { type: String },
  googleId: { type: String, sparse: true, unique: true },
  githubId: { type: String, sparse: true, unique: true },
  createdAt: { type: Date, default: Date.now }
});
```

**Organization (Tenant) Schema**
```typescript
const OrganizationSchema = new Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  ownerId: { type: Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});
```

**OrgMember (Multi-Tenant Mapping) Schema**
```typescript
const OrgMemberSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
  orgId: { type: Schema.Types.ObjectId, ref: 'Organization' },
  role: { type: String, enum: ['OWNER', 'ADMIN', 'MANAGER', 'MEMBER', 'VIEWER'], default: 'MEMBER' }
});
// Compound index ensures a user is added to an org only once
OrgMemberSchema.index({ userId: 1, orgId: 1 }, { unique: true });
```

---

## 3. The Reconciliation Algorithm

When the backend receives the verified profile (Email, Name, Provider ID), execute the following logic:

### Existing User Lookup
1. Find the user by `googleId` (or `githubId`).
2. If not found, attempt to find the user by `email` (Account Linking).
3. If found:
   - Update their `googleId`/`githubId` if it was missing (links the new provider to the existing account).
   - Fetch their primary `Organization` via the `OrgMember` collection.
   - Generate a JWT Session Token.
   - Return `{ user, organization, token }`.

### New User Registration (Auto-Provisioning)
If the user does not exist:
1. **Create User:** Insert a new document into `users`.
2. **Auto-Provision Tenant:** 
   - Generate a default organization (e.g., `"${name}'s Workspace"`).
   - Generate a unique slug (e.g., `jane-doe-workspace-1234`).
   - Insert into `organizations`.
3. **Assign Role:**
   - Create an `OrgMember` document linking the new User to the new Organization with the role `OWNER`.
4. **Issue Session:** Generate a JWT and return the payload.

---

## 4. Security & JWT Strategy

- **Token Secret:** Sign the JWT using a strong `JWT_SECRET`.
- **Payload Contents:** Ensure the JWT payload ONLY contains non-sensitive data (e.g., `userId`, `email`). Do not embed massive tenant lists inside the JWT to prevent payload bloat.
- **Tenant Validation:** Every protected API route should expect an `x-tenant-id` header. The backend middleware must verify that the requesting `userId` (from the JWT) exists in the `OrgMember` collection for the requested `x-tenant-id`.
