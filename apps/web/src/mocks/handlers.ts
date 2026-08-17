import { http, HttpResponse, delay } from 'msw';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

// Mock Data Store
const db = {
  automations: [
    {
      id: 'auto-1',
      name: 'Deal Won → Provision Project',
      description: 'When CRM Deal = Closed Won ➔ Auto-Provision Sprint Project ➔ Generate Onboarding Tasks ➔ Emit Socket.IO Alert & Send Welcome Email',
      active: true,
      trigger: 'Deal Status Changed',
      runCount: 142,
      lastRun: new Date().toISOString()
    }
  ] as any[],
  members: [
    { id: 'usr-1', name: 'Alice Admin', email: 'alice@example.com', role: 'OWNER', teams: ['#engineering', '#leadership'], joinDate: '2023-01-15' },
    { id: 'usr-2', name: 'Bob Builder', email: 'bob@example.com', role: 'ADMIN', teams: ['#engineering'], joinDate: '2023-03-22' },
    { id: 'usr-3', name: 'Charlie Sales', email: 'charlie@example.com', role: 'MEMBER', teams: ['#sales'], joinDate: '2023-06-10' },
  ] as any[],
  auditLogs: [
    { id: 'log-1', timestamp: new Date(Date.now() - 3600000).toISOString(), actor: 'Alice Admin', action: 'ROLE_UPDATED', target: 'Bob Builder', ip: '192.168.1.1' },
    { id: 'log-2', timestamp: new Date(Date.now() - 7200000).toISOString(), actor: 'System', action: 'DEAL_WON_AUTOMATION_FIRED', target: 'Deal #4092', ip: 'internal' },
    { id: 'log-3', timestamp: new Date(Date.now() - 86400000).toISOString(), actor: 'Bob Builder', action: 'PROJECT_CREATED', target: 'Project Nexus', ip: '192.168.1.2' },
  ] as any[],
  tasks: [
    {
      id: 'task-1',
      tenantId: 'tenant-1',
      projectId: 'proj-1',
      title: 'Design Authentication Flow',
      description: 'Create wireframes and user flows for the new OAuth integration.',
      status: 'BACKLOG',
      priority: 'MEDIUM',
      reporterId: 'user-1',
      assigneeId: 'user-2',
      storyPoints: 5,
      subtasks: { total: 4, completed: 0 },
      hasDependencies: false
    },
    {
      id: 'task-2',
      tenantId: 'tenant-1',
      projectId: 'proj-1',
      title: 'Setup MSW for mocking',
      description: 'Implement MSW handlers for offline development. Ensure all CRUD operations are covered.',
      status: 'TODO',
      priority: 'HIGH',
      reporterId: 'user-1',
      storyPoints: 3,
      subtasks: { total: 5, completed: 2 },
      hasDependencies: true
    },
    {
      id: 'task-3',
      tenantId: 'tenant-1',
      projectId: 'proj-1',
      title: 'Build Kanban Board UI',
      description: 'Use dnd-kit for drag and drop. Implement 5 columns with rich cards.',
      status: 'IN_PROGRESS',
      priority: 'CRITICAL',
      reporterId: 'user-1',
      assigneeId: 'user-1',
      storyPoints: 8,
      subtasks: { total: 8, completed: 4 },
      hasDependencies: true
    },
    {
      id: 'task-4',
      tenantId: 'tenant-1',
      projectId: 'proj-1',
      title: 'Code Review: Database Schema',
      description: 'Review the Prisma schema PR for the multi-tenant architecture.',
      status: 'IN_REVIEW',
      priority: 'HIGH',
      reporterId: 'user-2',
      assigneeId: 'user-1',
      storyPoints: 2,
      subtasks: { total: 2, completed: 1 },
      hasDependencies: false
    },
    {
      id: 'task-5',
      tenantId: 'tenant-1',
      projectId: 'proj-1',
      title: 'Initialize Next.js App Router',
      description: 'Create the base structure for the new dashboard.',
      status: 'DONE',
      priority: 'MEDIUM',
      reporterId: 'user-1',
      assigneeId: 'user-1',
      storyPoints: 3,
      subtasks: { total: 3, completed: 3 },
      hasDependencies: false
    }
  ],
  deals: [
    { id: 'deal-1', tenantId: 'tenant-1', title: 'Enterprise License - Acme Corp', companyName: 'Acme Corp', value: 150000, stage: 'PROPOSAL', expectedCloseDate: '2026-09-15', probability: 70, contactName: 'John Smith', contactEmail: 'john@acme.corp', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'deal-2', tenantId: 'tenant-1', title: 'Q3 Upgrade - TechFlow', companyName: 'TechFlow', value: 45000, stage: 'NEGOTIATION', expectedCloseDate: '2026-08-20', probability: 90, contactName: 'Sarah Jenkins', contactEmail: 'sarah@techflow.io', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'deal-3', tenantId: 'tenant-1', title: 'Initial Pilot - AlphaStream', companyName: 'AlphaStream', value: 12000, stage: 'LEAD', expectedCloseDate: '2026-10-01', probability: 20, contactName: 'Mike Ross', contactEmail: 'mike@alphastream.com', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'deal-4', tenantId: 'tenant-1', title: 'Global Rollout - BetaInc', companyName: 'BetaInc', value: 350000, stage: 'QUALIFIED', expectedCloseDate: '2026-11-15', probability: 40, contactName: 'Linda Cheng', contactEmail: 'linda@betainc.co', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'deal-5', tenantId: 'tenant-1', title: 'Renewal - DeltaSystems', companyName: 'DeltaSystems', value: 85000, stage: 'WON', expectedCloseDate: '2026-07-30', probability: 100, contactName: 'Tom Hanks', contactEmail: 'tom@deltasystems.net', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'deal-6', tenantId: 'tenant-1', title: 'Cloud Migration - Epsilon', companyName: 'Epsilon', value: 210000, stage: 'PROPOSAL', expectedCloseDate: '2026-09-01', probability: 60, contactName: 'Emily Clark', contactEmail: 'emily@epsilon.io', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'deal-7', tenantId: 'tenant-1', title: 'Security Audit - ZetaSecure', companyName: 'ZetaSecure', value: 35000, stage: 'LOST', expectedCloseDate: '2026-08-01', probability: 0, contactName: 'David Kim', contactEmail: 'david@zetasecure.com', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'deal-8', tenantId: 'tenant-1', title: 'Platform Extension - Gamma', companyName: 'Gamma', value: 65000, stage: 'NEGOTIATION', expectedCloseDate: '2026-08-25', probability: 85, contactName: 'Rachel Green', contactEmail: 'rachel@gamma.net', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'deal-9', tenantId: 'tenant-1', title: 'Managed Services - Theta', companyName: 'Theta', value: 120000, stage: 'QUALIFIED', expectedCloseDate: '2026-10-15', probability: 50, contactName: 'Bruce Wayne', contactEmail: 'bruce@theta.co', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'deal-10', tenantId: 'tenant-1', title: 'Training - Sigma', companyName: 'Sigma', value: 15000, stage: 'LEAD', expectedCloseDate: '2026-11-01', probability: 10, contactName: 'Clark Kent', contactEmail: 'clark@sigma.io', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'deal-11', tenantId: 'tenant-1', title: 'Data Analytics - Omega', companyName: 'Omega', value: 95000, stage: 'PROPOSAL', expectedCloseDate: '2026-09-20', probability: 75, contactName: 'Diana Prince', contactEmail: 'diana@omega.com', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'deal-12', tenantId: 'tenant-1', title: 'Custom Integration - Kappa', companyName: 'Kappa', value: 55000, stage: 'WON', expectedCloseDate: '2026-08-10', probability: 100, contactName: 'Barry Allen', contactEmail: 'barry@kappa.net', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'deal-13', tenantId: 'tenant-1', title: 'Support Contract - Iota', companyName: 'Iota', value: 25000, stage: 'NEGOTIATION', expectedCloseDate: '2026-08-28', probability: 95, contactName: 'Arthur Curry', contactEmail: 'arthur@iota.io', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'deal-14', tenantId: 'tenant-1', title: 'Infrastructure Setup - Nu', companyName: 'Nu', value: 180000, stage: 'QUALIFIED', expectedCloseDate: '2026-12-01', probability: 30, contactName: 'Victor Stone', contactEmail: 'victor@nu.co', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'deal-15', tenantId: 'tenant-1', title: 'Licensing Expansion - Xi', companyName: 'Xi', value: 75000, stage: 'LEAD', expectedCloseDate: '2026-11-20', probability: 15, contactName: 'Hal Jordan', contactEmail: 'hal@xi.com', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'deal-16', tenantId: 'tenant-1', title: 'API Gateway - Omicron', companyName: 'Omicron', value: 40000, stage: 'LOST', expectedCloseDate: '2026-07-15', probability: 0, contactName: 'Oliver Queen', contactEmail: 'oliver@omicron.net', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  ],
  customers: [
    { id: 'cust-1', tenantId: 'tenant-1', companyName: 'Acme Corp', contactName: 'John Smith', contactEmail: 'john@acme.corp', totalSpend: 250000, status: 'Customer', healthScore: 'Healthy', lastContactedAt: new Date(Date.now() - 86400000).toISOString(), createdAt: new Date(Date.now() - 31536000000).toISOString() },
    { id: 'cust-2', tenantId: 'tenant-1', companyName: 'TechFlow', contactName: 'Sarah Jenkins', contactEmail: 'sarah@techflow.io', totalSpend: 95000, status: 'Customer', healthScore: 'Healthy', lastContactedAt: new Date(Date.now() - 172800000).toISOString(), createdAt: new Date(Date.now() - 15768000000).toISOString() },
    { id: 'cust-3', tenantId: 'tenant-1', companyName: 'AlphaStream', contactName: 'Mike Ross', contactEmail: 'mike@alphastream.com', totalSpend: 0, status: 'Active Lead', healthScore: 'Healthy', lastContactedAt: new Date(Date.now() - 432000000).toISOString(), createdAt: new Date(Date.now() - 2592000000).toISOString() },
    { id: 'cust-4', tenantId: 'tenant-1', companyName: 'ZetaSecure', contactName: 'David Kim', contactEmail: 'david@zetasecure.com', totalSpend: 15000, status: 'Churned', healthScore: 'Critical', lastContactedAt: new Date(Date.now() - 2592000000).toISOString(), createdAt: new Date(Date.now() - 31536000000).toISOString() },
    { id: 'cust-5', tenantId: 'tenant-1', companyName: 'DeltaSystems', contactName: 'Tom Hanks', contactEmail: 'tom@deltasystems.net', totalSpend: 385000, status: 'Customer', healthScore: 'Healthy', lastContactedAt: new Date(Date.now() - 3600000).toISOString(), createdAt: new Date(Date.now() - 63072000000).toISOString() },
    { id: 'cust-6', tenantId: 'tenant-1', companyName: 'Epsilon', contactName: 'Emily Clark', contactEmail: 'emily@epsilon.io', totalSpend: 0, status: 'Active Lead', healthScore: 'Healthy', lastContactedAt: new Date(Date.now() - 86400000).toISOString(), createdAt: new Date(Date.now() - 864000000).toISOString() },
    { id: 'cust-7', tenantId: 'tenant-1', companyName: 'Gamma', contactName: 'Rachel Green', contactEmail: 'rachel@gamma.net', totalSpend: 125000, status: 'Customer', healthScore: 'At Risk', lastContactedAt: new Date(Date.now() - 1209600000).toISOString(), createdAt: new Date(Date.now() - 31536000000).toISOString() },
    { id: 'cust-8', tenantId: 'tenant-1', companyName: 'Sigma', contactName: 'Clark Kent', contactEmail: 'clark@sigma.io', totalSpend: 0, status: 'Active Lead', healthScore: 'At Risk', lastContactedAt: new Date(Date.now() - 2592000000).toISOString(), createdAt: new Date(Date.now() - 2592000000).toISOString() },
    { id: 'cust-9', tenantId: 'tenant-1', companyName: 'Omega', contactName: 'Diana Prince', contactEmail: 'diana@omega.com', totalSpend: 540000, status: 'Customer', healthScore: 'Healthy', lastContactedAt: new Date(Date.now() - 172800000).toISOString(), createdAt: new Date(Date.now() - 94608000000).toISOString() },
    { id: 'cust-10', tenantId: 'tenant-1', companyName: 'Omicron', contactName: 'Oliver Queen', contactEmail: 'oliver@omicron.net', totalSpend: 25000, status: 'Churned', healthScore: 'Critical', lastContactedAt: new Date(Date.now() - 15552000000).toISOString(), createdAt: new Date(Date.now() - 31536000000).toISOString() }
  ],
  notifications: [
    { id: 'notif-1', title: 'Deal Won!', message: 'Renewal - DeltaSystems has been moved to WON.', type: 'deal', read: false, createdAt: new Date(Date.now() - 60000).toISOString(), link: '/crm' },
    { id: 'notif-2', title: 'Task Assigned', message: 'You have been assigned to "Design Authentication Flow".', type: 'task', read: false, createdAt: new Date(Date.now() - 3600000).toISOString(), link: '/projects' },
    { id: 'notif-3', title: 'System Maintenance', message: 'NexusOps will be undergoing scheduled maintenance this weekend.', type: 'system', read: true, createdAt: new Date(Date.now() - 86400000).toISOString() }
  ],
  messages: [
    { id: 'msg-1', channelId: 'chan-1', userId: 'user-2', userName: 'Sarah Smith', content: 'Hey everyone, have we reviewed the latest designs?', timestamp: new Date(Date.now() - 3600000).toISOString() },
    { id: 'msg-2', channelId: 'chan-1', userId: 'user-1', userName: 'Admin User', content: 'Yes, I just approved them.', timestamp: new Date(Date.now() - 3000000).toISOString() }
  ] as any[]
};

export const handlers = [
  // --- Auth & Tenant ---
  http.post(`${API_URL}/auth/login`, async ({ request }) => {
    await delay(400);
    const { email, password } = (await request.json()) as any;
    
    if (email === 'admin@nexusops.com' && password === 'password') {
      return HttpResponse.json({
        user: { id: 'user-1', email: 'admin@nexusops.com', name: 'Admin User' },
        token: 'mock-jwt-token-123'
      });
    }
    return new HttpResponse(JSON.stringify({ message: 'Invalid credentials' }), { status: 401 });
  }),

  http.post(`${API_URL}/auth/register`, async ({ request }) => {
    await delay(400);
    const { email, fullName } = (await request.json()) as any;
    
    return HttpResponse.json({
      user: { id: `user-${Date.now()}`, email, name: fullName || 'New User' },
      token: 'mock-jwt-token-123'
    });
  }),

  http.post(`${API_URL}/auth/google`, async () => {
    await delay(400);
    return HttpResponse.json({
      user: {
        id: "usr_google_123",
        email: "demo.user@nexusops.io",
        name: "Demo Engineer",
        avatar: "https://avatar.vercel.sh/nexusops",
        role: "OWNER"
      },
      organization: {
        id: "org_default_01",
        name: "Acme Engineering",
        slug: "acme-corp"
      },
      token: "mock-jwt-google-token"
    });
  }),

  http.post(`${API_URL}/auth/github`, async () => {
    await delay(400);
    return HttpResponse.json({
      user: {
        id: "usr_github_123",
        email: "github.user@nexusops.io",
        name: "Github Engineer",
        avatar: "https://avatar.vercel.sh/nexusops",
        role: "OWNER"
      },
      organization: {
        id: "org_default_02",
        name: "Acme Engineering",
        slug: "acme-corp"
      },
      token: "mock-jwt-github-token"
    });
  }),

  http.get(`${API_URL}/organizations`, () => {
    return HttpResponse.json([
      { id: 'tenant-1', name: 'NexusHQ', domain: 'nexushq.nexusops.com', createdAt: new Date().toISOString() },
      { id: 'tenant-2', name: 'Acme Corp', domain: 'acme.nexusops.com', createdAt: new Date().toISOString() }
    ]);
  }),

  http.get(`${API_URL}/auth/me`, () => {
    return HttpResponse.json({
      id: 'user-1',
      email: 'admin@nexusops.com',
      name: 'Admin User',
      organizations: [
        { id: 'tenant-1', name: 'NexusHQ', role: 'ADMIN', domain: 'nexushq.nexusops.com' },
        { id: 'tenant-2', name: 'Acme Corp', role: 'MEMBER', domain: 'acme.nexusops.com' }
      ]
    });
  }),

  // --- Invitations ---
  http.get(`${API_URL}/invitations/verify`, ({ request }) => {
    const url = new URL(request.url);
    const token = url.searchParams.get('token');
    
    if (!token || token === 'invalid') {
      return new HttpResponse(JSON.stringify({ message: 'Invalid or expired invitation token' }), { status: 400 });
    }

    return HttpResponse.json({
      orgName: 'Acme Corp',
      orgId: 'tenant-2',
      teamName: 'Engineering',
      role: 'MEMBER',
      email: 'newuser@company.com'
    });
  }),

  http.post(`${API_URL}/invitations/accept`, async ({ request }) => {
    const { token } = (await request.json()) as any;
    
    if (!token) {
      return new HttpResponse(JSON.stringify({ message: 'Missing token' }), { status: 400 });
    }

    return HttpResponse.json({
      message: 'Invitation accepted successfully',
      orgId: 'tenant-2'
    });
  }),

  // --- Organizations ---
  http.post(`${API_URL}/organizations`, async ({ request }) => {
    const { name, slug } = (await request.json()) as any;
    
    return HttpResponse.json({
      id: `tenant-${Date.now()}`,
      name,
      domain: `${slug}.nexusops.com`,
      createdAt: new Date().toISOString(),
      role: 'OWNER'
    }, { status: 201 });
  }),

  // --- Tasks (Jira Module) ---
  http.get(`${API_URL}/projects/:projectId/tasks`, ({ request, params }) => {
    const tenantId = request.headers.get('x-tenant-id');
    if (!tenantId) {
      return new HttpResponse('Missing x-tenant-id', { status: 401 });
    }
    
    const projectTasks = db.tasks.filter(t => t.projectId === params.projectId && t.tenantId === tenantId);
    return HttpResponse.json(projectTasks);
  }),

  http.post(`${API_URL}/tasks`, async ({ request }) => {
    const tenantId = request.headers.get('x-tenant-id');
    if (!tenantId) return new HttpResponse('Missing x-tenant-id', { status: 401 });

    const newTask = await request.json() as any;
    const task = {
      ...newTask,
      id: `task-${Date.now()}`,
      tenantId
    };
    db.tasks.push(task);
    
    return HttpResponse.json(task, { status: 201 });
  }),

  http.patch(`${API_URL}/tasks/:taskId`, async ({ request, params }) => {
    const updates = await request.json() as any;
    const taskIndex = db.tasks.findIndex(t => t.id === params.taskId);
    
    if (taskIndex > -1) {
      db.tasks[taskIndex] = { ...db.tasks[taskIndex], ...updates };
      return HttpResponse.json(db.tasks[taskIndex]);
    }
    
    return new HttpResponse('Not Found', { status: 404 });
  }),

  // --- Deals (CRM Module) ---
  http.get(`${API_URL}/crm/deals`, ({ request }) => {
    const tenantId = request.headers.get('x-tenant-id');
    if (!tenantId) return new HttpResponse('Missing x-tenant-id', { status: 401 });

    const tenantDeals = db.deals.filter(d => d.tenantId === tenantId);
    return HttpResponse.json(tenantDeals);
  }),
  
  http.patch(`${API_URL}/crm/deals/:dealId`, async ({ request, params }) => {
    const updates = await request.json() as any;
    const dealIndex = db.deals.findIndex(d => d.id === params.dealId);
    
    if (dealIndex > -1) {
      db.deals[dealIndex] = { ...db.deals[dealIndex], ...updates };
      return HttpResponse.json(db.deals[dealIndex]);
    }
    
    return new HttpResponse('Not Found', { status: 404 });
  }),

  http.post(`${API_URL}/crm/deals`, async ({ request }) => {
    const tenantId = request.headers.get('x-tenant-id');
    if (!tenantId) return new HttpResponse('Missing x-tenant-id', { status: 401 });

    const newDeal = await request.json() as any;
    const deal = {
      ...newDeal,
      id: `deal-${Date.now()}`,
      tenantId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    db.deals.push(deal);
    
    return HttpResponse.json(deal, { status: 201 });
  }),

  http.get(`${API_URL}/crm/customers`, ({ request }) => {
    const tenantId = request.headers.get('x-tenant-id');
    if (!tenantId) return new HttpResponse('Missing x-tenant-id', { status: 401 });

    const tenantCustomers = db.customers.filter(c => c.tenantId === tenantId);
    return HttpResponse.json(tenantCustomers);
  }),

  http.post(`${API_URL}/crm/customers`, async ({ request }) => {
    const tenantId = request.headers.get('x-tenant-id');
    if (!tenantId) return new HttpResponse('Missing x-tenant-id', { status: 401 });

    const newCust = await request.json() as any;
    const customer = {
      ...newCust,
      id: `cust-${Date.now()}`,
      tenantId,
      lastContactedAt: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };
    db.customers.push(customer);
    
    return HttpResponse.json(customer, { status: 201 });
  }),

  // --- Analytics Dashboard (Phase 4) ---
  http.get(`${API_URL}/analytics/overview`, () => {
    return HttpResponse.json({
      mrr: { value: 128450, delta: 14.2, trend: 'up' },
      winRate: { value: 68.4, delta: 4.1, trend: 'up' },
      velocity: { value: 42, completionRate: 94, totalTasks: 18, trend: 'up' },
      productivity: { value: 92.8, delta: -1.2, trend: 'down' }
    });
  }),
  
  http.get(`${API_URL}/analytics/revenue`, () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return HttpResponse.json(months.map((month, i) => ({
      month,
      recognized: i < 8 ? Math.floor(80 + i * 15 + Math.random() * 20) : null,
      projected: i >= 7 ? Math.floor(80 + i * 15 + Math.random() * 20) : null
    })));
  }),

  http.get(`${API_URL}/analytics/funnel`, () => {
    return HttpResponse.json([
      { stage: 'Lead', value: 100, label: '100%' },
      { stage: 'Qualified', value: 72, label: '72%' },
      { stage: 'Proposal', value: 45, label: '45%' },
      { stage: 'Negotiation', value: 28, label: '28%' },
      { stage: 'Closed Won', value: 18, label: '18%' }
    ]);
  }),

  http.get(`${API_URL}/analytics/velocity`, () => {
    const days = Array.from({ length: 14 }, (_, i) => `Day ${i + 1}`);
    const totalPoints = 120;
    return HttpResponse.json(days.map((day, i) => {
      const ideal = Math.max(0, totalPoints - (totalPoints / 14) * i);
      let actual = null;
      if (i <= 8) {
        // Actual points burn down
        actual = Math.max(0, totalPoints - (totalPoints / 14) * i + (Math.random() * 15 - 5));
      }
      return { day, ideal, actual };
    }));
  }),

  http.get(`${API_URL}/analytics/task-distribution`, () => {
    return HttpResponse.json([
      { name: 'Frontend', value: 35 },
      { name: 'Backend', value: 25 },
      { name: 'DevOps', value: 15 },
      { name: 'Design', value: 15 },
      { name: 'QA', value: 10 }
    ]);
  }),
  // --- Chat (Slack Module) ---
  http.get(`${API_URL}/chat/channels`, () => {
    return HttpResponse.json([
      { id: 'chan-1', name: 'general', type: 'channel' },
      { id: 'chan-2', name: 'engineering', type: 'channel' },
      { id: 'dm-1', name: 'Sarah Smith', type: 'dm', online: true }
    ]);
  }),
  
  http.get(`${API_URL}/chat/messages/:channelId`, ({ params }) => {
    const messages = db.messages;
    return HttpResponse.json(messages.filter((m: any) => m.channelId === params.channelId));
  }),

  http.post(`${API_URL}/chat/messages/:channelId`, async ({ request, params }) => {
    const { content, userId, userName } = await request.json() as any;
    const newMessage = {
      id: `msg-${Date.now()}`,
      channelId: params.channelId,
      userId,
      userName,
      content,
      timestamp: new Date().toISOString()
    };
    db.messages.push(newMessage);
    return HttpResponse.json(newMessage, { status: 201 });
  }),

  // --- Notifications ---
  http.get(`${API_URL}/notifications`, () => {
    return HttpResponse.json(db.notifications);
  }),

  http.patch(`${API_URL}/notifications/read-all`, () => {
    db.notifications.forEach(n => n.read = true);
    return HttpResponse.json({ success: true });
  }),

  // --- Automations (Phase 5) ---
  http.get(`${API_URL}/automations`, () => {
    return HttpResponse.json(db.automations);
  }),
  http.post(`${API_URL}/automations`, async ({ request }) => {
    const data = await request.json() as any;
    const newAutomation = {
      ...data,
      id: `auto-${Date.now()}`,
      active: true,
      runCount: 0,
      lastRun: null
    };
    db.automations.push(newAutomation);
    return HttpResponse.json(newAutomation, { status: 201 });
  }),
  http.patch(`${API_URL}/automations/:id/toggle`, ({ params }) => {
    const auto = db.automations.find(a => a.id === params.id);
    if (auto) {
      auto.active = !auto.active;
      return HttpResponse.json(auto);
    }
    return new HttpResponse(null, { status: 404 });
  }),

  // --- Members & RBAC (Phase 5) ---
  http.get(`${API_URL}/organization/members`, () => {
    return HttpResponse.json(db.members);
  }),
  http.patch(`${API_URL}/organization/members/:id/role`, async ({ request, params }) => {
    const { role } = await request.json() as any;
    const member = db.members.find(m => m.id === params.id);
    if (member) {
      member.role = role;
      return HttpResponse.json(member);
    }
    return new HttpResponse(null, { status: 404 });
  }),
  http.delete(`${API_URL}/organization/members/:id`, ({ params }) => {
    db.members = db.members.filter(m => m.id !== params.id);
    return HttpResponse.json({ success: true });
  }),

  // --- Audit Logs (Phase 5) ---
  http.get(`${API_URL}/organization/audit-logs`, () => {
    return HttpResponse.json(db.auditLogs);
  })
];
