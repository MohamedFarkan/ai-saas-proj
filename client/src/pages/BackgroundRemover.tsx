import { useState } from "react";
import axios from "axios";
import { Loader2, Upload, Download, ImageIcon } from "lucide-react";

const BackgroundRemover = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [resultUrl, setResultUrl] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResultUrl("");
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("image", file);

    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/api/ai/remove-background`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setResultUrl(data.content);
    } catch (error) {
      console.error("Error removing background:", error);
      alert("Failed to remove background. Make sure the backend is running and API keys are set.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl px-8 py-12 mx-auto">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-extrabold text-gray-900">Background Removal</h1>
        <p className="text-gray-600">Upload an image and let AI remove the background instantly.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="p-8 bg-white shadow-sm rounded-2xl border border-gray-100">
          <h2 className="mb-4 text-xl font-bold">Upload Image</h2>
          <div className="relative group">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="absolute inset-0 z-10 w-full h-full opacity-0 cursor-pointer"
            />
            <div className={`flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-xl transition-colors ${preview ? 'border-indigo-400 bg-indigo-50' : 'border-gray-300 bg-gray-50 group-hover:border-indigo-400 group-hover:bg-indigo-50'}`}>
              {preview ? (
                <img src={preview} alt="Preview" className="object-contain w-full h-full p-2" />
              ) : (
                <>
                  <Upload className="w-12 h-12 mb-3 text-gray-400" />
                  <p className="text-sm text-gray-500">Click or drag and drop to upload</p>
                </>
              )}
            </div>
          </div>
          <button
            onClick={handleUpload}
            disabled={!file || loading}
            className="w-full mt-6 flex items-center justify-center gap-2 px-6 py-3 font-semibold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 disabled:opacity-50 transition-colors"
          >
            {loading ? <Loader2 className="animate-spin" /> : <ImageIcon size={20} />}
            {loading ? "Processing..." : "Remove Background"}
          </button>
        </div>

        <div className="p-8 bg-white shadow-sm rounded-2xl border border-gray-100">
          <h2 className="mb-4 text-xl font-bold">Result</h2>
          <div className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-100 rounded-xl bg-gray-50 overflow-hidden">
            {resultUrl ? (
              <img src={resultUrl} alt="Result" className="object-contain w-full h-full p-2" />
            ) : (
              <div className="text-center text-gray-400">
                <ImageIcon className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p className="text-sm">Processed image will appear here</p>
              </div>
            )}
          </div>
          {resultUrl && (
            <a
              href={resultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full mt-6 flex items-center justify-center gap-2 px-6 py-3 font-semibold text-indigo-600 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-colors"
            >
              <Download size={20} />
              Download Result
            </a>
          )}
        </div>
      </div>

      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
          <div className="p-8 bg-white rounded-2xl shadow-xl flex flex-col items-center">
            <Loader2 className="w-12 h-12 mb-4 text-indigo-600 animate-spin" />
            <p className="text-lg font-medium text-gray-900">Removing background...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default BackgroundRemover;
