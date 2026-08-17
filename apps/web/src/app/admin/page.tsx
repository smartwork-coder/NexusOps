"use client";

import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/api";
import { io } from "socket.io-client";
import { Loader2, Search, Filter, MoreVertical, Check, X, RefreshCw } from "lucide-react";

type Lead = {
  _id: string;
  firstName: string;
  lastName: string;
  workEmail: string;
  companyName: string;
  teamSize: string;
  message: string;
  source: string;
  status: string;
  adminNotes?: string;
  createdAt: string;
};

export default function AdminDashboard() {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  // Fetch leads
  const { data, isLoading } = useQuery({
    queryKey: ['admin-leads'],
    queryFn: async () => {
      const response = await apiClient.get('/admin/leads?limit=100');
      return response.data.data as Lead[];
    },
  });

  // Update lead mutation
  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status, notes }: { id: string, status: string, notes?: string }) => {
      const response = await apiClient.patch(`/admin/leads/${id}/status`, { status, adminNotes: notes });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-leads'] });
    },
  });

  // WebSocket connection for real-time updates
  useEffect(() => {
    // In dev we assume API is on port 3001
    const socketUrl = process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'http://localhost:3001';
    const socket = io(socketUrl);

    socket.on('connect', () => {
      console.log('Connected to Admin WebSocket');
    });

    socket.on('admin:new_lead', (newLead) => {
      // Show toast or alert
      alert(`New lead from ${newLead.firstName} ${newLead.lastName} at ${newLead.companyName}!`);
      // Invalidate queries to refetch
      queryClient.invalidateQueries({ queryKey: ['admin-leads'] });
    });

    return () => {
      socket.disconnect();
    };
  }, [queryClient]);

  const filteredLeads = data?.filter((lead) => {
    const matchesSearch = 
      lead.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.workEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.companyName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "ALL" || lead.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  }) || [];

  const handleStatusChange = (id: string, newStatus: string) => {
    updateStatusMutation.mutate({ id, status: newStatus });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Lead Management</h1>
          <p className="text-zinc-400">View and manage inbound requests and demo inquiries.</p>
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Search leads..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-10 pl-9 pr-4 rounded-lg bg-zinc-900 border border-zinc-800 text-sm text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-10 pl-9 pr-8 rounded-lg bg-zinc-900 border border-zinc-800 text-sm text-white appearance-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
            >
              <option value="ALL">All Statuses</option>
              <option value="NEW">New</option>
              <option value="CONTACTED">Contacted</option>
              <option value="QUALIFIED">Qualified</option>
              <option value="CONVERTED">Converted</option>
              <option value="CLOSED">Closed</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-zinc-400">
            <thead className="bg-zinc-900 text-xs uppercase font-bold text-zinc-500 border-b border-zinc-800">
              <tr>
                <th className="px-6 py-4">Name / Email</th>
                <th className="px-6 py-4">Company</th>
                <th className="px-6 py-4">Source</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Date</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <Loader2 className="w-6 h-6 animate-spin text-amber-500 mx-auto" />
                  </td>
                </tr>
              ) : filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    No leads found matching your criteria.
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => (
                  <tr key={lead._id} className="border-b border-zinc-800/50 hover:bg-zinc-800/20 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-white">{lead.firstName} {lead.lastName}</div>
                      <div className="text-xs">{lead.workEmail}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-white">{lead.companyName}</div>
                      <div className="text-xs">Size: {lead.teamSize}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-zinc-800 rounded-md text-[10px] font-bold uppercase tracking-wider">
                        {lead.source.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <select 
                        value={lead.status}
                        onChange={(e) => handleStatusChange(lead._id, e.target.value)}
                        className={`text-xs font-bold px-2 py-1 rounded-md bg-zinc-900 border outline-none ${
                          lead.status === 'NEW' ? 'border-amber-500/50 text-amber-500' :
                          lead.status === 'CONTACTED' ? 'border-blue-500/50 text-blue-500' :
                          lead.status === 'CONVERTED' ? 'border-green-500/50 text-green-500' :
                          'border-zinc-700 text-zinc-300'
                        }`}
                      >
                        <option value="NEW">NEW</option>
                        <option value="CONTACTED">CONTACTED</option>
                        <option value="QUALIFIED">QUALIFIED</option>
                        <option value="CONVERTED">CONVERTED</option>
                        <option value="CLOSED">CLOSED</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-right text-xs">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => setSelectedLead(lead)}
                        className="text-xs font-medium text-amber-500 hover:text-amber-400 uppercase tracking-wider"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Lead Drawer/Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/80 backdrop-blur-sm p-4 md:p-0">
          <div className="bg-zinc-900 border-l border-zinc-800 w-full md:w-[500px] h-full overflow-y-auto animate-in slide-in-from-right duration-300 shadow-2xl relative">
            <div className="sticky top-0 bg-zinc-900/90 backdrop-blur-md p-6 border-b border-zinc-800 flex justify-between items-center z-10">
              <h2 className="text-xl font-bold text-white tracking-tight">Lead Details</h2>
              <button 
                onClick={() => setSelectedLead(null)}
                className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-zinc-500 uppercase">First Name</label>
                  <p className="font-medium text-white">{selectedLead.firstName}</p>
                </div>
                <div>
                  <label className="text-xs font-bold text-zinc-500 uppercase">Last Name</label>
                  <p className="font-medium text-white">{selectedLead.lastName}</p>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-zinc-500 uppercase">Email</label>
                <p className="font-medium text-white">
                  <a href={`mailto:${selectedLead.workEmail}`} className="text-amber-500 hover:underline">
                    {selectedLead.workEmail}
                  </a>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-zinc-500 uppercase">Company</label>
                  <p className="font-medium text-white">{selectedLead.companyName}</p>
                </div>
                <div>
                  <label className="text-xs font-bold text-zinc-500 uppercase">Team Size</label>
                  <p className="font-medium text-white">{selectedLead.teamSize}</p>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-zinc-500 uppercase">Message</label>
                <div className="mt-2 p-4 bg-black rounded-xl border border-zinc-800 text-sm whitespace-pre-wrap text-zinc-300 min-h-[100px]">
                  {selectedLead.message || <span className="text-zinc-600 italic">No message provided.</span>}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-zinc-500 uppercase mb-2 block">Admin Notes</label>
                <textarea 
                  className="w-full min-h-[120px] p-4 rounded-xl bg-black border border-zinc-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all text-white placeholder:text-zinc-600 text-sm"
                  placeholder="Add notes about this lead..."
                  defaultValue={selectedLead.adminNotes}
                  onBlur={(e) => updateStatusMutation.mutate({ 
                    id: selectedLead._id, 
                    status: selectedLead.status, 
                    notes: e.target.value 
                  })}
                />
                <p className="text-[10px] text-zinc-500 mt-2">Notes save automatically when you click away.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
