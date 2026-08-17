import { FooterSection } from "@/components/landing/footer-section";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function TermsPage() {
  return (
    <main className="relative w-full min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 md:px-6 py-8 max-w-4xl mt-19">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">NexusOps Enterprise Master Subscription Agreement (Terms of Service)</h1>
        <p className="text-zinc-500 mb-8 text-sm">
          Effective Date: August 17, 2026<br/>
          Last Updated: August 17, 2026
        </p>

        <div className="space-y-8 text-zinc-300 leading-relaxed">
          <p className="font-semibold text-white">
            PLEASE READ THIS MASTER SUBSCRIPTION AGREEMENT (“AGREEMENT”) CAREFULLY BEFORE ACCESSING OR USING THE NEXUSOPS ENTERPRISE PLATFORM. BY EXECUTING AN ORDER FORM, CLICKING “I AGREE”, CREATING A WORKSPACE, OR ACCESSING THE SERVICES, YOU (“CUSTOMER” OR “SUBSCRIBER”) AGREE TO BE BOUND BY ALL TERMS AND CONDITIONS HEREIN. IF YOU ARE ENTERING INTO THIS AGREEMENT ON BEHALF OF A COMPANY OR LEGAL ENTITY, YOU REPRESENT THAT YOU HAVE THE AUTHORITY TO BIND SUCH ENTITY.
          </p>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">1. Definitions</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>“Account”</strong> means a unique account established by or on behalf of Customer to enable its Authorized Users to access and utilize the Services.</li>
              <li><strong>“Affiliate”</strong> means any entity that directly or indirectly controls, is controlled by, or is under common control with the subject entity.</li>
              <li><strong>“Authorized User”</strong> means an identified employee, contractor, agent, or representative of Customer who is registered to use the Platform under Customer’s subscription.</li>
              <li><strong>“Customer Data”</strong> means all electronic data, text, files, project boards, CRM records, chat communications, documents, or other material submitted, uploaded, or transmitted to the Services by Customer or Authorized Users.</li>
              <li><strong>“Documentation”</strong> means the technical user guides, API specifications, and operational manuals made available by NexusOps.</li>
              <li><strong>“Order Form”</strong> means the ordering document, online checkout, or enterprise quote specifying the Services, fees, tier limits, and subscription terms.</li>
              <li><strong>“Platform” / “Services”</strong> means the NexusOps multi-tenant SaaS application, API gateway, WebSocket engine, automation queues, and related software solutions.</li>
              <li><strong>“Tenant Workspace”</strong> means the logically isolated data partition, configuration environment, and path/subdomain allocated to Customer (e.g., nexusops.io/workspace/[orgSlug]).</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">2. Multi-Tenant Provisioning & Scope of Service</h2>
            <h3 className="text-lg font-medium text-zinc-100">2.1 Multi-Tenant Logical Isolation</h3>
            <p>NexusOps provides a multi-tenant cloud software architecture. NexusOps shall maintain strict logical tenant boundaries, data encryption, and access controls ensuring Customer Data is isolated from other tenants across databases, cache layers, real-time message rooms, and background queues.</p>
            
            <h3 className="text-lg font-medium text-zinc-100">2.2 Provision of Services</h3>
            <p>NexusOps grants Customer a non-exclusive, non-transferable (except as permitted under Section 13), worldwide right to access and utilize the Services in accordance with this Agreement, the applicable Order Form, and the Documentation during the Subscription Term.</p>

            <h3 className="text-lg font-medium text-zinc-100">2.3 Service Level Agreement (SLA)</h3>
            <p>For Enterprise and Growth tier subscriptions, NexusOps guarantees a 99.9% Monthly Service Uptime (excluding scheduled maintenance windows communicated at least 48 hours in advance). In the event of an SLA breach, Customer shall be eligible for proportional service credits as defined in the Enterprise SLA Schedule.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">3. Authorized Use, RBAC, and Responsibilities</h2>
            <h3 className="text-lg font-medium text-zinc-100">3.1 Customer Responsibilities</h3>
            <p>Customer is solely responsible for:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>The accuracy, quality, and legality of all Customer Data.</li>
              <li>Managing Role-Based Access Control (RBAC) permissions (Owner, Admin, Member, Viewer) assigned to Authorized Users.</li>
              <li>Maintaining the strict confidentiality of all login credentials and API keys.</li>
              <li>Ensuring compliance with all applicable local, national, and international laws, including data privacy and export control regulations.</li>
            </ul>

            <h3 className="text-lg font-medium text-zinc-100">3.2 Acceptable Use Restrictions</h3>
            <p>Customer and its Authorized Users shall NOT:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Reverse engineer, decompile, disassemble, or derive source code from the Platform.</li>
              <li>Probe, scan, or test the vulnerability of the Platform, or breach any security or authentication measures without express written authorization.</li>
              <li>Introduce viruses, worms, malware, Trojan horses, or malicious scripts.</li>
              <li>Use the Platform to transmit unsolicited commercial messages (SPAM) or harass, defame, or infringe upon third-party intellectual property.</li>
              <li>Circumvent rate limits, tenant boundaries, or concurrency restrictions.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">4. Fees, Billing, and Subscription Plans</h2>
            <h3 className="text-lg font-medium text-zinc-100">4.1 Payment Terms</h3>
            <p>Customer agrees to pay all fees specified in the applicable Order Form or plan tier (Starter, Growth, Enterprise). All fees are non-refundable except as expressly provided herein.</p>

            <h3 className="text-lg font-medium text-zinc-100">4.2 Invoicing and Renewal</h3>
            <p>Subscriptions automatically renew for successive renewal terms equal to the expiring term unless either party provides written notice of non-renewal at least thirty (30) days prior to the expiration date.</p>

            <h3 className="text-lg font-medium text-zinc-100">4.3 Taxes</h3>
            <p>Fees do not include any local, state, federal, or foreign taxes, levies, or duties. Customer is responsible for paying all applicable taxes associated with its purchases.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">5. Intellectual Property & Proprietary Rights</h2>
            <h3 className="text-lg font-medium text-zinc-100">5.1 NexusOps Intellectual Property</h3>
            <p>NexusOps and its licensors retain all right, title, and interest in and to the Platform, including all underlying software, algorithms, UI components, APIs, machine learning models, trademarks, and all improvements, modifications, or derivative works.</p>

            <h3 className="text-lg font-medium text-zinc-100">5.2 Customer Data Ownership</h3>
            <p>Customer retains all right, title, and interest in and to all Customer Data. Customer grants NexusOps a limited, revocable, non-exclusive license to host, copy, process, and transmit Customer Data solely to provide, secure, and maintain the Services.</p>

            <h3 className="text-lg font-medium text-zinc-100">5.3 Feedback</h3>
            <p>If Customer provides feedback, feature requests, or suggestions to NexusOps, NexusOps may freely use and incorporate such feedback without restriction or financial obligation.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">6. Confidentiality & Security Standards</h2>
            <h3 className="text-lg font-medium text-zinc-100">6.1 Confidential Information</h3>
            <p>Each party agrees to hold the other party’s Confidential Information in strict confidence, exercising at least the same degree of care it uses for its own confidential information (and not less than a reasonable standard of care).</p>

            <h3 className="text-lg font-medium text-zinc-100">6.2 Information Security Program</h3>
            <p>NexusOps shall maintain industry-standard physical, technical, and organizational safeguards, including:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Encryption at Rest:</strong> AES-256 encryption for all databases and file storage.</li>
              <li><strong>Encryption in Transit:</strong> TLS 1.3 encryption across all public endpoints, API calls, and WebSockets.</li>
              <li><strong>Access Controls:</strong> Least-privilege access, multi-factor authentication (MFA), and automated audit logging.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">7. Warranties and Disclaimers</h2>
            <h3 className="text-lg font-medium text-zinc-100">7.1 Mutual Warranty</h3>
            <p>Each party represents and warrants that it has the legal power and authority to enter into this Agreement.</p>

            <h3 className="text-lg font-medium text-zinc-100">7.2 Performance Warranty</h3>
            <p>NexusOps warrants that the Platform will perform substantially in accordance with the Documentation under normal operating conditions.</p>

            <h3 className="text-lg font-medium text-zinc-100">7.3 Disclaimer</h3>
            <p className="uppercase">EXCEPT AS EXPRESSLY STATED HEREIN, THE SERVICES ARE PROVIDED “AS IS” AND “AS AVAILABLE”. NEXUSOPS DISCLAIMS ALL OTHER WARRANTIES, EXPRESS OR IMPLIED, STATUTORY OR OTHERWISE, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">8. Limitation of Liability</h2>
            <h3 className="text-lg font-medium text-zinc-100">8.1 Consequential Damages Waiver</h3>
            <p className="uppercase">NEITHER PARTY SHALL BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOSS OF PROFITS, DATA, GOODWILL, OR BUSINESS INTERRUPTION, REGARDLESS OF THE THEORY OF LIABILITY.</p>

            <h3 className="text-lg font-medium text-zinc-100">8.2 Aggregate Liability Cap</h3>
            <p className="uppercase">EXCEPT FOR GROSS NEGLIGENCE, WILLFUL MISCONDUCT, OR INDEMNIFICATION OBLIGATIONS, EACH PARTY’S TOTAL AGGREGATE LIABILITY ARISING OUT OF OR RELATING TO THIS AGREEMENT SHALL NOT EXCEED THE TOTAL FEES PAID OR PAYABLE BY CUSTOMER IN THE TWELVE (12) MONTHS PRECEDING THE INCIDENT.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">9. Indemnification</h2>
            <h3 className="text-lg font-medium text-zinc-100">9.1 NexusOps Indemnification</h3>
            <p>NexusOps shall defend Customer against any third-party claim alleging that the Platform infringes any valid patent, copyright, or trademark, and shall indemnify Customer for reasonable legal fees and damages awarded by a court of competent jurisdiction.</p>

            <h3 className="text-lg font-medium text-zinc-100">9.2 Customer Indemnification</h3>
            <p>Customer shall defend and indemnify NexusOps against any claim arising from Customer Data, unlawful use of the Platform, or breach of Section 3.2.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">10. Term, Suspension, and Termination</h2>
            <h3 className="text-lg font-medium text-zinc-100">10.1 Term</h3>
            <p>This Agreement commences on the Effective Date and continues until all subscriptions have expired or been terminated.</p>

            <h3 className="text-lg font-medium text-zinc-100">10.2 Termination for Cause</h3>
            <p>Either party may terminate this Agreement:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Upon thirty (30) days’ written notice if the other party materially breaches this Agreement and fails to cure the breach within such period.</li>
              <li>Immediately if the other party becomes insolvent or subject to bankruptcy proceedings.</li>
            </ul>

            <h3 className="text-lg font-medium text-zinc-100">10.3 Post-Termination Data Retention & Deletion</h3>
            <p>Upon termination, Customer shall have thirty (30) days to export Customer Data via platform export tools or APIs. Following this grace period, NexusOps shall permanently purge Customer Data in accordance with its secure data destruction procedures.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">11. Dispute Resolution & Governing Law</h2>
            <p>This Agreement shall be governed by and construed in accordance with the laws of the State of Delaware (or applicable jurisdiction agreed upon in the Order Form), without regard to its conflict of law principles. Any legal action or proceeding shall be brought exclusively in state or federal courts located within that jurisdiction.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">12. Contact & Administrative Inquiries</h2>
            <p>For legal notices, billing inquiries, or administrative concerns, contact:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Legal Department:</strong> legal@nexusops.io</li>
              <li><strong>Superadmin & Escalations:</strong> smartworksetup.biz@gmail.com</li>
            </ul>
          </section>
        </div>
      </div>
      <FooterSection />
    </main>
  );
}
