import { Link } from "react-router-dom";
import { FileText, Image as ImageIcon, Eraser, Search } from "lucide-react";

const tools = [
  {
    name: "Article Generator",
    description: "Create high-quality blog posts and articles in seconds with AI.",
    icon: FileText,
    href: "/generate-article",
    color: "bg-blue-100 text-blue-600",
  },
  {
    name: "Image Generation",
    description: "Generate stunning AI images from simple text prompts.",
    icon: ImageIcon,
    href: "/generate-image",
    color: "bg-purple-100 text-purple-600",
  },
  {
    name: "Background Removal",
    description: "Remove backgrounds from images instantly with AI magic.",
    icon: Eraser,
    href: "/remove-background",
    color: "bg-red-100 text-red-600",
  },
  {
    name: "Resume Analysis",
    description: "Get smart insights and optimization tips for your resume.",
    icon: Search,
    href: "/analyze-resume",
    color: "bg-green-100 text-green-600",
  },
];

const Dashboard = () => {
  return (
    <div className="max-w-6xl px-8 py-12 mx-auto">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-extrabold text-gray-900">AI-Powered SaaS Tools</h1>
        <p className="text-xl text-gray-600">Unleash your creativity with our suite of intelligent AI applications.</p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
        {tools.map((tool) => (
          <Link
            key={tool.name}
            to={tool.href}
            className="p-8 transition-all bg-white border border-gray-100 shadow-sm rounded-2xl hover:shadow-md hover:scale-[1.02]"
          >
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${tool.color}`}>
              <tool.icon size={32} />
            </div>
            <h3 className="mb-2 text-2xl font-bold text-gray-900">{tool.name}</h3>
            <p className="text-gray-600">{tool.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
