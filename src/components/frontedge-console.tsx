"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  Search,
  GitBranch,
  Check,
  Loader2,
  ExternalLink,
  RefreshCw,
  ChevronDown,
  ChevronRight,
  ArrowLeft,
  ArrowUpRight,
  Lock,
  Globe,
  Terminal,
  X,
  Plus,
  AlertCircle,
  FolderGit2,
  Trash2,
  Copy,
} from "lucide-react";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { projectsQueryOptions, FrontedgeProject } from "@/hooks/use-prefetch";
import { GATEWAY_URL } from "../config";

// ─── Types ─────────────────────────────────────────────────────────────────

type Project = FrontedgeProject;

const EMPTY_PROJECTS: Project[] = [];

interface Build {
  id: string;
  project_id: string;
  commit_sha: string;
  status: string;
  deploy_url: string;
  logs: string;
  created_at: string;
  updated_at: string;
}

interface GitHubRepo {
  full_name: string;
  name: string;
  private: boolean;
  html_url: string;
}

interface EnvVar {
  key: string;
  value: string;
}

// ─── API & Session Helpers ─────────────────────────────────────────────────

const API = GATEWAY_URL;
const SESSION_DRAFT_KEY = "frontedge_draft_project_v1";

const getAuthHeaders = () => {
  const token =
    localStorage.getItem("arcauth_token") || localStorage.getItem("authx_token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

function loadDraftSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_DRAFT_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return null;
}

function saveDraftSession(draft: unknown) {
  try {
    sessionStorage.setItem(SESSION_DRAFT_KEY, JSON.stringify(draft));
  } catch {}
}

function clearDraftSession() {
  try {
    sessionStorage.removeItem(SESSION_DRAFT_KEY);
  } catch {}
}

// ─── Formatting & Stage Parsing ────────────────────────────────────────────

const MILESTONES = [
  { key: "Syncing repository", label: "Clone" },
  { key: "package.json", label: "Detect" },
  { key: "npm install", label: "Install" },
  { key: "npm run build", label: "Build" },
  { key: "dist", label: "Output" },
  { key: "Uploading", label: "Upload" },
  { key: "Attaching", label: "Domain" },
  { key: "SUCCESS", label: "Live" },
];

function parseMilestones(logs: string, status: string) {
  const isSuccess = status === "SUCCESS";
  const isBuilding =
    status === "BUILDING" || status === "dispatched" || status === "queued";

  return MILESTONES.map((m, i) => {
    if (isSuccess) return { ...m, done: true };
    const hit = logs ? logs.includes(m.key) : false;
    if (isBuilding && !hit) {
      if (i === 0 || i === 1) return { ...m, done: true };
      if (i === 2 && status === "BUILDING") return { ...m, done: true };
    }
    return { ...m, done: hit };
  });
}

function timeAgo(dateStr: string) {
  if (!dateStr) return "—";
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function statusMeta(status?: string): { dot: string; text: string; label: string } {
  if (!status) return { dot: "bg-[#525252]", text: "text-[#888888]", label: "Pending" };
  if (status === "SUCCESS")
    return { dot: "bg-[#EDEDED]", text: "text-[#EDEDED]", label: "Ready" };
  if (status === "FAILED" || status.includes("failed") || status.includes("invalid"))
    return { dot: "bg-red-500", text: "text-red-400", label: "Error" };
  if (status === "BUILDING")
    return { dot: "bg-[#A3A3A3]", text: "text-[#EDEDED]", label: "Building" };
  if (status === "dispatched" || status === "queued")
    return { dot: "bg-[#737373]", text: "text-[#A3A3A3]", label: "Queued" };
  return { dot: "bg-[#525252]", text: "text-[#A3A3A3]", label: status };
}

function cleanBuildLogs(rawLogs: string): string[] {
  if (!rawLogs) return [];

  let raw = rawLogs;
  try {
    if (raw.trim().startsWith("[") && raw.trim().endsWith("]")) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) raw = parsed.join("\n");
    }
  } catch {}

  const clean = raw
    .replace(/\\n/g, "\n")
    .replace(/\\"/g, '"')
    .replace(/\u001b\[[0-9;]*[a-zA-Z]/g, "")
    .replace(/\[[0-9;]*[a-zA-Z]/g, "")
    .replace(/\[[0-9;]*m/g, "")
    .replace(/\[36m|\[32m|\[39m|\[2K/g, "");

  return clean
    .split("\n")
    .map((l) => l.trim())
    .filter((line) => {
      if (!line) return false;
      if (
        line.startsWith('{"result"') ||
        line.startsWith('{"id"') ||
        line.startsWith('{"success"') ||
        line.startsWith('{"domain_id"') ||
        line.includes('"zone_tag":')
      ) {
        return false;
      }
      if (line.startsWith("[") && line.endsWith("]") && line.includes('"')) {
        return false;
      }
      return true;
    });
}

function CopyLogsButton({ lines }: { lines: string[] }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        navigator.clipboard.writeText(lines.join("\n"));
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      }}
      className="h-6 px-2 text-[11px] font-mono text-[#888888] hover:text-[#EDEDED] border border-[#222222] hover:border-[#3A3A3A] rounded flex items-center gap-1.5 cursor-pointer transition-colors"
    >
      {copied ? <Check size={11} /> : <Copy size={11} />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function StatusIndicator({ status }: { status?: string }) {
  const meta = statusMeta(status);
  return (
    <span className={`text-[12px] font-mono ${meta.text}`}>
      {meta.label}
    </span>
  );
}

function renderLogLine(line: string, idx: number) {
  const lower = line.toLowerCase();
  const isError =
    lower.includes("error") ||
    lower.includes("failed") ||
    lower.includes("fatal") ||
    lower.includes("exception");
  const isWarn =
    !isError &&
    (lower.includes("warn") ||
      lower.includes("warning") ||
      lower.includes("deprecated"));
  const isSuccess =
    !isError &&
    (lower.includes("success") ||
      lower.includes("complete") ||
      lower.includes("attached"));

  const textClass = isError
    ? "text-red-400"
    : isWarn
      ? "text-[#D4D4D4]"
      : isSuccess
        ? "text-[#EDEDED]"
        : "text-[#A3A3A3]";

  const rowClass = isError
    ? "bg-red-500/[0.06]"
    : "hover:bg-white/[0.02]";

  return (
    <div
      key={idx}
      className={`flex gap-4 px-3 py-[2px] font-mono text-[12px] leading-5 ${rowClass}`}
    >
      <span className="text-[#444444] select-none w-7 text-right shrink-0 tabular-nums text-[11px]">
        {idx + 1}
      </span>
      <span className={`${textClass} whitespace-pre-wrap break-all flex-1`}>
        {line}
      </span>
    </div>
  );
}

// ─── SCREEN 1: Projects Overview ───────────────────────────────────────────

function ScreenDashboard({
  projects,
  builds,
  githubConnected,
  loading,
  onNewProject,
  onSelectProject,
}: {
  projects: Project[];
  builds: Record<string, Build>;
  githubConnected: boolean;
  loading: boolean;
  onNewProject: () => void;
  onSelectProject: (p: Project) => void;
}) {
  const [filter, setFilter] = useState("");

  const handleConnectGitHub = () => {
    const token =
      localStorage.getItem("arcauth_token") || localStorage.getItem("authx_token");
    let target = `${API}/api/connect-github/status`;
    if (token) target += `?token=${encodeURIComponent(token)}`;
    window.location.href = target;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-28 text-[#666666] text-[13px] gap-2">
        <Loader2 className="animate-spin" size={15} />
        Loading projects
      </div>
    );
  }

  if (!githubConnected) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[55vh] text-center">
        <div className="border border-[#1F1F1F] rounded-md p-10 max-w-md w-full space-y-5">
          <div className="size-10 rounded-md border border-[#262626] flex items-center justify-center mx-auto">
            <FolderGit2 size={18} className="text-[#EDEDED]" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-[16px] font-medium tracking-tight text-[#EDEDED]">
              Connect GitHub
            </h2>
            <p className="text-[#737373] text-[13px] leading-relaxed">
              Install the Arcops GitHub App to import repositories and trigger automatic deployments on push.
            </p>
          </div>
          <button
            onClick={handleConnectGitHub}
            className="h-9 w-full bg-[#EDEDED] text-[#000000] font-medium text-[13px] px-4 rounded-md hover:bg-white transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <FolderGit2 size={14} />
            Continue with GitHub
          </button>
        </div>
      </div>
    );
  }

  const visibleProjects = filter.trim()
    ? projects.filter((p) =>
        p.repo.toLowerCase().includes(filter.trim().toLowerCase())
      )
    : projects;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#1A1A1A]">
        <div className="flex items-baseline gap-2.5">
          <h1 className="text-[20px] font-medium tracking-tight text-[#EDEDED]">
            Projects
          </h1>
          <span className="text-[13px] text-[#666666] tabular-nums">
            {projects.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {projects.length > 0 && (
            <div className="relative">
              <Search
                size={13}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#555555]"
              />
              <input
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder="Search projects..."
                className="h-8 w-48 sm:w-56 bg-[#000000] border border-[#222222] focus:border-[#444444] rounded-md pl-8 pr-3 text-[13px] text-[#EDEDED] placeholder-[#555555] outline-none transition-colors"
              />
            </div>
          )}
          <button
            onClick={onNewProject}
            className="h-8 bg-[#EDEDED] text-[#000000] font-medium text-[13px] px-3 rounded-md hover:bg-white transition-colors inline-flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <Plus size={14} /> Add New
          </button>
        </div>
      </div>

      {/* Empty State */}
      {projects.length === 0 ? (
        <div className="border border-[#1F1F1F] rounded-md py-16 px-6 text-center space-y-4">
          <FolderGit2 size={24} className="text-[#444444] mx-auto" />
          <div className="space-y-1">
            <h3 className="text-[#EDEDED] text-[14px] font-medium">
              No projects yet
            </h3>
            <p className="text-[#666666] text-[13px]">
              Import a GitHub repository to deploy your first app.
            </p>
          </div>
          <button
            onClick={onNewProject}
            className="h-8 bg-[#EDEDED] text-[#000000] font-medium text-[13px] px-3.5 rounded-md hover:bg-white transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus size={14} /> Import Repository
          </button>
        </div>
      ) : visibleProjects.length === 0 ? (
        <div className="border border-[#1F1F1F] rounded-md py-12 text-center text-[13px] text-[#666666]">
          No projects matching &ldquo;{filter}&rdquo;
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {visibleProjects.map((p) => {
            const b = builds[p.id];
            const repoName = p.repo.split("/")[1] || p.repo;
            const host = b?.deploy_url
              ? b.deploy_url.replace(/^https?:\/\//, "").replace(/\/$/, "")
              : "";

            return (
              <div
                key={p.id}
                onClick={() => onSelectProject(p)}
                className="border border-[#1F1F1F] hover:border-[#3A3A3A] rounded-md p-4 transition-colors cursor-pointer group flex flex-col justify-between min-h-[128px]"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[14px] font-medium text-[#EDEDED] truncate group-hover:text-white transition-colors">
                        {repoName}
                      </div>
                      <div className="text-[12px] font-mono text-[#666666] truncate mt-0.5">
                        {host || p.repo}
                      </div>
                    </div>
                    <StatusIndicator status={b?.status} />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 mt-4 border-t border-[#161616] text-[12px] text-[#666666]">
                  <span className="inline-flex items-center gap-2 min-w-0 truncate font-mono text-[11px]">
                    <span className="truncate">{p.repo}</span>
                    {p.root_directory ? (
                      <span className="text-[#888888] shrink-0">
                        ./{p.root_directory}
                      </span>
                    ) : null}
                  </span>
                  <span className="inline-flex items-center gap-1 shrink-0 tabular-nums text-[#737373]">
                    {b ? timeAgo(b.updated_at) : timeAgo(p.created_at)}
                    <ArrowUpRight
                      size={12}
                      className="text-[#444444] group-hover:text-[#EDEDED] transition-colors"
                    />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── SCREEN 2: Import & Configure Project ──────────────────────────────────

function ScreenNewProject({
  onBack,
  onDeploymentStarted,
  installationId,
}: {
  onBack: () => void;
  onDeploymentStarted: (buildId: string, project: Project) => void;
  installationId: number;
}) {
  const savedDraft = loadDraftSession();

  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [search, setSearch] = useState(savedDraft?.search || "");
  const [selectedRepo, setSelectedRepo] = useState<GitHubRepo | null>(
    savedDraft?.selectedRepo || null
  );

  const [projectName, setProjectName] = useState(savedDraft?.projectName || "");
  const [rootDir, setRootDir] = useState(savedDraft?.rootDir || "");
  const [editingRootDir, setEditingRootDir] = useState(
    savedDraft?.editingRootDir || false
  );

  const [showBuildSettings, setShowBuildSettings] = useState(
    savedDraft?.showBuildSettings || false
  );
  const [buildCommand, setBuildCommand] = useState(
    savedDraft?.buildCommand || "npm run build"
  );
  const [outputDir, setOutputDir] = useState(savedDraft?.outputDir || "dist");
  const [installCommand, setInstallCommand] = useState(
    savedDraft?.installCommand || "npm install"
  );

  const [showEnvVars, setShowEnvVars] = useState(
    savedDraft?.showEnvVars || false
  );
  const [envVars, setEnvVars] = useState<EnvVar[]>(
    savedDraft?.envVars || [{ key: "", value: "" }]
  );

  const [deploying, setDeploying] = useState(false);
  const [activeBuildId, setActiveBuildId] = useState<string | null>(null);
  const [activeBuild, setActiveBuild] = useState<Build | null>(null);
  const [error, setError] = useState("");
  const [loadingRepos, setLoadingRepos] = useState(true);
  const [repoInstallationId, setRepoInstallationId] = useState(0);

  useEffect(() => {
    saveDraftSession({
      selectedRepo,
      projectName,
      rootDir,
      editingRootDir,
      showBuildSettings,
      buildCommand,
      outputDir,
      installCommand,
      showEnvVars,
      envVars,
      search,
    });
  }, [
    selectedRepo,
    projectName,
    rootDir,
    editingRootDir,
    showBuildSettings,
    buildCommand,
    outputDir,
    installCommand,
    showEnvVars,
    envVars,
    search,
  ]);

  const handlePasteEnv = (
    e: React.ClipboardEvent<HTMLInputElement>,
    startIndex: number
  ) => {
    const pastedText = e.clipboardData.getData("text");
    if (!pastedText.includes("\n") && !pastedText.includes("=")) return;
    e.preventDefault();

    const parsed: EnvVar[] = [];
    for (const line of pastedText.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#") || trimmed.startsWith("//")) continue;
      const eqIdx = trimmed.indexOf("=");
      if (eqIdx === -1) continue;
      const key = trimmed.substring(0, eqIdx).trim();
      let value = trimmed.substring(eqIdx + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      if (key) parsed.push({ key, value });
    }

    if (parsed.length > 0) {
      setEnvVars((prev) => {
        const updated = [...prev];
        let idx = startIndex;
        for (const item of parsed) {
          if (idx < updated.length) updated[idx] = item;
          else updated.push(item);
          idx++;
        }
        return updated.filter(
          (item, i) => item.key || item.value || i === updated.length - 1
        );
      });
    }
  };

  useEffect(() => {
    fetch(`${API}/api/user/repos`, { headers: getAuthHeaders() })
      .then((r) => r.json())
      .then((data) => {
        setRepos(data.repos || []);
        if (typeof data.installation_id === "number" && data.installation_id > 0) {
          setRepoInstallationId(data.installation_id);
        }
        setLoadingRepos(false);
      })
      .catch(() => setLoadingRepos(false));
  }, []);

  useEffect(() => {
    if (!activeBuildId) return;
    const interval = setInterval(async () => {
      try {
        const res = await fetch(`${API}/api/builds/${activeBuildId}`, {
          headers: getAuthHeaders(),
        });
        const data = await res.json();
        if (data.build) setActiveBuild(data.build);
      } catch {}
    }, 2500);
    return () => clearInterval(interval);
  }, [activeBuildId]);

  const handleSelectRepo = (repo: GitHubRepo) => {
    setSelectedRepo(repo);
    setProjectName(repo.name.toLowerCase().replace(/[^a-z0-9-]/g, "-"));
  };

  const addEnvVar = () => setEnvVars([...envVars, { key: "", value: "" }]);
  const updateEnvVar = (idx: number, key: string, value: string) => {
    const updated = [...envVars];
    updated[idx] = { key, value };
    setEnvVars(updated);
  };
  const removeEnvVar = (idx: number) =>
    setEnvVars(envVars.filter((_, i) => i !== idx));

  const handleDeploy = async () => {
    if (!selectedRepo) return;
    setDeploying(true);
    setError("");

    try {
      const createRes = await fetch(`${API}/api/projects`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          repo: selectedRepo.full_name,
          installation_id: installationId || repoInstallationId,
          root_directory: rootDir,
        }),
      });
      const createData = await createRes.json();
      if (!createData.success) throw new Error("Failed to create project record");
      const proj = createData.project as Project;

      const deployRes = await fetch(`${API}/api/projects/${proj.id}/deploy`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ root_directory: rootDir }),
      });
      const deployData = await deployRes.json();
      if (!deployData.success)
        throw new Error(deployData.error || "Failed to dispatch build");

      clearDraftSession();
      setActiveBuildId(deployData.build_id);
      onDeploymentStarted(deployData.build_id, proj);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Deployment failed");
      setDeploying(false);
    }
  };

  const handleBackClick = () => {
    clearDraftSession();
    onBack();
  };

  const filteredRepos = repos.filter((r) =>
    r.full_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Breadcrumb & Header */}
      <div className="space-y-3 pb-4 border-b border-[#1A1A1A]">
        <button
          onClick={handleBackClick}
          className="text-[12px] text-[#737373] hover:text-[#EDEDED] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft size={13} /> Projects
        </button>
        <div>
          <h1 className="text-[20px] font-medium tracking-tight text-[#EDEDED]">
            {selectedRepo ? "Configure Project" : "Import Git Repository"}
          </h1>
          <p className="text-[13px] text-[#666666] mt-0.5">
            {selectedRepo
              ? "Review settings and deploy to production."
              : "Select a repository from your connected GitHub account."}
          </p>
        </div>
      </div>

      {/* Step 1: Repository Picker */}
      {!selectedRepo ? (
        <div className="space-y-3">
          <div className="relative">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#555555]"
            />
            <input
              className="w-full h-9 bg-[#000000] border border-[#222222] focus:border-[#444444] rounded-md text-[#EDEDED] placeholder-[#555555] text-[13px] pl-9 pr-3 outline-none transition-colors"
              placeholder="Search repositories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="border border-[#1F1F1F] rounded-md overflow-hidden">
            <div className="max-h-[460px] overflow-y-auto divide-y divide-[#161616] custom-scrollbar">
              {loadingRepos ? (
                <div className="py-12 text-center text-[#666666] text-[13px] flex items-center justify-center gap-2">
                  <Loader2 className="animate-spin" size={14} />
                  Loading repositories
                </div>
              ) : filteredRepos.length === 0 ? (
                <div className="py-12 text-center text-[#666666] text-[13px]">
                  No repositories found
                </div>
              ) : (
                filteredRepos.map((repo) => (
                  <div
                    key={repo.full_name}
                    className="flex items-center justify-between px-4 py-3 hover:bg-white/[0.02] transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FolderGit2
                        size={14}
                        className="text-[#555555] shrink-0"
                      />
                      <span className="text-[13px] font-medium text-[#EDEDED] truncate">
                        {repo.name}
                      </span>
                      {repo.private && (
                        <Lock size={11} className="text-[#555555] shrink-0" />
                      )}
                      <span className="text-[12px] font-mono text-[#555555] truncate hidden sm:inline">
                        {repo.full_name}
                      </span>
                    </div>
                    <button
                      onClick={() => handleSelectRepo(repo)}
                      className="h-7 bg-[#EDEDED] text-[#000000] font-medium text-[12px] px-3 rounded-md hover:bg-white transition-colors cursor-pointer shrink-0 ml-3"
                    >
                      Import
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Step 2: Configuration Form */
        <div className="space-y-4">
          <div className="border border-[#1F1F1F] rounded-md divide-y divide-[#1A1A1A]">
            {/* Selected Repo Row */}
            <div className="px-5 py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <FolderGit2 size={14} className="text-[#737373] shrink-0" />
                <span className="text-[13px] font-mono text-[#EDEDED] truncate">
                  {selectedRepo.full_name}
                </span>
                <span className="text-[11px] font-mono text-[#737373] inline-flex items-center gap-1 shrink-0">
                  <GitBranch size={11} /> main
                </span>
              </div>
              <button
                onClick={() => setSelectedRepo(null)}
                className="text-[12px] text-[#737373] hover:text-[#EDEDED] transition-colors cursor-pointer shrink-0"
              >
                Change
              </button>
            </div>

            {/* Core Inputs */}
            <div className="p-5 space-y-4">
              <div>
                <label className="text-[12px] text-[#888888] block mb-1.5">
                  Project Name
                </label>
                <input
                  className="w-full h-9 bg-[#000000] border border-[#222222] focus:border-[#444444] rounded-md text-[#EDEDED] text-[13px] px-3 outline-none transition-colors font-mono"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[12px] text-[#888888]">
                    Root Directory
                  </label>
                  <button
                    onClick={() => setEditingRootDir(!editingRootDir)}
                    className="text-[11px] text-[#888888] hover:text-[#EDEDED] transition-colors cursor-pointer"
                  >
                    {editingRootDir ? "Done" : "Edit"}
                  </button>
                </div>
                {editingRootDir ? (
                  <input
                    className="w-full h-9 bg-[#000000] border border-[#222222] focus:border-[#444444] rounded-md text-[#EDEDED] text-[13px] px-3 outline-none transition-colors font-mono"
                    placeholder="e.g. apps/web"
                    value={rootDir}
                    onChange={(e) => setRootDir(e.target.value)}
                  />
                ) : (
                  <div className="w-full h-9 flex items-center bg-[#080808] border border-[#1C1C1C] rounded-md text-[#A3A3A3] text-[13px] px-3 font-mono">
                    {rootDir ? `./${rootDir}` : "./"}
                  </div>
                )}
              </div>
            </div>

            {/* Build & Output Settings Disclosure */}
            <div>
              <button
                onClick={() => setShowBuildSettings(!showBuildSettings)}
                className="w-full px-5 py-3 flex items-center justify-between text-[13px] text-[#EDEDED] hover:bg-white/[0.02] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2 font-medium">
                  {showBuildSettings ? (
                    <ChevronDown size={14} className="text-[#737373]" />
                  ) : (
                    <ChevronRight size={14} className="text-[#737373]" />
                  )}
                  Build and Output Settings
                </span>
              </button>
              {showBuildSettings && (
                <div className="px-5 pb-5 pt-1 space-y-3">
                  <div>
                    <label className="text-[11px] text-[#737373] block mb-1">
                      Build Command
                    </label>
                    <input
                      className="w-full h-8 bg-[#000000] border border-[#222222] focus:border-[#444444] rounded-md text-[#EDEDED] text-[12px] px-3 outline-none font-mono"
                      value={buildCommand}
                      onChange={(e) => setBuildCommand(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-[#737373] block mb-1">
                      Output Directory
                    </label>
                    <input
                      className="w-full h-8 bg-[#000000] border border-[#222222] focus:border-[#444444] rounded-md text-[#EDEDED] text-[12px] px-3 outline-none font-mono"
                      value={outputDir}
                      onChange={(e) => setOutputDir(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-[#737373] block mb-1">
                      Install Command
                    </label>
                    <input
                      className="w-full h-8 bg-[#000000] border border-[#222222] focus:border-[#444444] rounded-md text-[#EDEDED] text-[12px] px-3 outline-none font-mono"
                      value={installCommand}
                      onChange={(e) => setInstallCommand(e.target.value)}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Environment Variables Disclosure */}
            <div>
              <button
                onClick={() => setShowEnvVars(!showEnvVars)}
                className="w-full px-5 py-3 flex items-center justify-between text-[13px] text-[#EDEDED] hover:bg-white/[0.02] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2 font-medium">
                  {showEnvVars ? (
                    <ChevronDown size={14} className="text-[#737373]" />
                  ) : (
                    <ChevronRight size={14} className="text-[#737373]" />
                  )}
                  Environment Variables
                </span>
                <span className="text-[11px] font-mono text-[#666666] tabular-nums">
                  {envVars.filter((v) => v.key).length} added
                </span>
              </button>
              {showEnvVars && (
                <div className="px-5 pb-5 pt-1 space-y-3">
                  <p className="text-[12px] text-[#666666]">
                    Paste a <code className="font-mono text-[#A3A3A3]">.env</code> file into any key field to populate multiple rows.
                  </p>

                  <div className="space-y-2">
                    {envVars.map((v, i) => (
                      <div key={i} className="flex gap-2">
                        <input
                          className="flex-1 h-8 bg-[#000000] border border-[#222222] focus:border-[#444444] rounded-md text-[#EDEDED] placeholder-[#555555] text-[12px] px-2.5 outline-none font-mono transition-colors"
                          placeholder="KEY"
                          value={v.key}
                          onChange={(e) =>
                            updateEnvVar(i, e.target.value, v.value)
                          }
                          onPaste={(e) => handlePasteEnv(e, i)}
                        />
                        <input
                          className="flex-1 h-8 bg-[#000000] border border-[#222222] focus:border-[#444444] rounded-md text-[#EDEDED] placeholder-[#555555] text-[12px] px-2.5 outline-none font-mono transition-colors"
                          placeholder="VALUE"
                          value={v.value}
                          onChange={(e) =>
                            updateEnvVar(i, v.key, e.target.value)
                          }
                        />
                        <button
                          type="button"
                          onClick={() => removeEnvVar(i)}
                          className="h-8 w-8 flex items-center justify-center text-[#555555] hover:text-[#EDEDED] border border-[#222222] rounded-md transition-colors cursor-pointer shrink-0"
                        >
                          <X size={13} />
                        </button>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={addEnvVar}
                    className="h-7 px-2.5 text-[12px] text-[#A3A3A3] hover:text-[#EDEDED] border border-[#222222] hover:border-[#3A3A3A] rounded-md transition-colors inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus size={12} /> Add More
                  </button>
                </div>
              )}
            </div>

            {/* Footer / Submit */}
            <div className="p-5 space-y-3">
              {error && (
                <div className="text-red-400 text-[12px] flex items-center gap-2 border border-red-500/20 bg-red-500/[0.06] rounded-md px-3 py-2">
                  <AlertCircle size={14} className="shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                onClick={handleDeploy}
                disabled={deploying}
                className="w-full h-9 bg-[#EDEDED] hover:bg-white text-[#000000] font-medium text-[13px] rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {deploying ? (
                  <>
                    <Loader2 className="animate-spin" size={14} /> Deploying
                  </>
                ) : (
                  "Deploy"
                )}
              </button>
            </div>
          </div>

          {/* Live Deployment Progress */}
          {deploying && (
            <div className="border border-[#1F1F1F] rounded-md p-5 space-y-3">
              <div className="text-[13px] font-medium text-[#EDEDED]">
                Deployment Progress
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {parseMilestones(
                  activeBuild?.logs || "",
                  activeBuild?.status || "dispatched"
                ).map((m, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-1.5 text-[12px] ${
                      m.done ? "text-[#EDEDED]" : "text-[#555555]"
                    }`}
                  >
                    {m.done ? (
                      <Check size={12} className="text-[#EDEDED]" />
                    ) : (
                      <span className="text-[#444444] font-mono">—</span>
                    )}
                    {m.label}
                  </div>
                ))}
              </div>
              {activeBuild?.deploy_url && (
                <div className="pt-3 border-t border-[#1A1A1A] flex items-center justify-between gap-3">
                  <a
                    href={activeBuild.deploy_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[12px] font-mono text-[#EDEDED] hover:underline truncate flex items-center gap-1.5"
                  >
                    {activeBuild.deploy_url.replace(/^https?:\/\//, "")}
                    <ExternalLink size={12} className="text-[#737373]" />
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── SCREEN 3: Project Detail ──────────────────────────────────────────────

function ScreenProjectDetail({
  project,
  onBack,
}: {
  project: Project;
  onBack: () => void;
}) {
  const queryClient = useQueryClient();
  const [builds, setBuilds] = useState<Build[]>([]);
  const [deploying, setDeploying] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [expandedBuildId, setExpandedBuildId] = useState<string | null>(null);
  const buildsRef = useRef<string>("");

  const repoName = project.repo.split("/")[1] || project.repo;

  const loadBuilds = useCallback(async () => {
    try {
      const res = await fetch(`${API}/api/projects/${project.id}/builds`, {
        headers: getAuthHeaders(),
      });
      const data = await res.json();
      const list = data.builds || [];
      const jsonStr = JSON.stringify(list);
      if (jsonStr !== buildsRef.current) {
        buildsRef.current = jsonStr;
        setBuilds(list);
        if (list.length > 0) {
          setExpandedBuildId((prev) => prev || list[0].id);
        }
      }
    } catch {}
  }, [project.id]);

  useEffect(() => {
    loadBuilds();
    const interval = setInterval(loadBuilds, 5000);

    const latest = builds[0];
    if (
      latest &&
      (latest.status === "BUILDING" ||
        latest.status === "dispatched" ||
        latest.status === "queued")
    ) {
      const es = new EventSource(`${API}/api/builds/stream/${latest.id}`);
      es.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data) loadBuilds();
        } catch {}
      };
      return () => {
        es.close();
        clearInterval(interval);
      };
    }

    return () => clearInterval(interval);
  }, [loadBuilds, builds[0]?.id, builds[0]?.status]);

  const latestBuild = builds[0];
  const liveUrl = latestBuild?.deploy_url || "";
  const liveHost = liveUrl
    ? liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : "";

  const handleRedeploy = async () => {
    setDeploying(true);
    try {
      const res = await fetch(`${API}/api/projects/${project.id}/deploy`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ root_directory: project.root_directory }),
      });
      const data = await res.json();
      if (data.success) setTimeout(loadBuilds, 1500);
    } catch {}
    setDeploying(false);
  };

  const handleDelete = async () => {
    if (
      !confirm(
        `Delete ${repoName}? This will detach the custom domain and remove the project.`
      )
    )
      return;
    setDeleting(true);
    try {
      const res = await fetch(`${API}/api/projects/${project.id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });
      const data = await res.json();
      if (data.success) {
        queryClient.invalidateQueries({ queryKey: ["projects"] });
        onBack();
      }
    } catch {}
    setDeleting(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb + Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#1A1A1A]">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 text-[12px] text-[#666666]">
            <button
              onClick={onBack}
              className="hover:text-[#EDEDED] transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft size={12} /> Projects
            </button>
            <span>/</span>
            <span className="text-[#A3A3A3] truncate">{repoName}</span>
          </div>
          <h1 className="text-[20px] font-medium tracking-tight text-[#EDEDED] truncate">
            {repoName}
          </h1>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {liveUrl && (
            <button
              onClick={() => window.open(liveUrl, "_blank")}
              className="h-8 px-3 text-[13px] font-medium text-[#EDEDED] border border-[#222222] hover:border-[#3A3A3A] rounded-md transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              Visit <ExternalLink size={12} className="text-[#737373]" />
            </button>
          )}
          <button
            onClick={handleRedeploy}
            disabled={deploying || deleting}
            className="h-8 px-3 bg-[#EDEDED] hover:bg-white text-[#000000] text-[13px] font-medium rounded-md transition-colors inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            {deploying ? (
              <Loader2 className="animate-spin" size={13} />
            ) : (
              <RefreshCw size={12} />
            )}
            Redeploy
          </button>
          <button
            onClick={handleDelete}
            disabled={deploying || deleting}
            title="Delete project"
            className="h-8 w-8 flex items-center justify-center text-[#666666] hover:text-red-400 border border-[#222222] hover:border-red-500/30 rounded-md transition-colors cursor-pointer disabled:opacity-60"
          >
            {deleting ? (
              <Loader2 className="animate-spin" size={13} />
            ) : (
              <Trash2 size={13} />
            )}
          </button>
        </div>
      </div>

      {/* Production Deployment Summary */}
      <div className="border border-[#1F1F1F] rounded-md p-5 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-6">
        {/* Compact Deployment Tile */}
        <div
          onClick={() => liveUrl && window.open(liveUrl, "_blank")}
          className={`aspect-[16/9] border border-[#222222] rounded-md bg-[#050505] flex flex-col justify-between p-3 ${
            liveUrl
              ? "cursor-pointer hover:border-[#404040] transition-colors group"
              : "opacity-60"
          }`}
        >
          <div className="flex items-center justify-between text-[10px] font-mono text-[#666666]">
            <span className="inline-flex items-center gap-1">
              <Lock size={9} /> https
            </span>
            {liveUrl && (
              <ArrowUpRight
                size={12}
                className="text-[#555555] group-hover:text-[#EDEDED] transition-colors"
              />
            )}
          </div>
          <div className="flex items-center gap-2 min-w-0">
            <Globe size={14} className="text-[#555555] shrink-0" />
            <span className="text-[11px] font-mono text-[#D4D4D4] truncate">
              {liveHost || "Pending deployment"}
            </span>
          </div>
          <div className="text-[10px] font-mono text-[#555555]">
            Edge · TLS active
          </div>
        </div>

        {/* Metadata Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4 content-center">
          <div className="col-span-2">
            <div className="text-[11px] text-[#666666] mb-1">Deployment</div>
            {liveUrl ? (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] font-mono text-[#EDEDED] hover:underline inline-flex items-center gap-1.5 break-all"
              >
                {liveHost}
                <ExternalLink size={11} className="text-[#666666] shrink-0" />
              </a>
            ) : (
              <span className="text-[13px] text-[#666666]">Not deployed yet</span>
            )}
          </div>

          <div>
            <div className="text-[11px] text-[#666666] mb-1">Status</div>
            <StatusIndicator status={latestBuild?.status} />
          </div>

          <div>
            <div className="text-[11px] text-[#666666] mb-1">Updated</div>
            <span className="text-[13px] text-[#EDEDED] tabular-nums">
              {latestBuild ? timeAgo(latestBuild.created_at) : "—"}
            </span>
          </div>

          <div className="col-span-2">
            <div className="text-[11px] text-[#666666] mb-1">Repository</div>
            <span className="text-[13px] font-mono text-[#A3A3A3]">
              {project.repo}
            </span>
          </div>

          <div>
            <div className="text-[11px] text-[#666666] mb-1">Branch</div>
            <span className="text-[13px] font-mono text-[#A3A3A3] inline-flex items-center gap-1">
              <GitBranch size={12} className="text-[#666666]" /> main
            </span>
          </div>

          <div>
            <div className="text-[11px] text-[#666666] mb-1">Root</div>
            <span className="text-[13px] font-mono text-[#A3A3A3]">
              {project.root_directory ? `./${project.root_directory}` : "./"}
            </span>
          </div>
        </div>
      </div>

      {/* Deployments History */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-[14px] font-medium text-[#EDEDED]">Deployments</h2>
          <span className="text-[12px] text-[#666666] tabular-nums">
            {builds.length}
          </span>
        </div>

        <div className="border border-[#1F1F1F] rounded-md divide-y divide-[#161616] overflow-hidden">
          {builds.length === 0 ? (
            <div className="py-12 text-center text-[#666666] text-[13px]">
              No deployments recorded yet
            </div>
          ) : (
            builds.map((b) => {
              const isExpanded = expandedBuildId === b.id;
              const milestones = parseMilestones(b.logs || "", b.status);
              const logLines = cleanBuildLogs(b.logs || "");
              const meta = statusMeta(b.status);

              return (
                <div key={b.id}>
                  {/* Row */}
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedBuildId(isExpanded ? null : b.id)
                    }
                    className="w-full px-4 py-3 flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors cursor-pointer text-left"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-[13px] font-mono text-[#EDEDED] shrink-0">
                        {b.id.substring(0, 8)}
                      </span>
                      <span className="text-[12px] font-mono text-[#666666] truncate">
                        {b.commit_sha ? b.commit_sha.substring(0, 7) : "HEAD"}
                      </span>
                      <span
                        className={`text-[12px] font-mono hidden sm:inline ${meta.text}`}
                      >
                        {meta.label}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-[12px] text-[#666666] tabular-nums">
                        {timeAgo(b.created_at)}
                      </span>
                      {isExpanded ? (
                        <ChevronDown size={14} className="text-[#555555]" />
                      ) : (
                        <ChevronRight size={14} className="text-[#555555]" />
                      )}
                    </div>
                  </button>

                  {/* Expanded Log Drawer */}
                  {isExpanded && (
                    <div className="border-t border-[#161616] bg-[#050505] p-4 space-y-4">
                      {/* Compact horizontal pipeline */}
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pb-3 border-b border-[#161616]">
                        {milestones.map((m, idx) => (
                          <span
                            key={idx}
                            className={`inline-flex items-center gap-1.5 text-[11px] font-mono ${
                              m.done ? "text-[#EDEDED]" : "text-[#444444]"
                            }`}
                          >
                            {m.done ? (
                              <Check size={11} className="text-[#EDEDED]" />
                            ) : (
                              <span className="text-[#444444]">—</span>
                            )}
                            {m.label}
                          </span>
                        ))}
                      </div>

                      {/* Logs Header */}
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 text-[12px] text-[#888888]">
                          <Terminal size={12} />
                          Build Logs
                          {logLines.length > 0 && (
                            <span className="text-[11px] font-mono text-[#555555] tabular-nums">
                              {logLines.length} lines
                            </span>
                          )}
                        </span>
                        {logLines.length > 0 && (
                          <CopyLogsButton lines={logLines} />
                        )}
                      </div>

                      {/* Terminal */}
                      <div className="bg-[#000000] border border-[#1A1A1A] rounded-md py-2.5 overflow-x-auto min-h-[220px] max-h-[460px] custom-scrollbar">
                        {logLines.length > 0 ? (
                          <div>
                            {logLines.map((line, idx) =>
                              renderLogLine(line, idx)
                            )}
                          </div>
                        ) : b.status === "BUILDING" ||
                          b.status === "dispatched" ||
                          b.status === "queued" ? (
                          <div className="px-3 py-6 text-[12px] font-mono text-[#666666] flex items-center gap-2">
                            <Loader2 size={12} className="animate-spin" />
                            Waiting for build output...
                          </div>
                        ) : (
                          <div className="px-3 py-6 text-[12px] font-mono text-[#555555]">
                            No build logs available.
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

// ─── MAIN ENTRY POINT ──────────────────────────────────────────────────────

type ScreenMode = "dashboard" | "new_project" | "project_detail";

export function FrontedgeConsolePage() {
  const queryClient = useQueryClient();
  const [screen, setScreen] = useState<ScreenMode>("dashboard");
  const [builds, setBuilds] = useState<Record<string, Build>>({});
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const {
    data: projectsData,
    isLoading: loadingProjects,
    isError: projectsError,
  } = useQuery(projectsQueryOptions);

  const projects = projectsData?.projects ?? EMPTY_PROJECTS;
  const backendGithubConnected = projectsData?.github_connected;
  const backendInstallationId = projectsData?.installation_id ?? 0;

  const [fallbackStatus, setFallbackStatus] = useState<{
    checked: boolean;
    connected: boolean;
    installationId: number;
  }>({ checked: false, connected: false, installationId: 0 });
  const fallbackStartedRef = useRef(false);

  const needsLegacyFallback =
    !loadingProjects &&
    !projectsError &&
    projectsData !== undefined &&
    backendGithubConnected === undefined &&
    projects.length === 0 &&
    !fallbackStatus.checked;

  useEffect(() => {
    if (!needsLegacyFallback || fallbackStartedRef.current) return;
    fallbackStartedRef.current = true;
    let active = true;

    (async () => {
      try {
        const res = await fetch(`${API}/api/user/repos`, {
          headers: getAuthHeaders(),
        });
        const data = await res.json();
        if (active) {
          setFallbackStatus({
            checked: true,
            connected: data.github_connected === true,
            installationId:
              typeof data.installation_id === "number"
                ? data.installation_id
                : 0,
          });
        }
      } catch {
        if (active) {
          setFallbackStatus({
            checked: true,
            connected: false,
            installationId: 0,
          });
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [needsLegacyFallback]);

  const githubConnected =
    typeof backendGithubConnected === "boolean"
      ? backendGithubConnected
      : projects.length > 0 || fallbackStatus.connected;

  const installationId =
    backendInstallationId ||
    projects[0]?.installation_id ||
    fallbackStatus.installationId ||
    0;

  const loading = loadingProjects || needsLegacyFallback;
  const projectIdsKey = projects.map((p) => p.id).join(",");

  const loadProjectBuilds = useCallback(async (idsKey: string) => {
    if (!idsKey) {
      setBuilds({});
      return;
    }
    const ids = idsKey.split(",");
    const buildMap: Record<string, Build> = {};
    await Promise.all(
      ids.map(async (id) => {
        try {
          const br = await fetch(`${API}/api/projects/${id}/builds`, {
            headers: getAuthHeaders(),
          });
          if (!br.ok) return;
          const bd = await br.json();
          if (bd.builds?.length > 0) buildMap[id] = bd.builds[0];
        } catch {}
      })
    );
    setBuilds(buildMap);
  }, []);

  useEffect(() => {
    let active = true;
    if (!projectIdsKey) {
      setBuilds({});
      return;
    }
    const ids = projectIdsKey.split(",");
    (async () => {
      const buildMap: Record<string, Build> = {};
      await Promise.all(
        ids.map(async (id) => {
          try {
            const br = await fetch(`${API}/api/projects/${id}/builds`, {
              headers: getAuthHeaders(),
            });
            if (!br.ok) return;
            const bd = await br.json();
            if (bd.builds?.length > 0) buildMap[id] = bd.builds[0];
          } catch {}
        })
      );
      if (active) setBuilds(buildMap);
    })();
    return () => {
      active = false;
    };
  }, [projectIdsKey]);

  return (
    <div className="min-h-screen pt-20 pb-16 px-6 max-w-5xl mx-auto">
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #262626; border-radius: 3px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #3A3A3A; }
      `}</style>

      {screen === "dashboard" && (
        <ScreenDashboard
          projects={projects}
          builds={builds}
          githubConnected={githubConnected}
          loading={loading}
          onNewProject={() => setScreen("new_project")}
          onSelectProject={(p) => {
            setSelectedProject(p);
            setScreen("project_detail");
          }}
        />
      )}

      {screen === "new_project" && (
        <ScreenNewProject
          onBack={() => setScreen("dashboard")}
          onDeploymentStarted={(_buildId, proj) => {
            setSelectedProject(proj);
            setScreen("project_detail");
            queryClient.invalidateQueries({ queryKey: ["projects"] });
            loadProjectBuilds(
              projectIdsKey ? `${projectIdsKey},${proj.id}` : proj.id
            );
          }}
          installationId={installationId}
        />
      )}

      {screen === "project_detail" && selectedProject && (
        <ScreenProjectDetail
          project={selectedProject}
          onBack={() => setScreen("dashboard")}
        />
      )}
    </div>
  );
}

export const FrontedgeProjectPage = FrontedgeConsolePage;
export const FrontedgeBuildPage = FrontedgeConsolePage;
