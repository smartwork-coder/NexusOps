import { FooterSection } from "@/components/landing/footer-section";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPage() {
  return (
    <main className="relative w-full min-h-screen bg-black text-white">

      <div className="container mx-auto px-4 md:px-6 py-8 max-w-4xl mt-19">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">NexusOps Global Privacy Policy & Data Processing Standards</h1>
        <p className="text-zinc-500 mb-8 text-sm">
          Effective Date: August 17, 2026<br/>
          Last Updated: August 17, 2026
        </p>

        <div className="space-y-8 text-zinc-300 leading-relaxed">
          <p className="text-white">
            NexusOps (“NexusOps”, “we”, “us”, or “our”) is committed to safeguarding personal and organizational data across our multi-tenant SaaS platform. This Privacy Policy details how we collect, process, store, disclose, and protect personal information when you interact with our website, application, APIs, and real-time communication networks.
          </p>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">1. Roles: Data Controller vs. Data Processor</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>NexusOps as a Data Processor:</strong> When hosting enterprise tenant workspaces, user project boards, CRM records, messages, and task files, NexusOps acts as a Data Processor on behalf of our enterprise customers (the Data Controllers).</li>
              <li><strong>NexusOps as a Data Controller:</strong> We act as a Data Controller for our marketing website visitors, billing accounts, demo/sales inquiries, and administrative access logs.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">2. Categories of Information We Collect</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-zinc-700">
                    <th className="py-3 px-4 font-medium text-white">Category</th>
                    <th className="py-3 px-4 font-medium text-white">Data Elements</th>
                    <th className="py-3 px-4 font-medium text-white">Source</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800">
                  <tr className="hover:bg-zinc-900/50">
                    <td className="py-3 px-4 font-medium text-zinc-200">Account & Authentication Data</td>
                    <td className="py-3 px-4 text-zinc-400">Full Name, Email, Profile Avatar, Google ID, GitHub ID, Password hashes (salted), RBAC Role.</td>
                    <td className="py-3 px-4 text-zinc-400">OAuth Identity Providers (Google, GitHub) or direct user registration.</td>
                  </tr>
                  <tr className="hover:bg-zinc-900/50">
                    <td className="py-3 px-4 font-medium text-zinc-200">Enterprise Workspace Data</td>
                    <td className="py-3 px-4 text-zinc-400">Organization Name, Tenant Slug, Custom Domains, Team Memberships, Audit Logs.</td>
                    <td className="py-3 px-4 text-zinc-400">Tenant Administrator setup.</td>
                  </tr>
                  <tr className="hover:bg-zinc-900/50">
                    <td className="py-3 px-4 font-medium text-zinc-200">Operational Customer Data</td>
                    <td className="py-3 px-4 text-zinc-400">Tasks, Kanban columns, Sprint Story Points, CRM Deals, Lead details, Chat Messages, File Attachments.</td>
                    <td className="py-3 px-4 text-zinc-400">Customer usage of the Platform.</td>
                  </tr>
                  <tr className="hover:bg-zinc-900/50">
                    <td className="py-3 px-4 font-medium text-zinc-200">Lead Capture & Demo Inquiries</td>
                    <td className="py-3 px-4 text-zinc-400">First Name, Last Name, Work Email, Company Name, Team Size, Inbound Messages.</td>
                    <td className="py-3 px-4 text-zinc-400">Landing page "Request Demo" and "Contact Sales" forms.</td>
                  </tr>
                  <tr className="hover:bg-zinc-900/50">
                    <td className="py-3 px-4 font-medium text-zinc-200">Telemetry & Technical Data</td>
                    <td className="py-3 px-4 text-zinc-400">IP Address, Browser User-Agent, Device Type, Referring URL, Error Stack Traces, WebSocket connection states.</td>
                    <td className="py-3 px-4 text-zinc-400">Automated server logs, monitoring tools (Sentry, Prometheus).</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">3. Purpose and Legal Basis for Processing</h2>
            <p>We process personal information under the following legal bases pursuant to the General Data Protection Regulation (GDPR) and applicable data protection laws:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Performance of a Contract:</strong> To provision tenant workspaces, authenticate sessions, process real-time WebSocket communications, and execute automated event pipelines (BullMQ / Kafka).</li>
              <li><strong>Legitimate Interests:</strong> To prevent fraud, secure platform infrastructure, monitor application performance, and provide product support.</li>
              <li><strong>Consent:</strong> To send sales follow-ups when requested via landing page forms, or to process optional cookies and analytics.</li>
              <li><strong>Legal Compliance:</strong> To maintain tax records, audit logs, and comply with regulatory requirements.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">4. Multi-Tenant Data Isolation & Security Architecture</h2>
            <p>NexusOps enforces enterprise-grade security controls:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Strict Logical Separation:</strong> Tenant data is partitioned at the database query level via indexed organizationId matching and validated server-side by TenantGuard.</li>
              <li><strong>Zero Cross-Tenant Leakage:</strong> WebSocket channels and chat rooms are locked to authenticated tenant identifiers (org_${'{'}orgId{'}'}).</li>
              <li><strong>Encryption Standards:</strong> All data in transit is encrypted using TLS 1.3. All persistent data (MongoDB, Redis, S3) is encrypted at rest using AES-256.</li>
              <li><strong>Access Control:</strong> Platform engineers and staff do not access Customer Data unless explicitly authorized for troubleshooting or required by law.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">5. Third-Party Sub-Processors and Service Providers</h2>
            <p>We share data only with verified sub-processors bound by strict Data Processing Addendums (DPAs):</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Amazon Web Services (AWS):</strong> Cloud Infrastructure, S3 Attachment Storage, CDN (United States / Global)</li>
              <li><strong>MongoDB Atlas:</strong> Managed Database Hosting (United States / Global)</li>
              <li><strong>Redis Cloud:</strong> Real-time Cache, Queue Management, Socket Adapter (United States / Global)</li>
              <li><strong>Google Cloud Platform:</strong> OAuth 2.0 Identity Verification (United States / Global)</li>
              <li><strong>GitHub:</strong> OAuth 2.0 Identity Verification (United States / Global)</li>
              <li><strong>Sentry / Prometheus:</strong> Application Error Tracking & Performance Monitoring (United States)</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">6. International Data Transfers</h2>
            <p>If Customer Data originating in the European Economic Area (EEA), United Kingdom, or Switzerland is transferred outside these regions, NexusOps ensures compliance via Standard Contractual Clauses (SCCs) approved by the European Commission, combined with technical encryption measures.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">7. Data Retention & Deletion</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Active Accounts:</strong> We retain Customer Data for as long as the Customer maintains an active subscription.</li>
              <li><strong>Inactivity & Post-Termination:</strong> Upon workspace cancellation, data is retained for thirty (30) days to permit export, after which it is permanently purged across primary databases and backup cycles.</li>
              <li><strong>Lead / Sales Records:</strong> Demo inquiries and contact forms are retained for eighteen (18) months unless deletion is requested earlier.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">8. Your Rights (GDPR, CCPA/CPRA, and Global Privacy Rights)</h2>
            <p>Depending on your jurisdiction, you may exercise the following rights:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Right to Access & Portability:</strong> Request a copy of your personal information in a structured, machine-readable format.</li>
              <li><strong>Right to Rectification:</strong> Update or correct inaccurate personal details.</li>
              <li><strong>Right to Erasure (“Right to be Forgotten”):</strong> Request deletion of your personal data when no longer legally required.</li>
              <li><strong>Right to Restrict or Object to Processing:</strong> Object to automated processing or direct marketing.</li>
              <li><strong>Non-Discrimination:</strong> We will not discriminate against you for exercising any applicable privacy rights.</li>
            </ul>
            <p>To exercise these rights, email: smartworksetup.biz@gmail.com</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">9. Cookies and Tracking Technologies</h2>
            <p>NexusOps uses strictly necessary session cookies for authentication, CSRF protection, and tenant state preservation. We do not sell personal information or share personal data with third-party behavioral advertising networks.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">10. Contacting the Data Protection Officer (DPO)</h2>
            <p>For inquiries regarding this Privacy Policy, enterprise DPAs, or data subject requests:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Data Protection Officer:</strong> smartworksetup.biz@gmail.com</li>
              <li><strong>Security & Compliance:</strong> security@nexusops.io</li>
              <li><strong>Mailing Address:</strong> NexusOps Enterprise SaaS, Legal & Compliance Group</li>
            </ul>
          </section>
        </div>
      </div>
      <FooterSection />
    </main>
  );
}
