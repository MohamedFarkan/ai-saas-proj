import { useState } from "react";
import axios from "axios";
import { Loader2, Send } from "lucide-react";

const ArticleGenerator = () => {
  const [prompt, setPrompt] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/api/ai/article`,
        { prompt },
      );
      setContent(data.content);
    } catch (error) {
      console.error("Error generating article:", error);
      alert("Failed to generate article.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl px-8 py-12 mx-auto">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-extrabold text-gray-900">
          Article Generator
        </h1>
        <p className="text-gray-600">
          Enter a prompt and let AI create a high-quality article for you.
        </p>
      </div>

      <form
        onSubmit={handleGenerate}
        className="p-8 mb-12 bg-white shadow-sm rounded-2xl border border-gray-100">
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="e.g. Benefits of AI in Healthcare"
            className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none disabled:opacity-50"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 font-semibold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 disabled:opacity-50">
            {loading ? (
              <Loader2 className="animate-spin" />
            ) : (
              <Send size={20} />
            )}
            {loading ? "Generating..." : "Generate"}
          </button>
        </div>
      </form>

      {content && (
        <div className="p-8 prose prose-indigo bg-white shadow-sm rounded-2xl border border-gray-100 max-w-none">
          <h2 className="mb-4 text-2xl font-bold">Generated Content</h2>
          <div className="whitespace-pre-wrap text-gray-700">{content}</div>
        </div>
      )}
    </div>
  );
};

export default ArticleGenerator;
