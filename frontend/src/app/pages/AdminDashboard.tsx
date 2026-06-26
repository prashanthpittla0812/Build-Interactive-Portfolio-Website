import { useState } from "react";
import { useAuthStore } from "../../store/useAuthStore";
import { Navigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";
import { Upload, RefreshCw, LogOut } from "lucide-react";

export default function AdminDashboard() {
  const { user, logout } = useAuthStore();
  const [uploadStatus, setUploadStatus] = useState("");

  if (!user || user.role !== "ADMIN") {
    return <Navigate to="/login" replace />;
  }

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploadStatus(`Uploaded ${e.target.files[0].name} successfully! (Mock)`);
    }
  };

  const handleRebuild = () => {
    setUploadStatus("Rebuilding vector database... (Mock)");
    setTimeout(() => setUploadStatus("Rebuild complete!"), 2000);
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
            Prashanth AI Admin
          </h1>
          <Button variant="outline" className="border-white/20 text-black hover:bg-white/10 hover:text-white" onClick={logout}>
            <LogOut className="w-4 h-4 mr-2" /> Logout
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-white/5 border-white/10 text-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="w-5 h-5 text-cyan-400" />
                Knowledge Base Upload
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-400">Upload Markdown files (resume.md, projects.md) to expand the AI's knowledge.</p>
              <div className="relative">
                <Input type="file" onChange={handleUpload} className="bg-black/50 border-white/10 text-gray-300" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 text-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RefreshCw className="w-5 h-5 text-violet-400" />
                Vector DB Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-400">Re-embed all knowledge files into ChromaDB for the RAG pipeline.</p>
              <Button onClick={handleRebuild} className="w-full bg-violet-600 hover:bg-violet-500">
                Rebuild Database
              </Button>
            </CardContent>
          </Card>
        </div>

        {uploadStatus && (
          <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm">
            {uploadStatus}
          </div>
        )}
      </div>
    </div>
  );
}

// Simple internal mock for Input if not exported yet
function Input(props: any) {
  return <input {...props} className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ${props.className}`} />;
}
