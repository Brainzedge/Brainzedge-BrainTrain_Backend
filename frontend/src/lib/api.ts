import axios from "axios";

const CORPORATE_URL = process.env.NEXT_PUBLIC_CORPORATE_API_URL || "http://localhost:8080";
const MVP_URL       = process.env.NEXT_PUBLIC_MVP_API_URL       || "http://localhost:8081";

// ── Corporate API client ──────────────────────────────────────
export const corporateApi = axios.create({
  baseURL: `${CORPORATE_URL}/api/v1`,
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

// ── MVP API client ────────────────────────────────────────────
export const mvpApi = axios.create({
  baseURL: `${MVP_URL}/api/v1`,
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

// Attach JWT on every request
[corporateApi, mvpApi].forEach((client) => {
  client.interceptors.request.use((config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("bt_token");
      if (token) config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });
  client.interceptors.response.use(
    (res) => res,
    (err) => {
      if (err.response?.status === 401 && typeof window !== "undefined") {
        localStorage.removeItem("bt_token");
        window.location.href = "/admin/login";
      }
      return Promise.reject(err);
    }
  );
});

// ── Corporate endpoints ───────────────────────────────────────
export const authApi = {
  login:  (email: string, password: string) => corporateApi.post("/auth/login", { email, password }),
  me:     () => corporateApi.get("/auth/me"),
};

export const careersApi = {
  listJobs:     () => corporateApi.get("/jobs/public"),
  getJob:       (slug: string) => corporateApi.get(`/jobs/public/${slug}`),
  apply:        (jobId: string, data: object) => corporateApi.post(`/jobs/public/${jobId}/apply`, data),
  listAllJobs:  () => corporateApi.get("/jobs"),
  createJob:    (data: object) => corporateApi.post("/jobs", data),
  updateJob:    (id: string, data: object) => corporateApi.put(`/jobs/${id}`, data),
  deleteJob:    (id: string) => corporateApi.delete(`/jobs/${id}`),
  applications: () => corporateApi.get("/jobs/applications"),
};

export const newsApi = {
  list:   () => corporateApi.get("/news/public"),
  getBySlug: (slug: string) => corporateApi.get(`/news/public/${slug}`),
  listAll:   () => corporateApi.get("/news"),
  create:    (data: object) => corporateApi.post("/news", data),
  update:    (id: string, data: object) => corporateApi.put(`/news/${id}`, data),
  delete:    (id: string) => corporateApi.delete(`/news/${id}`),
};

export const contactApi = {
  submit: (data: object) => corporateApi.post("/contact", data),
  list:   () => corporateApi.get("/contact"),
};

export const teamApi     = { list: () => corporateApi.get("/team") };
export const productsApi = { list: () => corporateApi.get("/products") };
export const servicesApi = { list: () => corporateApi.get("/services") };

// ── MVP endpoints ─────────────────────────────────────────────
export const mvpAuthApi = {
  register: (data: object) => mvpApi.post("/auth/register", data),
  login:    (data: object) => mvpApi.post("/auth/login", data),
  me:       () => mvpApi.get("/auth/me"),
};

export const projectsApi = {
  list:           (params?: object) => mvpApi.get("/projects", { params }),
  getById:        (id: string) => mvpApi.get(`/projects/${id}`),
  getByTeam:      (teamId: string) => mvpApi.get(`/projects/team/${teamId}`),
  create:         (data: object) => mvpApi.post("/projects", data),
  update:         (id: string, data: object) => mvpApi.put(`/projects/${id}`, data),
  updateProgress: (id: string, progress: number) => mvpApi.patch(`/projects/${id}/progress?progress=${progress}`),
  delete:         (id: string) => mvpApi.delete(`/projects/${id}`),
};

export const modulesApi = {
  listPublished: (category?: string) => mvpApi.get("/modules/public", { params: { category } }),
  topModules:    () => mvpApi.get("/modules/public/top"),
  listAll:       () => mvpApi.get("/modules"),
  getById:       (id: string) => mvpApi.get(`/modules/${id}`),
  create:        (data: object) => mvpApi.post("/modules", data),
  update:        (id: string, data: object) => mvpApi.put(`/modules/${id}`, data),
  incrementUse:  (id: string) => mvpApi.post(`/modules/${id}/use`),
  delete:        (id: string) => mvpApi.delete(`/modules/${id}`),
};

export const hackathonsApi = {
  listPublic:   () => mvpApi.get("/hackathons/public"),
  listAll:      () => mvpApi.get("/hackathons"),
  getById:      (id: string) => mvpApi.get(`/hackathons/${id}`),
  create:       (data: object) => mvpApi.post("/hackathons", data),
  update:       (id: string, data: object) => mvpApi.put(`/hackathons/${id}`, data),
  submit:       (id: string, data: object) => mvpApi.post(`/hackathons/${id}/submit`, data),
  submissions:  (id: string) => mvpApi.get(`/hackathons/${id}/submissions`),
  evaluate:     (submissionId: string, params: object) =>
                  mvpApi.patch(`/hackathons/submissions/${submissionId}/evaluate`, null, { params }),
};

export const mvpTeamsApi = {
  list:         () => mvpApi.get("/teams"),
  getById:      (id: string) => mvpApi.get(`/teams/${id}`),
  create:       (data: object) => mvpApi.post("/teams", data),
  update:       (id: string, data: object) => mvpApi.put(`/teams/${id}`, data),
  addMember:    (teamId: string, userId: string) => mvpApi.post(`/teams/${teamId}/members/${userId}`),
  removeMember: (teamId: string, userId: string) => mvpApi.delete(`/teams/${teamId}/members/${userId}`),
  delete:       (id: string) => mvpApi.delete(`/teams/${id}`),
};

export const dashboardApi = {
  stats:      () => mvpApi.get("/dashboard/stats"),
  scenarios:  () => mvpApi.get("/scenarios"),
  categories: () => mvpApi.get("/module-categories"),
};
