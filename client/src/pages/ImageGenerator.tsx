import { useState } from "react";
import axios from "axios";
import { Loader2, Send, Download } from "lucide-react";

const ImageGenerator = () => {
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setImageUrl("");
    try {
      const { data } = await axios.post(`${import.meta.env.VITE_BASE_URL}/api/ai/image`, { prompt });
      setImageUrl(data.content);
    } catch (error) {
      console.error("Error generating image:", error);
      alert("Failed to generate image. Make sure the backend is running and API keys are set.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl px-8 py-12 mx-auto">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-extrabold text-gray-900">Image Generation</h1>
        <p className="text-gray-600">Enter a description and watch AI bring your imagination to life.</p>
      </div>

      <form onSubmit={handleGenerate} className="p-8 mb-12 bg-white shadow-sm rounded-2xl border border-gray-100">
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="e.g. A futuristic city with flying cars at sunset"
            className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none disabled:opacity-50"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 font-semibold text-white bg-purple-600 rounded-xl hover:bg-purple-700 disabled:opacity-50 transition-colors"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Send size={20} />}
            {loading ? "Generating..." : "Generate"}
          </button>
        </div>
      </form>

      {imageUrl && (
        <div className="p-8 bg-white shadow-sm rounded-2xl border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Generated Image</h2>
            <a
              href={imageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
            >
              <Download size={18} />
              Download
            </a>
          </div>
          <div className="overflow-hidden rounded-xl border border-gray-200">
            <img src={imageUrl} alt={prompt} className="w-full h-auto" />
          </div>
        </div>
      )}

      {loading && !imageUrl && (
        <div className="flex flex-col items-center justify-center p-20 bg-white shadow-sm rounded-2xl border border-gray-100">
          <Loader2 className="w-12 h-12 mb-4 text-purple-600 animate-spin" />
          <p className="text-lg font-medium text-gray-600">Creating your masterpiece...</p>
        </div>
      )}
    </div>
  );
};

export default ImageGenerator;
