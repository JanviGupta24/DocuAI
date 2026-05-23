"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  MessageSquare, 
  FileText, 
  Clock, 
  Trash2,
  CloudUpload,
  AlertCircle,
  CheckCircle2,
  Loader2
} from "lucide-react";
import client from "@/lib/api/client";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/Button";

export default function Dashboard() {
  const [documents, setDocuments] = useState<any[]>([]);
  const [uploading, setUploading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const { data } = await client.get("/documents");
      setDocuments(data.data);
    } catch (err) {
      console.error("Failed to fetch documents", err);
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0]) return;
    setUploading(true);
    const formData = new FormData();
    formData.append("files", e.target.files[0]);

    try {
      await client.post("/documents/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      fetchDocuments();
    } catch (err) {
      console.error("Upload failed", err);
    } finally {
      setUploading(false);
    }
  };

  const startChat = async (docId: string) => {
    try {
      const { data } = await client.post("/chat", { docIds: [docId] });
      router.push(`/chat/${data.data._id}`);
    } catch (err) {
      console.error("Failed to start chat", err);
    }
  };

  const handleDelete = async (docId: string) => {
    if (!confirm("Are you sure you want to delete this document?")) return;
    try {
      await client.delete(`/documents/${docId}`);
      fetchDocuments();
    } catch (err) {
      console.error("Failed to delete document", err);
    }
  };

  const filteredDocs = documents.filter(doc => 
    doc.originalName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-surface-900 text-white">
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto px-8 py-8 selection:bg-brand-primary/30">
        <div className="mx-auto max-w-6xl">
          {/* Header */}
          <div className="mb-10 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Your Knowledge Base</h1>
              <p className="mt-1 text-surface-400">Manage and analyze your document collection</p>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-500" />
                <input
                  type="text"
                  placeholder="Search documents..."
                  className="h-11 w-64 rounded-xl border border-white/5 bg-white/5 pl-10 pr-4 text-sm transition-all focus:border-brand-primary/50 focus:outline-none focus:ring-2 focus:ring-brand-primary/10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <label className="flex cursor-pointer items-center justify-center rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-brand-primary/90 active:scale-95 shadow-lg shadow-brand-primary/20">
                <Plus className="mr-2 h-5 w-5" />
                Upload PDF
                <input type="file" accept=".pdf" className="hidden" onChange={handleUpload} disabled={uploading} />
              </label>
            </div>
          </div>

          {/* Stats / Quick Info */}
          <div className="mb-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              { label: "Total Documents", value: documents.length, icon: FileText, color: "text-blue-400" },
              { label: "Chat Sessions", value: "12", icon: MessageSquare, color: "text-purple-400" },
              { label: "Data Usage", value: "124 MB", icon: CloudUpload, color: "text-emerald-400" },
            ].map((stat, i) => (
              <div key={i} className="glass-dark rounded-2xl p-6 border border-white/5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-surface-400">{stat.label}</p>
                    <p className="mt-1 text-2xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`rounded-xl bg-white/5 p-3 ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Upload Progress */}
          {uploading && (
            <div className="mb-8 animate-pulse rounded-2xl bg-brand-primary/5 border border-brand-primary/20 p-4">
              <div className="flex items-center space-x-3">
                <Loader2 className="h-5 w-5 animate-spin text-brand-primary" />
                <p className="text-sm font-medium text-brand-primary">Processing and indexing your document...</p>
              </div>
            </div>
          )}

          {/* Documents Grid/List */}
          <div className="glass-dark overflow-hidden rounded-3xl border border-white/5">
            <div className="border-b border-white/5 px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold">Recent Documents</h3>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
            
            <div className="divide-y divide-white/5">
              {filteredDocs.length > 0 ? (
                filteredDocs.map((doc) => (
                  <div key={doc._id} className="group flex items-center justify-between px-6 py-5 transition-colors hover:bg-white/[0.02]">
                    <div className="flex items-center space-x-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-800 text-surface-400 group-hover:bg-brand-primary/10 group-hover:text-brand-primary transition-colors">
                        <FileText className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{doc.originalName}</h4>
                        <div className="mt-1 flex items-center space-x-3 text-xs text-surface-500">
                          <span className="flex items-center">
                            <Clock className="mr-1 h-3 w-3" />
                            {new Date(doc.createdAt).toLocaleDateString()}
                          </span>
                          <span className="flex items-center">
                            <div className={`mr-1.5 h-1.5 w-1.5 rounded-full ${doc.status === 'ready' ? 'bg-emerald-500' : 'bg-yellow-500'}`} />
                            {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {doc.status === 'ready' && (
                        <Button variant="secondary" size="sm" onClick={() => startChat(doc._id)}>
                          <MessageSquare className="mr-2 h-4 w-4" />
                          Chat
                        </Button>
                      )}
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-9 w-9 p-0 rounded-lg text-surface-500 hover:text-red-400"
                        onClick={() => handleDelete(doc._id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-surface-500">
                  <div className="mb-4 rounded-full bg-white/5 p-6">
                    <CloudUpload className="h-12 w-12 opacity-20" />
                  </div>
                  <p className="text-lg font-medium">No documents found</p>
                  <p className="text-sm">Upload your first PDF to get started</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
