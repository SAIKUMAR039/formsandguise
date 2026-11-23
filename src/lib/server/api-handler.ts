import { db } from "./db";
import { sendInquiryNotification } from "./mailer";

function json(data: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      ...headers,
    },
  });
}

function getAuthToken(request: Request, url: URL): string | null {
  const headerToken = request.headers.get("x-admin-token");
  if (headerToken) return headerToken;

  const cookieHeader = request.headers.get("cookie");
  if (cookieHeader) {
    const match = cookieHeader.match(/fg_admin_token=([^;]+)/);
    if (match) return match[1];
  }

  return url.searchParams.get("token");
}

function isAuthorized(request: Request, url: URL): boolean {
  const token = getAuthToken(request, url);
  return db.auth.verifySession(token);
}

export async function handleApiRequest(request: Request, url: URL): Promise<Response | null> {
  const path = url.pathname;
  const method = request.method.toUpperCase();

  // 1. INQUIRIES / CONTACT SUBMISSIONS
  if (path === "/api/inquiries" || path === "/api/contact") {
    if (method === "POST") {
      try {
        const body = (await request.json()) as {
          name?: string;
          email?: string;
          phone?: string;
          company?: string;
          type?: "showroom" | "consultation" | "samples" | "project";
          message?: string;
          attachmentName?: string;
        };

        if (!body.name || !body.email) {
          return json({ success: false, error: "Name and email are required." }, 400);
        }

        const inquiry = await db.inquiries.create({
          name: body.name.trim(),
          email: body.email.trim(),
          phone: body.phone?.trim() || "",
          company: body.company?.trim(),
          type: body.type || "project",
          message: body.message?.trim() || "",
          attachmentName: body.attachmentName,
        });

        // Trigger email notification in background
        void sendInquiryNotification(inquiry);

        return json({
          success: true,
          message: "Inquiry received and logged to database.",
          inquiryId: inquiry.id,
        });
      } catch (err) {
        console.error("[API] Error processing inquiry submission:", err);
        return json({ success: false, error: "Failed to process inquiry." }, 500);
      }
    }

    if (method === "GET") {
      if (!isAuthorized(request, url)) {
        return json({ success: false, error: "Unauthorized access." }, 401);
      }
      return json({ success: true, inquiries: db.inquiries.list() });
    }

    if (method === "PATCH") {
      if (!isAuthorized(request, url)) {
        return json({ success: false, error: "Unauthorized access." }, 401);
      }
      try {
        const body = (await request.json()) as { id: string; status: "new" | "reviewed" | "completed" };
        const ok = await db.inquiries.updateStatus(body.id, body.status);
        return json({ success: ok });
      } catch (err) {
        return json({ success: false, error: "Invalid payload." }, 400);
      }
    }

    if (method === "DELETE") {
      if (!isAuthorized(request, url)) {
        return json({ success: false, error: "Unauthorized access." }, 401);
      }
      try {
        const body = (await request.json()) as { id: string };
        const ok = await db.inquiries.delete(body.id);
        return json({ success: ok });
      } catch (err) {
        return json({ success: false, error: "Invalid payload." }, 400);
      }
    }
  }

  // 2. BLOGS / JOURNAL
  if (path === "/api/blogs" || path === "/api/journal") {
    if (method === "GET") {
      const slug = url.searchParams.get("slug");
      if (slug) {
        const blog = db.blogs.getBySlug(slug);
        if (!blog) return json({ success: false, error: "Not found." }, 404);
        return json({ success: true, blog });
      }
      return json({ success: true, blogs: db.blogs.list() });
    }

    if (method === "POST") {
      if (!isAuthorized(request, url)) {
        return json({ success: false, error: "Unauthorized." }, 401);
      }
      try {
        const blogData = await request.json();
        const saved = await db.blogs.save(blogData);
        return json({ success: true, blog: saved });
      } catch (err) {
        return json({ success: false, error: "Failed to save blog post." }, 400);
      }
    }

    if (method === "DELETE") {
      if (!isAuthorized(request, url)) {
        return json({ success: false, error: "Unauthorized." }, 401);
      }
      try {
        const body = (await request.json()) as { id: string };
        const ok = await db.blogs.delete(body.id);
        return json({ success: ok });
      } catch (err) {
        return json({ success: false, error: "Failed to delete blog post." }, 400);
      }
    }
  }

  // 3. PROJECTS
  if (path === "/api/projects") {
    if (method === "GET") {
      return json({ success: true, projects: db.projects.list() });
    }

    if (method === "POST") {
      if (!isAuthorized(request, url)) {
        return json({ success: false, error: "Unauthorized." }, 401);
      }
      try {
        const projectData = await request.json();
        const saved = await db.projects.save(projectData);
        return json({ success: true, project: saved });
      } catch (err) {
        return json({ success: false, error: "Failed to save project." }, 400);
      }
    }

    if (method === "DELETE") {
      if (!isAuthorized(request, url)) {
        return json({ success: false, error: "Unauthorized." }, 401);
      }
      try {
        const body = (await request.json()) as { id: string };
        const ok = await db.projects.delete(body.id);
        return json({ success: ok });
      } catch (err) {
        return json({ success: false, error: "Failed to delete project." }, 400);
      }
    }
  }

  // 4. ADMIN AUTHENTICATION
  if (path === "/api/admin/login" && method === "POST") {
    try {
      const body = (await request.json()) as { password?: string };
      if (!body.password || !db.auth.verifyPassword(body.password)) {
        return json({ success: false, error: "Invalid password." }, 401);
      }

      const token = await db.auth.createSession();
      return json(
        { success: true, token },
        200,
        {
          "Set-Cookie": `fg_admin_token=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000`,
        }
      );
    } catch (err) {
      return json({ success: false, error: "Authentication failed." }, 500);
    }
  }

  if (path === "/api/admin/check" && method === "GET") {
    const valid = isAuthorized(request, url);
    return json({ authenticated: valid });
  }

  if (path === "/api/admin/logout" && method === "POST") {
    return json({ success: true }, 200, {
      "Set-Cookie": `fg_admin_token=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`,
    });
  }

  // 5. HEALTH CHECK / SYSTEM STATUS
  if (path === "/api/health") {
    return json({
      status: "ok",
      uptime: process.uptime(),
      time: new Date().toISOString(),
      platform: process.platform,
      nodeVersion: process.version,
    });
  }

  return null;
}
