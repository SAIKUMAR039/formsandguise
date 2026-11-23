import { useState, useEffect } from "react";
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
  ProductSubCategory,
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
  FolderPlus,
  Check,
  LogOut,
  Key,
  Database,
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

  // Authentication & Server DB State
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [authChecking, setAuthChecking] = useState<boolean>(true);
  const [passwordInput, setPasswordInput] = useState<string>("");
  const [authError, setAuthError] = useState<string>("");
  const [serverConnected, setServerConnected] = useState<boolean>(false);

  const loadServerData = async (token: string) => {
    try {
      const inqRes = await fetch(`/api/inquiries?token=${encodeURIComponent(token)}`);
      if (inqRes.ok) {
        const d = await inqRes.json();
        if (d.success && Array.isArray(d.inquiries)) {
          setInquiriesState(d.inquiries);
          saveInquiries(d.inquiries);
        }
      }

      const blogRes = await fetch("/api/blogs");
      if (blogRes.ok) {
        const d = await blogRes.json();
        if (d.success && Array.isArray(d.blogs)) {
          setBlogsState(d.blogs);
          saveBlogs(d.blogs);
        }
      }

      const projRes = await fetch("/api/projects");
      if (projRes.ok) {
        const d = await projRes.json();
        if (d.success && Array.isArray(d.projects)) {
          setProjectsState(d.projects);
          saveProjects(d.projects);
        }
      }
      setServerConnected(true);
    } catch (err) {
      console.warn("[Admin] Server data sync failed:", err);
    }
  };

  useEffect(() => {
    const savedToken = typeof window !== "undefined" ? localStorage.getItem("fg_admin_token") : null;
    if (savedToken) {
      setAuthToken(savedToken);
      fetch(`/api/admin/check?token=${encodeURIComponent(savedToken)}`)
        .then((r) => r.json())
        .then((data) => {
          if (data.authenticated) {
            setIsAuthenticated(true);
            setServerConnected(true);
            loadServerData(savedToken);
          } else {
            localStorage.removeItem("fg_admin_token");
            setIsAuthenticated(false);
          }
        })
        .catch(() => {
          setIsAuthenticated(false);
        })
        .finally(() => setAuthChecking(false));
    } else {
      setAuthChecking(false);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = await res.json();
      if (res.ok && data.success && data.token) {
        localStorage.setItem("fg_admin_token", data.token);
        setAuthToken(data.token);
        setIsAuthenticated(true);
        setServerConnected(true);
        loadServerData(data.token);
      } else {
        setAuthError(data.error || "Invalid administrative passkey.");
      }
    } catch (err) {
      setAuthError("Failed to connect to authentication server.");
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } catch (e) {}
    localStorage.removeItem("fg_admin_token");
    setAuthToken(null);
    setIsAuthenticated(false);
    setPasswordInput("");
  };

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

  // Sub-Product Management Modal
  const [selectedCategoryForSub, setSelectedCategoryForSub] = useState<ProductCategory | null>(null);
  const [showAddSubProduct, setShowAddSubProduct] = useState(false);
  const [newSubProduct, setNewSubProduct] = useState({
    name: "",
    code: "FG-CD-1.5",
    description: "",
    featuresText: "Flush with drywall & masonry, Invisible 3D hinges",
    image: IMAGE_PRESETS[0].url,
  });

  const [editSubProduct, setEditSubProduct] = useState<{ categoryId: string; sub: ProductSubCategory } | null>(null);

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

  // Sub-Product CRUD Operations
  const handleAddSubProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCategoryForSub || !newSubProduct.name) return;

    const features = newSubProduct.featuresText.split(",").map((f) => f.trim()).filter(Boolean);
    const newSub: ProductSubCategory = {
      id: `${selectedCategoryForSub.subCategories.length + 1}.${Date.now().toString().slice(-2)}`,
      name: newSubProduct.name,
      code: newSubProduct.code,
      description: newSubProduct.description,
      features: features.length > 0 ? features : ["Precision Italian Hardware"],
      image: newSubProduct.image,
      gallery: [newSubProduct.image],
    };

    const updated = products.map((cat) => {
      if (cat.id === selectedCategoryForSub.id) {
        return {
          ...cat,
          subCategories: [...cat.subCategories, newSub],
        };
      }
      return cat;
    });

    setProductsState(updated);
    saveProducts(updated);
    setShowAddSubProduct(false);
    setNewSubProduct({
      name: "",
      code: "FG-SYS-1.5",
      description: "",
      featuresText: "Flush mounting, Invisible 3D hinges",
      image: IMAGE_PRESETS[0].url,
    });
  };

  const handleSaveSubProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editSubProduct) return;

    const updated = products.map((cat) => {
      if (cat.id === editSubProduct.categoryId) {
        return {
          ...cat,
          subCategories: cat.subCategories.map((sub) =>
            sub.id === editSubProduct.sub.id ? editSubProduct.sub : sub
          ),
        };
      }
      return cat;
    });

    setProductsState(updated);
    saveProducts(updated);
    setEditSubProduct(null);
  };

  const handleDeleteSubProduct = (categoryId: string, subId: string) => {
    const updated = products.map((cat) => {
      if (cat.id === categoryId) {
        return {
          ...cat,
          subCategories: cat.subCategories.filter((sub) => sub.id !== subId),
        };
      }
      return cat;
    });

    setProductsState(updated);
    saveProducts(updated);
  };

  // -------------------------------------------------------------
  // PROJECTS CRUD
  // -------------------------------------------------------------
  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editProject) return;

    const updated = projects.map((p) => (p.id === editProject.id ? editProject : p));
    setProjectsState(updated);
    saveProjects(updated);

    try {
      await fetch("/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(authToken ? { "x-admin-token": authToken } : {}),
        },
        body: JSON.stringify(editProject),
      });
    } catch (err) {
      console.warn("[Admin] Failed to sync project to server:", err);
    }

    setEditProject(null);
  };

  const handleAddProject = async (e: React.FormEvent) => {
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

    try {
      await fetch("/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(authToken ? { "x-admin-token": authToken } : {}),
        },
        body: JSON.stringify(created),
      });
    } catch (err) {
      console.warn("[Admin] Failed to sync project to server:", err);
    }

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

  const handleDeleteProject = async (id: string) => {
    const updated = projects.filter((p) => p.id !== id);
    setProjectsState(updated);
    saveProjects(updated);

    try {
      await fetch("/api/projects", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          ...(authToken ? { "x-admin-token": authToken } : {}),
        },
        body: JSON.stringify({ id }),
      });
    } catch (err) {
      console.warn("[Admin] Failed to delete project on server:", err);
    }
  };

  // -------------------------------------------------------------
  // BLOGS CRUD
  // -------------------------------------------------------------
  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editBlog) return;

    const updated = blogs.map((b) => (b.id === editBlog.id ? editBlog : b));
    setBlogsState(updated);
    saveBlogs(updated);

    try {
      await fetch("/api/blogs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(authToken ? { "x-admin-token": authToken } : {}),
        },
        body: JSON.stringify(editBlog),
      });
    } catch (err) {
      console.warn("[Admin] Failed to sync blog to server:", err);
    }

    setEditBlog(null);
  };

  const handleAddBlog = async (e: React.FormEvent) => {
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

    try {
      await fetch("/api/blogs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(authToken ? { "x-admin-token": authToken } : {}),
        },
        body: JSON.stringify(created),
      });
    } catch (err) {
      console.warn("[Admin] Failed to sync blog to server:", err);
    }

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

  const handleDeleteBlog = async (id: string) => {
    const updated = blogs.filter((b) => b.id !== id);
    setBlogsState(updated);
    saveBlogs(updated);

    try {
      await fetch("/api/blogs", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          ...(authToken ? { "x-admin-token": authToken } : {}),
        },
        body: JSON.stringify({ id }),
      });
    } catch (err) {
      console.warn("[Admin] Failed to delete blog on server:", err);
    }
  };

  // -------------------------------------------------------------
  // INQUIRIES CRUD
  // -------------------------------------------------------------
  const toggleInquiryStatus = async (id: string) => {
    const target = inquiries.find((inq) => inq.id === id);
    if (!target) return;
    const nextStatus = target.status === "new" ? "reviewed" : target.status === "reviewed" ? "completed" : "new";

    const updated = inquiries.map((inq) => {
      if (inq.id === id) {
        return { ...inq, status: nextStatus as any };
      }
      return inq;
    });
    setInquiriesState(updated);
    saveInquiries(updated);

    try {
      await fetch("/api/inquiries", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...(authToken ? { "x-admin-token": authToken } : {}),
        },
        body: JSON.stringify({ id, status: nextStatus }),
      });
    } catch (err) {
      console.warn("[Admin] Failed to update inquiry status on server:", err);
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    const updated = inquiries.filter((inq) => inq.id !== id);
    setInquiriesState(updated);
    saveInquiries(updated);

    try {
      await fetch("/api/inquiries", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          ...(authToken ? { "x-admin-token": authToken } : {}),
        },
        body: JSON.stringify({ id }),
      });
    } catch (err) {
      console.warn("[Admin] Failed to delete inquiry on server:", err);
    }
  };

  if (authChecking) {
    return (
      <LenisProvider>
        <div className="min-h-screen bg-obsidian text-bone flex items-center justify-center p-6">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="w-10 h-10 border-2 border-bone/20 border-t-bone rounded-full animate-spin" />
            <div className="text-eyebrow text-bone/60 tracking-widest text-xs">
              VERIFYING ADMINISTRATIVE ACCESS...
            </div>
          </div>
        </div>
      </LenisProvider>
    );
  }

  if (!isAuthenticated) {
    return (
      <LenisProvider>
        <div className="relative min-h-screen bg-obsidian text-bone flex flex-col justify-between">
          <Header />
          <div className="flex-1 flex items-center justify-center px-4 py-32">
            <div className="w-full max-w-md glass p-8 md:p-10 rounded-3xl border border-bone/20 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-bone/5 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-bone/50 uppercase">
                <Shield className="w-4 h-4 text-bone/70" />
                CMS RESTRICTED CONSOLE
              </div>

              <h1 className="text-3xl font-light text-bone mt-4">
                Forms & Guise <span className="italic text-bone/60">Admin</span>
              </h1>
              <p className="text-sm font-light text-bone/60 mt-2">
                Enter your administrative key to manage inquiries, catalog data, and publications.
              </p>

              <form onSubmit={handleLogin} className="mt-8 space-y-5">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-bone/50 mb-2 font-mono">
                    Administrative Passkey
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="••••••••••••"
                      autoFocus
                      required
                      className="w-full bg-bone/5 border border-bone/20 rounded-xl px-4 py-3.5 text-bone placeholder:text-bone/30 text-sm focus:outline-none focus:border-bone/60 transition-colors pl-11 font-mono"
                    />
                    <Key className="w-4 h-4 text-bone/40 absolute left-4 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                {authError && (
                  <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 px-3 py-2 rounded-lg">
                    {authError}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-bone text-obsidian font-medium text-sm tracking-wider uppercase hover:bg-bone/90 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                >
                  Unlock CMS Console →
                </button>
              </form>

              <div className="mt-8 pt-6 border-t border-bone/10 flex items-center justify-between text-xs text-bone/40 font-mono">
                <span className="flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5" /> KVM-1 DB Engine
                </span>
                <Link to="/" className="hover:text-bone transition-colors">
                  Public Site ↗
                </Link>
              </div>
            </div>
          </div>
          <Footer />
        </div>
      </LenisProvider>
    );
  }

  return (
    <LenisProvider>
      <div className="relative min-h-screen bg-obsidian text-bone">
        <Header />

        <main className="pt-32 pb-24 px-4 md:px-8 lg:px-12 max-w-[1600px] mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-bone/10 pb-8">
            <div>
              <div className="text-eyebrow text-bone/50 flex items-center gap-2">
                <Shield className="h-4 w-4" /> FORMS & GUISE CMS PORTAL
                {serverConnected ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> KVM-1 DB SYNCED
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-amber-500/15 text-amber-400 border border-amber-500/30">
                    LOCAL ENGINE
                  </span>
                )}
              </div>
              <h1 className="text-display text-4xl md:text-6xl mt-2 font-light">
                Management <span className="italic text-bone/60">Dashboard</span>
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/"
                className="rounded-full border border-bone/20 px-5 py-2.5 text-eyebrow text-bone hover:bg-bone/10 transition-colors"
              >
                Public Website →
              </Link>
              <button
                onClick={handleLogout}
                title="Log out of CMS Console"
                className="rounded-full border border-bone/20 p-2.5 text-bone/70 hover:text-red-400 hover:border-red-400/40 hover:bg-red-500/10 transition-colors flex items-center justify-center"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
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
              { id: "products", label: "Products & Systems Manager", icon: Layers },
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

          {/* TAB 2: PRODUCTS & SUB-SYSTEMS CRUD */}
          {tab === "products" && (
            <div className="mt-8 space-y-8">
              <div className="flex items-center justify-between">
                <div className="text-eyebrow text-bone/50">PRODUCT CATEGORIES & SUB-SYSTEMS</div>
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
                    className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm text-bone"
                  />
                  <input
                    type="text"
                    placeholder="Tagline..."
                    value={newCategory.tagline}
                    onChange={(e) => setNewCategory({ ...newCategory, tagline: e.target.value })}
                    className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm text-bone"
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
                  </div>

                  <textarea
                    placeholder="Description..."
                    value={newCategory.description}
                    onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
                    className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm text-bone"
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

              {/* Add Sub-Product Modal */}
              {selectedCategoryForSub && showAddSubProduct && (
                <form onSubmit={handleAddSubProduct} className="glass p-6 rounded-2xl border border-bone/20 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-display text-xl">Add Sub-Product to {selectedCategoryForSub.title}</h3>
                    <button type="button" onClick={() => setShowAddSubProduct(false)}>
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Sub-product Name (e.g. Concealed Wooden Doors)"
                      value={newSubProduct.name}
                      onChange={(e) => setNewSubProduct({ ...newSubProduct, name: e.target.value })}
                      className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm text-bone"
                    />
                    <input
                      type="text"
                      placeholder="Product Code (e.g. FG-CD-1.1)"
                      value={newSubProduct.code}
                      onChange={(e) => setNewSubProduct({ ...newSubProduct, code: e.target.value })}
                      className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm text-bone"
                    />
                  </div>

                  <textarea
                    rows={3}
                    placeholder="Description & specs..."
                    value={newSubProduct.description}
                    onChange={(e) => setNewSubProduct({ ...newSubProduct, description: e.target.value })}
                    className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm text-bone"
                  />

                  <input
                    type="text"
                    placeholder="Feature Bullet Points (comma separated e.g. Flush frame, 3D hinges, Sound rated)"
                    value={newSubProduct.featuresText}
                    onChange={(e) => setNewSubProduct({ ...newSubProduct, featuresText: e.target.value })}
                    className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm text-bone"
                  />

                  {/* Sub Image Upload */}
                  <div className="space-y-2">
                    <label className="text-eyebrow text-bone/50 text-[10px] block">SUB-PRODUCT IMAGE</label>
                    <div className="flex items-center gap-3">
                      <div className="h-16 w-20 rounded-xl overflow-hidden glass border border-bone/15 shrink-0">
                        <img src={newSubProduct.image} alt="Preview" className="w-full h-full object-cover" />
                      </div>
                      <label className="flex-1 border border-dashed border-bone/25 rounded-xl p-3 bg-bone/5 hover:bg-bone/10 cursor-pointer flex items-center justify-center gap-2 text-xs text-bone/70">
                        <Upload className="h-4 w-4" /> Upload Sub-Product Image File
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleLocalImageUpload(f, (url) => setNewSubProduct({ ...newSubProduct, image: url }));
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button type="submit" className="px-6 py-2.5 rounded-full bg-bone text-obsidian text-eyebrow font-medium">
                      Add Sub-Product System
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddSubProduct(false)}
                      className="px-5 py-2.5 rounded-full border border-bone/20 text-eyebrow"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {/* Categories & Sub-Products Cards */}
              <div className="space-y-8">
                {products.map((cat) => (
                  <div key={cat.id} className="glass rounded-3xl p-6 md:p-8 border border-bone/15 space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-bone/10 pb-4">
                      <div>
                        <span className="text-eyebrow text-bone/40">{cat.categoryNumber}</span>
                        <h3 className="text-display text-3xl mt-1 text-bone">{cat.title}</h3>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => {
                            setSelectedCategoryForSub(cat);
                            setShowAddSubProduct(true);
                          }}
                          className="rounded-full border border-bone/25 px-4 py-2 text-eyebrow text-bone hover:bg-bone/10 flex items-center gap-1.5 text-xs"
                        >
                          <FolderPlus className="h-3.5 w-3.5" /> Add Sub-System
                        </button>
                        <button
                          onClick={() => setEditProduct(cat)}
                          className="p-2 rounded-full border border-bone/20 hover:bg-bone/10 text-bone"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(cat.id)}
                          className="p-2 rounded-full border border-bone/20 text-red-400 hover:bg-red-500/20"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {/* Sub-Products List */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {cat.subCategories.map((sub) => (
                        <div key={sub.id} className="glass-strong rounded-2xl p-4 border border-bone/10 flex gap-4 items-center justify-between">
                          <div className="flex items-center gap-3">
                            <img src={sub.image} alt={sub.name} className="h-12 w-14 rounded-lg object-cover shrink-0 border border-bone/15" />
                            <div>
                              <div className="text-eyebrow text-[10px] text-bone/50">{sub.code}</div>
                              <h4 className="text-sm text-bone font-medium line-clamp-1">{sub.name}</h4>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={() => setEditSubProduct({ categoryId: cat.id, sub: { ...sub } })}
                              className="p-1.5 text-bone/60 hover:text-bone"
                            >
                              <Edit2 className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteSubProduct(cat.id, sub.id)}
                              className="p-1.5 text-red-400 hover:text-red-300"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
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
                    className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm text-bone"
                  />
                  <input
                    type="text"
                    placeholder="Location (e.g. Palm Jumeirah, Dubai)"
                    value={newProject.location}
                    onChange={(e) => setNewProject({ ...newProject, location: e.target.value })}
                    className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm text-bone"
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
                    className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm text-bone"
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
                    className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm text-bone"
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
                    className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm text-bone"
                  />
                  <textarea
                    rows={5}
                    placeholder="Full Article Content..."
                    value={newBlog.content}
                    onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
                    className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm text-bone"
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
                className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm text-bone"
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
                className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm text-bone"
              />
              <button type="submit" className="w-full py-3 rounded-full bg-bone text-obsidian text-eyebrow flex items-center justify-center gap-2">
                <Save className="h-4 w-4" /> Save Changes
              </button>
            </form>
          </div>
        )}

        {/* Edit Sub-Product Modal */}
        {editSubProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/80 backdrop-blur-xl">
            <form onSubmit={handleSaveSubProduct} className="glass max-w-xl w-full p-8 rounded-3xl border border-bone/20 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-display text-2xl">Edit Sub-Product System</h3>
                <button type="button" onClick={() => setEditSubProduct(null)}><X className="h-5 w-5" /></button>
              </div>
              <input
                type="text"
                value={editSubProduct.sub.name}
                onChange={(e) => setEditSubProduct({ ...editSubProduct, sub: { ...editSubProduct.sub, name: e.target.value } })}
                className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm text-bone"
              />
              <input
                type="text"
                value={editSubProduct.sub.code}
                onChange={(e) => setEditSubProduct({ ...editSubProduct, sub: { ...editSubProduct.sub, code: e.target.value } })}
                className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm text-bone"
              />

              <div className="space-y-2">
                <label className="text-eyebrow text-bone/50 text-[10px] block">UPDATE SUB-PRODUCT IMAGE</label>
                <div className="flex items-center gap-3">
                  <div className="h-16 w-20 rounded-xl overflow-hidden glass border border-bone/15 shrink-0">
                    <img src={editSubProduct.sub.image} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                  <label className="flex-1 border border-dashed border-bone/25 rounded-xl p-3 bg-bone/5 hover:bg-bone/10 cursor-pointer flex items-center justify-center gap-2 text-xs text-bone/70">
                    <Upload className="h-4 w-4" /> Upload New Sub Image File
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleLocalImageUpload(f, (url) => setEditSubProduct({ ...editSubProduct, sub: { ...editSubProduct.sub, image: url, gallery: [url] } }));
                      }}
                    />
                  </label>
                </div>
              </div>

              <textarea
                rows={3}
                value={editSubProduct.sub.description}
                onChange={(e) => setEditSubProduct({ ...editSubProduct, sub: { ...editSubProduct.sub, description: e.target.value } })}
                className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm text-bone"
              />
              <button type="submit" className="w-full py-3 rounded-full bg-bone text-obsidian text-eyebrow flex items-center justify-center gap-2">
                <Save className="h-4 w-4" /> Save Sub-Product Changes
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
                className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm text-bone"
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
                className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm text-bone"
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
                className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm text-bone"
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
                className="w-full bg-bone/5 border border-bone/15 rounded-xl px-4 py-2.5 text-sm text-bone"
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
