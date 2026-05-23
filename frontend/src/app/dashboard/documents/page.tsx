"use client";

import { useEffect, useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { 
  Files, 
  Search, 
  Plus, 
  MoreVertical, 
  FileText, 
  Clock, 
  Trash2, 
  MessageSquare,
  CloudUpload,
  Loader2
} from "lucide-react";
import client from "@/lib/api/client";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";

export default function DocumentsPage() {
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
    if (!confirm("Are you sure?")) return;
    try {
      await client.delete(`/documents/${docId}`);
      fetchDocuments();
    } catch (err) {
      console.error("Failed to delete", err);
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
          <div className="mb-10 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Documents</h1>
              <p className="mt-1 text-surface-400">Manage your uploaded PDF knowledge base</p>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-500" />
                <input
                  type="text"
                  placeholder="Filter documents..."
                  className="h-11 w-64 rounded-xl border border-white/5 bg-white/5 pl-10 pr-4 text-sm transition-all focus:border-brand-primary/50 focus:outline-none focus:ring-2 focus:ring-brand-primary/10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <label className="flex cursor-pointer items-center justify-center rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-brand-primary/90 active:scale-95 shadow-lg shadow-brand-primary/20">
                <Plus className="mr-2 h-5 w-5" />
                Add New
                <input type="file" accept=".pdf" className="hidden" onChange={handleUpload} disabled={uploading} />
              </label>
            </div>
          </div>

          {uploading && (
            <div className="mb-8 flex items-center space-x-3 rounded-2xl bg-brand-primary/5 border border-brand-primary/20 p-4 animate-pulse">
                <Loader2 className="h-5 w-5 animate-spin text-brand-primary" />
                <p className="text-sm font-medium text-brand-primary">Uploading and indexing document...</p>
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDocs.length > 0 ? (
              filteredDocs.map((doc) => (
                <div key={doc._id} className="glass-dark group relative rounded-3xl border border-white/5 p-6 transition-all hover:border-brand-primary/30 hover:bg-white/[0.04]">
                  <div className="mb-4 flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-800 text-surface-400 group-hover:bg-brand-primary/10 group-hover:text-brand-primary transition-colors">
                      <FileText className="h-6 w-6" />
                    </div>
                    <button onClick={() => handleDelete(doc._id)} className="rounded-lg p-2 text-surface-500 hover:bg-red-500/10 hover:text-red-400 transition-colors">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                  
                  <h3 className="mb-1 truncate font-bold text-white" title={doc.originalName}>{doc.originalName}</h3>
                  <div className="mb-6 flex items-center space-x-3 text-[11px] font-medium text-surface-500">
                    <span className="flex items-center">
                        <Clock className="mr-1 h-3 w-3" />
                        {new Date(doc.createdAt).toLocaleDateString()}
                    </span>
                    <span className={`rounded-full px-2 py-0.5 text-[9px] uppercase tracking-wider ${doc.status === 'ready' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-yellow-500/10 text-yellow-400'}`}>
                        {doc.status}
                    </span>
                  </div>

                  <Button 
                    className="w-full" 
                    variant={doc.status === 'ready' ? 'primary' : 'ghost'} 
                    disabled={doc.status !== 'ready'}
                    onClick={() => startChat(doc._id)}
                  >
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Chat with Data
                  </Button>
                </div>
              ))
            ) : (
                <div className="col-span-full py-32 text-center flex flex-col items-center">
                    <div className="mb-6 rounded-full bg-white/5 p-10">
                        <CloudUpload className="h-16 w-16 text-surface-700" />
                    </div>
                    <h3 className="text-2xl font-bold">No documents found</h3>
                    <p className="mt-2 text-surface-500 max-w-sm">Upload your first PDF to begin your private local-first RAG analysis.</p>
                </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
