import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LenisProvider } from "@/components/LenisProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  getStoredProducts,
  saveProducts,
  getStoredProjects,
  saveProjects,
  getStoredBlogs,
  saveBlogs,
  getStoredInquiries,
  saveInquiries,
  ProductCategory,
  ProjectItem,
  BlogPost,
  Inquiry,
} from "@/lib/data-store";
import {
  Shield,
  Layers,
  Briefcase,
  FileText,
  MessageSquare,
  Plus,
  Trash2,
  Edit2,
  CheckCircle,
  Clock,
  X,
  Save,
  Upload,
  Image as ImageIcon,
  Link as LinkIcon,
} from "lucide-react";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Admin Portal | Forms & Guise CMS" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminDashboard,
});

type TabType = "inquiries" | "products" | "projects" | "blogs";

// Architectural Image Presets for 1-click Admin Selection
const IMAGE_PRESETS = [
  { label: "Concealed Door", url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80" },
  { label: "Sliding Glass", url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80" },
  { label: "Shower Partition", url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80" },
  { label: "Door Hardware", url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80" },
  { label: "Luxury Penthouse", url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80" },
];

function AdminDashboard() {
  const [tab, setTab] = useState<TabType>("inquiries");

  // Main Stores State
  const [products, setProductsState] = useState<ProductCategory[]>(getStoredProducts());
  const [projects, setProjectsState] = useState<ProjectItem[]>(getStoredProjects());
  const [blogs, setBlogsState] = useState<BlogPost[]>(getStoredBlogs());
  const [inquiries, setInquiriesState] = useState<Inquiry[]>(getStoredInquiries());

  // Modal & Form States
  const [editProduct, setEditProduct] = useState<ProductCategory | null>(null);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newCategory, setNewCategory] = useState({
    title: "",
    categoryNumber: "PAGE 10.0",
    tagline: "",
    description: "",
    seoMatter: "",
    coverImage: IMAGE_PRESETS[0].url,
  });

  const [editProject, setEditProject] = useState<ProjectItem | null>(null);
  const [showAddProject, setShowAddProject] = useState(false);
  const [newProject, setNewProject] = useState({
    title: "",
    location: "Dubai, UAE",
    year: "2026",
    category: "Concealed Doors",
    description: "",
    coverImage: IMAGE_PRESETS[4].url,
  });

  const [editBlog, setEditBlog] = useState<BlogPost | null>(null);
  const [showAddBlog, setShowAddBlog] = useState(false);
  const [newBlog, setNewBlog] = useState({
    title: "",
    category: "Architecture & Design",
    readTime: "5 min read",
    author: "Forms & Guise Team",
    summary: "",
    content: "",
    coverImage: IMAGE_PRESETS[1].url,
  });

  // FileReader helper for local image uploads
  const handleLocalImageUpload = (file: File, onDone: (dataUrl: string) => void) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        onDone(e.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  // -------------------------------------------------------------
  // PRODUCTS CRUD
  // -------------------------------------------------------------
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editProduct) return;

    const updated = products.map((p) => (p.id === editProduct.id ? editProduct : p));
    setProductsState(updated);
    saveProducts(updated);
    setEditProduct(null);
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategory.title) return;

    const slug = newCategory.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const created: ProductCategory = {
      id: `cat-${Date.now()}`,
      slug,
      ...newCategory,
      subCategories: [
        {
          id: "1.1",
          name: `${newCategory.title} Standard`,
          code: `FG-${slug.toUpperCase()}-1`,
          description: newCategory.description,
          features: ["Architectural grade", "Concealed flush mounting"],
          image: newCategory.coverImage,
          gallery: [newCategory.coverImage],
        },
      ],
    };

    const updated = [...products, created];
    setProductsState(updated);
    saveProducts(updated);
    setShowAddProduct(false);
    setNewCategory({
      title: "",
      categoryNumber: "PAGE 10.0",
      tagline: "",
      description: "",
      seoMatter: "",
      coverImage: IMAGE_PRESETS[0].url,
    });
  };

  const handleDeleteProduct = (id: string) => {
    const updated = products.filter((p) => p.id !== id);
    setProductsState(updated);
    saveProducts(updated);
  };

  // -------------------------------------------------------------
  // PROJECTS CRUD
  // -------------------------------------------------------------
  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editProject) return;

    const updated = projects.map((p) => (p.id === editProject.id ? editProject : p));
    setProjectsState(updated);
    saveProjects(updated);
    setEditProject(null);
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.title) return;

    const created: ProjectItem = {
      id: `proj-${Date.now()}`,
      ...newProject,
      gallery: [newProject.coverImage],
    };

    const updated = [created, ...projects];
    setProjectsState(updated);
    saveProjects(updated);
    setShowAddProject(false);
    setNewProject({
      title: "",
      location: "Dubai, UAE",
      year: "2026",
      category: "Concealed Doors",
      description: "",
      coverImage: IMAGE_PRESETS[4].url,
    });
  };

  const handleDeleteProject = (id: string) => {
    const updated = projects.filter((p) => p.id !== id);
    setProjectsState(updated);
    saveProjects(updated);
  };

  // -------------------------------------------------------------
  // BLOGS CRUD
  // -------------------------------------------------------------
  const handleSaveBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editBlog) return;

    const updated = blogs.map((b) => (b.id === editBlog.id ? editBlog : b));
    setBlogsState(updated);
    saveBlogs(updated);
    setEditBlog(null);
  };

  const handleAddBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBlog.title || !newBlog.summary) return;

    const slug = newBlog.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const created: BlogPost = {
      id: `b-${Date.now()}`,
      slug,
      date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      ...newBlog,
    };

    const updated = [created, ...blogs];
    setBlogsState(updated);
    saveBlogs(updated);
    setShowAddBlog(false);
    setNewBlog({
      title: "",
      category: "Architecture & Design",
      readTime: "5 min read",
      author: "Forms & Guise Team",
      summary: "",
      content: "",
      coverImage: IMAGE_PRESETS[1].url,
    });
  };

  const handleDeleteBlog = (id: string) => {
    const updated = blogs.filter((b) => b.id !== id);
    setBlogsState(updated);
    saveBlogs(updated);
  };

  // -------------------------------------------------------------
  // INQUIRIES CRUD
  // -------------------------------------------------------------
  const toggleInquiryStatus = (id: string) => {
    const updated = inquiries.map((inq) => {
      if (inq.id === id) {
        const nextStatus = inq.status === "new" ? "reviewed" : inq.status === "reviewed" ? "completed" : "new";
        return { ...inq, status: nextStatus as any };
      }
      return inq;
    });
    setInquiriesState(updated);
    saveInquiries(updated);
  };

  const handleDeleteInquiry = (id: string) => {
    const updated = inquiries.filter((inq) => inq.id !== id);
    setInquiriesState(updated);
    saveInquiries(updated);
  };

  return (
    <LenisProvider>
      <div className="relative min-h-screen bg-obsidian text-bone">
        <Header />

        <main className="pt-32 pb-24 px-4 md:px-8 lg:px-12 max-w-[1600px] mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-bone/10 pb-8">
            <div>
              <div className="text-eyebrow text-bone/50 flex items-center gap-1.5">
                <Shield className="h-4 w-4" /> FORMS & GUISE CMS PORTAL
              </div>
              <h1 className="text-display text-4xl md:text-6xl mt-2 font-light">
                Management <span className="italic text-bone/60">Dashboard</span>
              </h1>
            </div>
            <Link
              to="/"
              className="rounded-full border border-bone/20 px-5 py-2.5 text-eyebrow text-bone hover:bg-bone/10 transition-colors"
            >
              View Public Website →
            </Link>
          </div>

          {/* Stats Summary */}
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="glass p-6 rounded-2xl border border-bone/15">
              <div className="text-eyebrow text-bone/40 flex items-center justify-between">
                <span>INQUIRIES</span>
                <MessageSquare className="h-4 w-4" />
              </div>
              <div className="text-3xl font-light text-bone mt-2">{inquiries.length}</div>
            </div>
            <div className="glass p-6 rounded-2xl border border-bone/15">
              <div className="text-eyebrow text-bone/40 flex items-center justify-between">
                <span>PRODUCTS</span>
                <Layers className="h-4 w-4" />
              </div>
              <div className="text-3xl font-light text-bone mt-2">{products.length}</div>
            </div>
            <div className="glass p-6 rounded-2xl border border-bone/15">
              <div className="text-eyebrow text-bone/40 flex items-center justify-between">
                <span>PROJECTS</span>
                <Briefcase className="h-4 w-4" />
              </div>
              <div className="text-3xl font-light text-bone mt-2">{projects.length}</div>
            </div>
            <div className="glass p-6 rounded-2xl border border-bone/15">
              <div className="text-eyebrow text-bone/40 flex items-center justify-between">
                <span>ARTICLES</span>
                <FileText className="h-4 w-4" />
              </div>
              <div className="text-3xl font-light text-bone mt-2">{blogs.length}</div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="mt-12 flex gap-2 border-b border-bone/10 pb-4 overflow-x-auto">
            {[
              { id: "inquiries", label: "Inquiries & Submissions", icon: MessageSquare },
              { id: "products", label: "Products Catalog CRUD", icon: Layers },
              { id: "projects", label: "Projects CRUD", icon: Briefcase },
              { id: "blogs", label: "Journal CRUD", icon: FileText },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id as TabType)}
                  className={`px-5 py-3 rounded-full text-eyebrow flex items-center gap-2 transition-all shrink-0 ${
                    tab === t.id
                      ? "bg-bone text-obsidian font-medium"
                      : "text-bone/60 hover:text-bone hover:bg-bone/10"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {t.label}
                </button>
              );
            })}
          </div>

          {/* TAB 1: INQUIRIES */}
          {tab === "inquiries" && (
            <div className="mt-8 space-y-4">
              <div className="text-eyebrow text-bone/50 mb-4">CUSTOMER INQUIRIES & SUBMISSIONS</div>
              {inquiries.map((inq) => (
                <div key={inq.id} className="glass rounded-2xl p-6 border border-bone/15 space-y-3">
                  <div className="flex items-center justify-between border-b border-bone/10 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded-full bg-bone/10 text-eyebrow text-xs uppercase">
                        {inq.type}
                      </span>
                      <span className="text-display text-lg">{inq.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleInquiryStatus(inq.id)}
                        className={`px-3 py-1 rounded-full text-eyebrow text-xs flex items-center gap-1.5 transition-colors ${
                          inq.status === "new"
                            ? "bg-red-500/20 text-red-300"
                            : inq.status === "reviewed"
                            ? "bg-yellow-500/20 text-yellow-300"
                            : "bg-green-500/20 text-green-300"
                        }`}
                      >
                        {inq.status === "new" ? <Clock className="h-3 w-3" /> : <CheckCircle className="h-3 w-3" />}
                        {inq.status.toUpperCase()}
                      </button>
                      <button
                        onClick={() => handleDeleteInquiry(inq.id)}
                        className="p-1 text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-bone/60">
                    <div>Email: <span className="text-bone/90">{inq.email}</span></div>
                    <div>Phone: <span className="text-bone/90">{inq.phone || "N/A"}</span></div>
                    <div>Company: <span className="text-bone/90">{inq.company || "N/A"}</span></div>
                  </div>
                  <p className="text-sm text-bone/80 font-light">{inq.message}</p>
                </div>
              ))}
            </div>
          )}

          {/* TAB 2: PRODUCTS CRUD */}
          {tab === "products" && (
            <div className="mt-8 space-y-6">
              <div className="flex items-center justify-between">
                <div className="text-eyebrow text-bone/50">PRODUCT CATEGORIES</div>
                <button
                  onClick={() => setShowAddProduct(true)}
                  className="rounded-full bg-bone px-4 py-2 text-eyebrow text-obsidian flex items-center gap-1.5"
                >
                  <Plus className="h-4 w-4" /> Add Category
                </button>
              </div>

              {/* Add Category Form */}
              {showAddProduct && (
                <form onSubmit={handleAddCategory} className="glass p-6 rounded-2xl border border-bone/20 space-y-4">
                  <h3 className="text-display text-xl">Create Product Category</h3>
                  <input
                    type="text"
                    required
                    placeholder="Title (e.g. Concealed Doors)"
                    value={newCategory.title}
                    onChange={(e) => setNewCategory({ ...newCategory, title: e.target.value })}
                    className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Tagline..."
                    value={newCategory.tagline}
                    onChange={(e) => setNewCategory({ ...newCategory, tagline: e.target.value })}
                    className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm"
                  />

                  {/* Image Picker */}
                  <div className="space-y-2">
                    <label className="text-eyebrow text-bone/50 text-[10px] block">CATEGORY COVER IMAGE</label>
                    <div className="flex items-center gap-3">
                      <div className="h-16 w-20 rounded-xl overflow-hidden glass border border-bone/15 shrink-0">
                        <img src={newCategory.coverImage} alt="Cover Preview" className="w-full h-full object-cover" />
                      </div>
                      <label className="flex-1 border border-dashed border-bone/25 rounded-xl p-3 bg-bone/5 hover:bg-bone/10 cursor-pointer flex items-center justify-center gap-2 text-xs text-bone/70">
                        <Upload className="h-4 w-4" /> Upload Local Image File
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleLocalImageUpload(f, (url) => setNewCategory({ ...newCategory, coverImage: url }));
                          }}
                        />
                      </label>
                    </div>
                    {/* Presets */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {IMAGE_PRESETS.map((p) => (
                        <button
                          key={p.label}
                          type="button"
                          onClick={() => setNewCategory({ ...newCategory, coverImage: p.url })}
                          className="text-[10px] text-bone/60 bg-bone/5 border border-bone/10 rounded-full px-2.5 py-1 hover:border-bone/30"
                        >
                          Preset: {p.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <textarea
                    placeholder="Description..."
                    value={newCategory.description}
                    onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
                    className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm"
                  />
                  <div className="flex gap-3">
                    <button type="submit" className="px-5 py-2 rounded-full bg-bone text-obsidian text-eyebrow">
                      Save Category
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddProduct(false)}
                      className="px-5 py-2 rounded-full border border-bone/20 text-eyebrow"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {products.map((cat) => (
                  <div key={cat.id} className="glass rounded-2xl p-6 border border-bone/15 space-y-3">
                    <div className="aspect-video rounded-xl overflow-hidden border border-bone/10">
                      <img src={cat.coverImage} alt={cat.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-eyebrow text-bone/40">{cat.categoryNumber}</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setEditProduct(cat)}
                          className="p-1.5 rounded-full border border-bone/20 hover:bg-bone/10"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(cat.id)}
                          className="p-1.5 rounded-full border border-bone/20 text-red-400 hover:bg-red-500/20"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <h3 className="text-display text-2xl">{cat.title}</h3>
                    <p className="text-sm text-bone/70 line-clamp-2">{cat.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: PROJECTS CRUD */}
          {tab === "projects" && (
            <div className="mt-8 space-y-6">
              <div className="flex items-center justify-between">
                <div className="text-eyebrow text-bone/50">PORTFOLIO PROJECTS</div>
                <button
                  onClick={() => setShowAddProject(true)}
                  className="rounded-full bg-bone px-4 py-2 text-eyebrow text-obsidian flex items-center gap-1.5"
                >
                  <Plus className="h-4 w-4" /> Add Project
                </button>
              </div>

              {showAddProject && (
                <form onSubmit={handleAddProject} className="glass p-6 rounded-2xl border border-bone/20 space-y-4">
                  <h3 className="text-display text-xl">Add New Project</h3>
                  <input
                    type="text"
                    required
                    placeholder="Project Title"
                    value={newProject.title}
                    onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                    className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Location (e.g. Palm Jumeirah, Dubai)"
                    value={newProject.location}
                    onChange={(e) => setNewProject({ ...newProject, location: e.target.value })}
                    className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm"
                  />

                  {/* Image Picker */}
                  <div className="space-y-2">
                    <label className="text-eyebrow text-bone/50 text-[10px] block">PROJECT IMAGE</label>
                    <div className="flex items-center gap-3">
                      <div className="h-16 w-20 rounded-xl overflow-hidden glass border border-bone/15 shrink-0">
                        <img src={newProject.coverImage} alt="Preview" className="w-full h-full object-cover" />
                      </div>
                      <label className="flex-1 border border-dashed border-bone/25 rounded-xl p-3 bg-bone/5 hover:bg-bone/10 cursor-pointer flex items-center justify-center gap-2 text-xs text-bone/70">
                        <Upload className="h-4 w-4" /> Upload Local Image File
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleLocalImageUpload(f, (url) => setNewProject({ ...newProject, coverImage: url }));
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  <textarea
                    placeholder="Description..."
                    value={newProject.description}
                    onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                    className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm"
                  />
                  <div className="flex gap-3">
                    <button type="submit" className="px-5 py-2 rounded-full bg-bone text-obsidian text-eyebrow">
                      Save Project
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddProject(false)}
                      className="px-5 py-2 rounded-full border border-bone/20 text-eyebrow"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {projects.map((p) => (
                  <div key={p.id} className="glass p-5 rounded-2xl border border-bone/15 space-y-3">
                    <div className="aspect-[4/3] rounded-xl overflow-hidden">
                      <img src={p.coverImage} alt={p.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex items-center justify-between">
                      <h4 className="text-display text-xl">{p.title}</h4>
                      <div className="flex items-center gap-2">
                        <button onClick={() => setEditProject(p)} className="p-1 hover:text-bone">
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button onClick={() => handleDeleteProject(p.id)} className="p-1 text-red-400 hover:text-red-300">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-bone/60">{p.location} · {p.year}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: BLOGS CRUD */}
          {tab === "blogs" && (
            <div className="mt-8 space-y-6">
              <div className="flex items-center justify-between">
                <div className="text-eyebrow text-bone/50">JOURNAL ARTICLES</div>
                <button
                  onClick={() => setShowAddBlog(true)}
                  className="rounded-full bg-bone px-4 py-2 text-eyebrow text-obsidian flex items-center gap-1.5"
                >
                  <Plus className="h-4 w-4" /> Create Article
                </button>
              </div>

              {showAddBlog && (
                <form onSubmit={handleAddBlog} className="glass p-6 rounded-2xl border border-bone/20 space-y-4">
                  <h3 className="text-display text-xl">Create Article</h3>
                  <input
                    type="text"
                    required
                    placeholder="Article Title..."
                    value={newBlog.title}
                    onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
                    className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm"
                  />

                  {/* Image Picker */}
                  <div className="space-y-2">
                    <label className="text-eyebrow text-bone/50 text-[10px] block">ARTICLE COVER IMAGE</label>
                    <div className="flex items-center gap-3">
                      <div className="h-16 w-20 rounded-xl overflow-hidden glass border border-bone/15 shrink-0">
                        <img src={newBlog.coverImage} alt="Preview" className="w-full h-full object-cover" />
                      </div>
                      <label className="flex-1 border border-dashed border-bone/25 rounded-xl p-3 bg-bone/5 hover:bg-bone/10 cursor-pointer flex items-center justify-center gap-2 text-xs text-bone/70">
                        <Upload className="h-4 w-4" /> Upload Local Image File
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleLocalImageUpload(f, (url) => setNewBlog({ ...newBlog, coverImage: url }));
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  <input
                    type="text"
                    placeholder="Short Summary..."
                    value={newBlog.summary}
                    onChange={(e) => setNewBlog({ ...newBlog, summary: e.target.value })}
                    className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm"
                  />
                  <textarea
                    rows={5}
                    placeholder="Full Article Content..."
                    value={newBlog.content}
                    onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
                    className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm"
                  />
                  <div className="flex gap-3">
                    <button type="submit" className="px-5 py-2 rounded-full bg-bone text-obsidian text-eyebrow">
                      Publish Article
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddBlog(false)}
                      className="px-5 py-2 rounded-full border border-bone/20 text-eyebrow"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {blogs.map((b) => (
                  <div key={b.id} className="glass p-5 rounded-2xl border border-bone/15 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-eyebrow text-bone/40">{b.category} · {b.date}</span>
                      <div className="flex items-center gap-2">
                        <button onClick={() => setEditBlog(b)} className="p-1 hover:text-bone">
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button onClick={() => handleDeleteBlog(b.id)} className="p-1 text-red-400 hover:text-red-300">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <h4 className="text-display text-xl">{b.title}</h4>
                    <p className="text-xs text-bone/60 line-clamp-2">{b.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>

        {/* Edit Product Modal */}
        {editProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/80 backdrop-blur-xl">
            <form onSubmit={handleSaveProduct} className="glass max-w-xl w-full p-8 rounded-3xl border border-bone/20 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-display text-2xl">Edit Product Category</h3>
                <button type="button" onClick={() => setEditProduct(null)}><X className="h-5 w-5" /></button>
              </div>
              <input
                type="text"
                value={editProduct.title}
                onChange={(e) => setEditProduct({ ...editProduct, title: e.target.value })}
                className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm"
              />

              {/* Image Uploader & Preview */}
              <div className="space-y-2">
                <label className="text-eyebrow text-bone/50 text-[10px] block">UPDATE COVER IMAGE</label>
                <div className="flex items-center gap-3">
                  <div className="h-16 w-20 rounded-xl overflow-hidden glass border border-bone/15 shrink-0">
                    <img src={editProduct.coverImage} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                  <label className="flex-1 border border-dashed border-bone/25 rounded-xl p-3 bg-bone/5 hover:bg-bone/10 cursor-pointer flex items-center justify-center gap-2 text-xs text-bone/70">
                    <Upload className="h-4 w-4" /> Upload New Image File
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleLocalImageUpload(f, (url) => setEditProduct({ ...editProduct, coverImage: url }));
                      }}
                    />
                  </label>
                </div>
              </div>

              <textarea
                rows={3}
                value={editProduct.description}
                onChange={(e) => setEditProduct({ ...editProduct, description: e.target.value })}
                className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm"
              />
              <button type="submit" className="w-full py-3 rounded-full bg-bone text-obsidian text-eyebrow flex items-center justify-center gap-2">
                <Save className="h-4 w-4" /> Save Changes
              </button>
            </form>
          </div>
        )}

        {/* Edit Project Modal */}
        {editProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/80 backdrop-blur-xl">
            <form onSubmit={handleSaveProject} className="glass max-w-xl w-full p-8 rounded-3xl border border-bone/20 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-display text-2xl">Edit Project</h3>
                <button type="button" onClick={() => setEditProject(null)}><X className="h-5 w-5" /></button>
              </div>
              <input
                type="text"
                value={editProject.title}
                onChange={(e) => setEditProject({ ...editProject, title: e.target.value })}
                className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm"
              />

              <div className="space-y-2">
                <label className="text-eyebrow text-bone/50 text-[10px] block">UPDATE PROJECT IMAGE</label>
                <div className="flex items-center gap-3">
                  <div className="h-16 w-20 rounded-xl overflow-hidden glass border border-bone/15 shrink-0">
                    <img src={editProject.coverImage} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                  <label className="flex-1 border border-dashed border-bone/25 rounded-xl p-3 bg-bone/5 hover:bg-bone/10 cursor-pointer flex items-center justify-center gap-2 text-xs text-bone/70">
                    <Upload className="h-4 w-4" /> Upload New Image File
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleLocalImageUpload(f, (url) => setEditProject({ ...editProject, coverImage: url }));
                      }}
                    />
                  </label>
                </div>
              </div>

              <textarea
                rows={3}
                value={editProject.description}
                onChange={(e) => setEditProject({ ...editProject, description: e.target.value })}
                className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm"
              />
              <button type="submit" className="w-full py-3 rounded-full bg-bone text-obsidian text-eyebrow flex items-center justify-center gap-2">
                <Save className="h-4 w-4" /> Save Changes
              </button>
            </form>
          </div>
        )}

        {/* Edit Blog Modal */}
        {editBlog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/80 backdrop-blur-xl">
            <form onSubmit={handleSaveBlog} className="glass max-w-xl w-full p-8 rounded-3xl border border-bone/20 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-display text-2xl">Edit Article</h3>
                <button type="button" onClick={() => setEditBlog(null)}><X className="h-5 w-5" /></button>
              </div>
              <input
                type="text"
                value={editBlog.title}
                onChange={(e) => setEditBlog({ ...editBlog, title: e.target.value })}
                className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm"
              />

              <div className="space-y-2">
                <label className="text-eyebrow text-bone/50 text-[10px] block">UPDATE ARTICLE COVER IMAGE</label>
                <div className="flex items-center gap-3">
                  <div className="h-16 w-20 rounded-xl overflow-hidden glass border border-bone/15 shrink-0">
                    <img src={editBlog.coverImage} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                  <label className="flex-1 border border-dashed border-bone/25 rounded-xl p-3 bg-bone/5 hover:bg-bone/10 cursor-pointer flex items-center justify-center gap-2 text-xs text-bone/70">
                    <Upload className="h-4 w-4" /> Upload New Image File
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleLocalImageUpload(f, (url) => setEditBlog({ ...editBlog, coverImage: url }));
                      }}
                    />
                  </label>
                </div>
              </div>

              <textarea
                rows={4}
                value={editBlog.summary}
                onChange={(e) => setEditBlog({ ...editBlog, summary: e.target.value })}
                className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm"
              />
              <button type="submit" className="w-full py-3 rounded-full bg-bone text-obsidian text-eyebrow flex items-center justify-center gap-2">
                <Save className="h-4 w-4" /> Save Changes
              </button>
            </form>
          </div>
        )}

        <Footer />
      </div>
    </LenisProvider>
  );
}
