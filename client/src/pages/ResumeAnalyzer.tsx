import { useState } from "react";
import axios from "axios";
import { Loader2, Upload, FileText, CheckCircle2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const ResumeAnalyzer = () => {
  const [file, setFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setAnalysis("");
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("resume", file);

    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/api/ai/analyze-resume`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setAnalysis(data.content);
    } catch (error) {
      console.error("Error analyzing resume:", error);
      alert("Failed to analyze resume. Make sure the backend is running and API keys are set.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl px-8 py-12 mx-auto">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-extrabold text-gray-900">Resume Analysis</h1>
        <p className="text-gray-600">Upload your resume (PDF or Text) to get expert AI feedback and optimization tips.</p>
      </div>

      <div className="p-8 mb-12 bg-white shadow-sm rounded-2xl border border-gray-100">
        <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50">
          {file ? (
            <div className="flex items-center gap-4 p-4 bg-white border border-indigo-100 rounded-xl shadow-sm">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
                <FileText size={24} />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900">{file.name}</p>
                <p className="text-sm text-gray-500">{(file.size / 1024).toFixed(1)} KB</p>
              </div>
              <button
                onClick={() => setFile(null)}
                className="ml-4 text-sm text-red-500 hover:underline"
              >
                Remove
              </button>
            </div>
          ) : (
            <div className="relative w-full h-full flex flex-col items-center">
              <input
                type="file"
                accept=".pdf,.txt"
                onChange={handleFileChange}
                className="absolute inset-0 z-10 w-full h-full opacity-0 cursor-pointer"
              />
              <Upload className="w-12 h-12 mb-4 text-gray-400" />
              <p className="text-lg font-medium text-gray-700">Click to upload your resume</p>
              <p className="text-sm text-gray-500">Supports PDF and Text files</p>
            </div>
          )}
        </div>

        <button
          onClick={handleUpload}
          disabled={!file || loading}
          className="w-full mt-8 flex items-center justify-center gap-2 px-8 py-4 font-bold text-white bg-green-600 rounded-xl hover:bg-green-700 disabled:opacity-50 transition-all shadow-lg shadow-green-200"
        >
          {loading ? <Loader2 className="animate-spin" /> : <CheckCircle2 size={24} />}
          {loading ? "Analyzing Resume..." : "Start Analysis"}
        </button>
      </div>

      {analysis && (
        <div className="p-8 bg-white shadow-sm rounded-2xl border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h2 className="mb-6 text-2xl font-bold text-gray-900 border-b pb-4">Analysis Results</h2>
          <div className="prose prose-indigo max-w-none text-gray-700 leading-relaxed">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{analysis}</ReactMarkdown>
          </div>
        </div>
      )}

      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-md">
          <div className="p-10 bg-white rounded-3xl shadow-2xl flex flex-col items-center max-w-sm text-center">
            <div className="relative w-20 h-20 mb-6">
              <div className="absolute inset-0 rounded-full border-4 border-indigo-100"></div>
              <div className="absolute inset-0 rounded-full border-4 border-indigo-600 border-t-transparent animate-spin"></div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Analyzing your career...</h3>
            <p className="text-gray-500">Our AI is reading your resume and generating smart insights. This takes a few seconds.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeAnalyzer;
