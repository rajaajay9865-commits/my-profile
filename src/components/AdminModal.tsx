import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { signInWithPopup, signOut } from 'firebase/auth';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Edit3,
  Inbox,
  KeyRound,
  Layers,
  LogOut,
  Plus,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { PRESET_THUMBNAILS } from '../data/profileData.ts';
import { auth, googleAuthProvider } from '../lib/firebase.ts';
import type { ContactMessage, Project, ProjectCategory } from '../types/portfolio.ts';

interface AdminModalProps {
  open: boolean;
  onClose: () => void;
  onProjectsChanged: () => void;
}

type AdminTab = 'projects' | 'messages';

interface ProjectFormState {
  title: string;
  category: ProjectCategory;
  description: string;
  techStack: string;
  imageUrl: string;
  githubUrl: string;
  liveUrl: string;
  highlights: string;
  displayOrder: string;
}

const EMPTY_FORM: ProjectFormState = {
  title: '',
  category: 'AI & NLP',
  description: '',
  techStack: '',
  imageUrl: PRESET_THUMBNAILS[0].url,
  githubUrl: 'https://github.com/rajaajay9865-commits',
  liveUrl: '',
  highlights: '',
  displayOrder: '6',
};

export function AdminModal({ open, onClose, onProjectsChanged }: AdminModalProps) {
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [adminIdentity, setAdminIdentity] = useState<string | null>(null);
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [showApiKeyForm, setShowApiKeyForm] = useState(false);

  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTab>('projects');
  const [projects, setProjects] = useState<Project[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [messagesTotal, setMessagesTotal] = useState(0);
  const [dataLoading, setDataLoading] = useState(false);
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formState, setFormState] = useState<ProjectFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const handleClose = useCallback(() => {
    setAuthToken(null);
    setAdminIdentity(null);
    setApiKeyInput('');
    setAuthError(null);
    setActionNotice(null);
    setActionError(null);
    setEditingId(null);
    setShowForm(false);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, handleClose]);

  const loadAdminData = useCallback(async (token: string) => {
    setDataLoading(true);
    setActionError(null);
    try {
      const [projRes, msgRes] = await Promise.all([
        fetch('/api/projects/admin', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch('/api/contact?page=1&limit=50', {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      const projJson = await projRes.json();
      if (!projRes.ok) {
        throw new Error(projJson.error || 'Admin verification failed.');
      }

      const msgJson = await msgRes.json();
      if (!msgRes.ok) {
        throw new Error(msgJson.error || 'Unable to load contact messages.');
      }

      setProjects(projJson.projects || []);
      setAdminIdentity(projJson.admin?.email || 'Authenticated Admin');
      setMessages(msgJson.items || []);
      setMessagesTotal(msgJson.total ?? (msgJson.items?.length || 0));
      return true;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to authenticate.';
      setAuthError(msg);
      setAuthToken(null);
      setAdminIdentity(null);
      return false;
    } finally {
      setDataLoading(false);
    }
  }, []);

  const handleGoogleSignIn = async () => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      const cred = await signInWithPopup(auth, googleAuthProvider);
      const idToken = await cred.user.getIdToken(true);
      const ok = await loadAdminData(idToken);
      if (ok) {
        setAuthToken(idToken);
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Google Sign-In was cancelled or failed.';
      setAuthError(msg);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleApiKeySignIn = async (e: FormEvent) => {
    e.preventDefault();
    if (!apiKeyInput.trim()) {
      setAuthError('Enter the configured server Admin API Key.');
      return;
    }
    setAuthLoading(true);
    setAuthError(null);
    const key = apiKeyInput.trim();
    const ok = await loadAdminData(key);
    if (ok) {
      setAuthToken(key);
      setApiKeyInput('');
    }
    setAuthLoading(false);
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch {
      // Ignore if authenticated via API key
    }
    setAuthToken(null);
    setAdminIdentity(null);
    setProjects([]);
    setMessages([]);
    setEditingId(null);
    setShowForm(false);
  };

  const openCreateForm = () => {
    setEditingId(null);
    setFormState({
      ...EMPTY_FORM,
      displayOrder: String(projects.length + 1),
    });
    setActionError(null);
    setActionNotice(null);
    setShowForm(true);
  };

  const openEditForm = (project: Project) => {
    setEditingId(project.id);
    setFormState({
      title: project.title,
      category: project.category,
      description: project.description,
      techStack: project.techStack.join(', '),
      imageUrl: project.imageUrl,
      githubUrl: project.githubUrl,
      liveUrl: project.liveUrl,
      highlights: project.highlights,
      displayOrder: String(project.displayOrder ?? 0),
    });
    setActionError(null);
    setActionNotice(null);
    setShowForm(true);
  };

  const handleSaveProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!authToken) return;
    setSaving(true);
    setActionError(null);
    setActionNotice(null);

    try {
      const endpoint = editingId ? `/api/projects/${editingId}` : '/api/projects';
      const method = editingId ? 'PUT' : 'POST';
      const res = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          title: formState.title,
          category: formState.category,
          description: formState.description,
          techStack: formState.techStack,
          imageUrl: formState.imageUrl,
          githubUrl: formState.githubUrl,
          liveUrl: formState.liveUrl,
          highlights: formState.highlights,
          displayOrder: Number(formState.displayOrder) || 0,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Unable to save project.');
      }
      setActionNotice(editingId ? 'Project updated.' : 'Project added to portfolio.');
      setShowForm(false);
      setEditingId(null);
      await loadAdminData(authToken);
      onProjectsChanged();
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : 'Unable to save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProject = async (id: number) => {
    if (!authToken) return;
    setActionError(null);
    setActionNotice(null);
    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Unable to delete project.');
      setActionNotice('Project deleted.');
      await loadAdminData(authToken);
      onProjectsChanged();
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : 'Unable to delete project.');
    }
  };

  const handleToggleMessageRead = async (msg: ContactMessage) => {
    if (!authToken) return;
    setActionError(null);
    try {
      const res = await fetch(`/api/contact/${msg.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ isRead: !msg.isRead }),
      });
      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error || 'Unable to update message.');
      }
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, isRead: !m.isRead } : m))
      );
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : 'Unable to update message.');
    }
  };

  const handleDeleteMessage = async (id: number) => {
    if (!authToken) return;
    setActionError(null);
    try {
      const res = await fetch(`/api/contact/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error || 'Unable to delete message.');
      }
      setMessages((prev) => prev.filter((m) => m.id !== id));
      setMessagesTotal((prev) => Math.max(0, prev - 1));
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : 'Unable to delete message.');
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio Admin Portal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A2215]/70 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] rounded-2xl bg-white border border-[#DCE3D4] shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#F4F7F0] border-b border-[#DCE3D4] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#3D4E29]" aria-hidden="true" />
            <div>
              <h2 className="font-display text-lg font-semibold text-[#1A2215]">
                Portfolio Admin
              </h2>
              {adminIdentity && (
                <p className="text-xs text-[#5A6751]">Signed in as {adminIdentity}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {authToken && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#4F5B46] hover:text-[#1A2215] bg-white border border-[#CFD8C5] hover:border-[#3D4E29] rounded-lg transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                Sign Out
              </button>
            )}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close admin panel"
              className="w-9 h-9 rounded-lg border border-[#CFD8C5] bg-white text-[#4F5B46] hover:text-[#1A2215] hover:border-[#3D4E29] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Unauthenticated Sign-In Gate */}
        {!authToken ? (
          <div className="p-8 sm:p-12 max-w-md mx-auto w-full text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#EEF2E7] border border-[#DCE3D4] flex items-center justify-center mx-auto mb-5">
              <KeyRound className="w-6 h-6 text-[#3D4E29]" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#1A2215] mb-2">
              Owner Sign-In Required
            </h3>
            <p className="text-sm text-[#4F5B46] leading-relaxed mb-7">
              Authenticate with the portfolio owner Google account to create, edit, or delete
              projects and view contact messages.
            </p>

            {authError && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-left text-xs text-red-800"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="button"
              disabled={authLoading}
              onClick={handleGoogleSignIn}
              className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold text-white bg-[#3D4E29] hover:bg-[#2A371C] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
            >
              {authLoading ? 'Verifying...' : 'Sign in with Google'}
            </button>

            <div className="mt-6 pt-5 border-t border-[#E6ECE0]">
              <button
                type="button"
                onClick={() => setShowApiKeyForm((v) => !v)}
                className="text-xs text-[#5A6751] hover:text-[#1A2215] transition-colors cursor-pointer"
              >
                {showApiKeyForm ? 'Hide Admin API Key Login' : 'Have a server Admin API Key?'}
              </button>

              {showApiKeyForm && (
                <form onSubmit={handleApiKeySignIn} className="mt-4 space-y-3 text-left">
                  <input
                    type="password"
                    value={apiKeyInput}
                    onChange={(e) => setApiKeyInput(e.target.value)}
                    placeholder="Enter server ADMIN_API_KEY"
                    className="w-full rounded-lg bg-[#FAFBF8] border border-[#CFD8C5] px-3.5 py-2.5 text-sm text-[#1A2215] placeholder-[#7C8873] focus:outline-none focus:border-[#3D4E29]"
                  />
                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full px-4 py-2.5 text-xs font-semibold text-[#1A2215] bg-[#EEF2E7] hover:bg-[#E1E8D7] border border-[#CFD8C5] rounded-lg transition-colors cursor-pointer"
                  >
                    Unlock with API Key
                  </button>
                </form>
              )}
            </div>
          </div>
        ) : (
          /* Authenticated Workspace */
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Workspace Tabs */}
            <div className="px-6 pt-3 bg-[#F4F7F0] border-b border-[#DCE3D4] flex items-center justify-between gap-4">
              <div className="flex items-center gap-6">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('projects');
                    setShowForm(false);
                  }}
                  className={`relative pb-3 inline-flex items-center gap-2 text-sm font-medium transition-colors cursor-pointer ${
                    activeTab === 'projects'
                      ? 'text-[#1A2215] font-semibold'
                      : 'text-[#5A6751] hover:text-[#1A2215]'
                  }`}
                >
                  <Layers className="w-4 h-4 text-[#3D4E29]" aria-hidden="true" />
                  Projects ({projects.length})
                  {activeTab === 'projects' && (
                    <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#3D4E29]" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('messages')}
                  className={`relative pb-3 inline-flex items-center gap-2 text-sm font-medium transition-colors cursor-pointer ${
                    activeTab === 'messages'
                      ? 'text-[#1A2215] font-semibold'
                      : 'text-[#5A6751] hover:text-[#1A2215]'
                  }`}
                >
                  <Inbox className="w-4 h-4 text-[#8B6D23]" aria-hidden="true" />
                  Contact Inbox ({messagesTotal})
                  {activeTab === 'messages' && (
                    <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#3D4E29]" />
                  )}
                </button>
              </div>

              {activeTab === 'projects' && !showForm && (
                <button
                  type="button"
                  onClick={openCreateForm}
                  className="mb-2 inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#3D4E29] hover:bg-[#2A371C] rounded-lg transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  Add Project
                </button>
              )}
            </div>

            <div className="p-6 overflow-y-auto flex-1 space-y-4">
              {actionError && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-800"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600" aria-hidden="true" />
                  <span>{actionError}</span>
                </div>
              )}

              {actionNotice && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-3 text-xs text-emerald-900"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  <span>{actionNotice}</span>
                </div>
              )}

              {dataLoading ? (
                <p className="text-sm text-[#5A6751] py-8 text-center">Loading records...</p>
              ) : activeTab === 'projects' ? (
                showForm ? (
                  <form onSubmit={handleSaveProject} className="space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-[#E5EBE0]">
                      <h3 className="font-display text-base font-semibold text-[#1A2215]">
                        {editingId ? 'Edit Project' : 'New Portfolio Project'}
                      </h3>
                      <button
                        type="button"
                        onClick={() => {
                          setShowForm(false);
                          setEditingId(null);
                        }}
                        className="text-xs text-[#5A6751] hover:text-[#1A2215] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-[#4F5B46] mb-1.5">
                          Title
                        </label>
                        <input
                          required
                          value={formState.title}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, title: e.target.value }))
                          }
                          className="w-full rounded-lg bg-[#FAFBF8] border border-[#CFD8C5] px-3 py-2 text-sm text-[#1A2215] focus:outline-none focus:border-[#3D4E29]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#4F5B46] mb-1.5">
                          Category
                        </label>
                        <select
                          value={formState.category}
                          onChange={(e) =>
                            setFormState((s) => ({
                              ...s,
                              category: e.target.value as ProjectCategory,
                            }))
                          }
                          className="w-full rounded-lg bg-[#FAFBF8] border border-[#CFD8C5] px-3 py-2 text-sm text-[#1A2215] focus:outline-none focus:border-[#3D4E29]"
                        >
                          <option value="AI & NLP">AI &amp; NLP</option>
                          <option value="Full-Stack">Full-Stack</option>
                          <option value="IoT & Hardware">IoT &amp; Hardware</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#4F5B46] mb-1.5">
                        Description
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={formState.description}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, description: e.target.value }))
                        }
                        className="w-full rounded-lg bg-[#FAFBF8] border border-[#CFD8C5] px-3 py-2 text-sm text-[#1A2215] focus:outline-none focus:border-[#3D4E29]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-[#4F5B46] mb-1.5">
                          Tech Stack (comma-separated)
                        </label>
                        <input
                          required
                          placeholder="Node.js, Express, PostgreSQL"
                          value={formState.techStack}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, techStack: e.target.value }))
                          }
                          className="w-full rounded-lg bg-[#FAFBF8] border border-[#CFD8C5] px-3 py-2 text-sm text-[#1A2215] focus:outline-none focus:border-[#3D4E29]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#4F5B46] mb-1.5">
                          Display Order
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={999}
                          value={formState.displayOrder}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, displayOrder: e.target.value }))
                          }
                          className="w-full rounded-lg bg-[#FAFBF8] border border-[#CFD8C5] px-3 py-2 text-sm text-[#1A2215] font-mono tabular-nums focus:outline-none focus:border-[#3D4E29]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#4F5B46] mb-1.5">
                        Key Deliverable Highlight (optional)
                      </label>
                      <input
                        value={formState.highlights}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, highlights: e.target.value }))
                        }
                        className="w-full rounded-lg bg-[#FAFBF8] border border-[#CFD8C5] px-3 py-2 text-sm text-[#1A2215] focus:outline-none focus:border-[#3D4E29]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-[#4F5B46] mb-1.5">
                          GitHub URL (optional)
                        </label>
                        <input
                          type="url"
                          placeholder="https://github.com/..."
                          value={formState.githubUrl}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, githubUrl: e.target.value }))
                          }
                          className="w-full rounded-lg bg-[#FAFBF8] border border-[#CFD8C5] px-3 py-2 text-sm text-[#1A2215] focus:outline-none focus:border-[#3D4E29]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#4F5B46] mb-1.5">
                          Live Demo URL (optional)
                        </label>
                        <input
                          type="url"
                          placeholder="https://..."
                          value={formState.liveUrl}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, liveUrl: e.target.value }))
                          }
                          className="w-full rounded-lg bg-[#FAFBF8] border border-[#CFD8C5] px-3 py-2 text-sm text-[#1A2215] focus:outline-none focus:border-[#3D4E29]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#4F5B46] mb-1.5">
                        Thumbnail Visual (preset or HTTPS URL)
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <select
                          value={
                            PRESET_THUMBNAILS.some((p) => p.url === formState.imageUrl)
                              ? formState.imageUrl
                              : ''
                          }
                          onChange={(e) => {
                            if (e.target.value) {
                              setFormState((s) => ({ ...s, imageUrl: e.target.value }));
                            }
                          }}
                          className="rounded-lg bg-[#FAFBF8] border border-[#CFD8C5] px-3 py-2 text-xs text-[#1A2215] focus:outline-none focus:border-[#3D4E29]"
                        >
                          <option value="">Custom URL</option>
                          {PRESET_THUMBNAILS.map((preset) => (
                            <option key={preset.url} value={preset.url}>
                              {preset.label}
                            </option>
                          ))}
                        </select>
                        <input
                          value={formState.imageUrl}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, imageUrl: e.target.value }))
                          }
                          placeholder="/src/assets/images/... or https://..."
                          className="flex-1 rounded-lg bg-[#FAFBF8] border border-[#CFD8C5] px-3 py-2 text-xs text-[#1A2215] focus:outline-none focus:border-[#3D4E29]"
                        />
                      </div>
                    </div>

                    <div className="pt-2 flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setShowForm(false);
                          setEditingId(null);
                        }}
                        className="px-4 py-2 text-xs font-medium text-[#4F5B46] hover:text-[#1A2215] border border-[#CFD8C5] rounded-lg cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={saving}
                        className="px-5 py-2 text-xs font-semibold text-white bg-[#3D4E29] hover:bg-[#2A371C] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                      >
                        {saving
                          ? 'Saving...'
                          : editingId
                          ? 'Save Changes'
                          : 'Create Project'}
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-3">
                    {projects.map((proj) => (
                      <div
                        key={proj.id}
                        className="rounded-xl bg-[#FAFBF8] border border-[#DCE3D4] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-[#8B6D23] mb-0.5">
                            {proj.category} · Order{' '}
                            <span className="font-mono tabular-nums">{proj.displayOrder}</span>
                          </p>
                          <h4 className="font-display text-sm sm:text-base font-semibold text-[#1A2215] truncate">
                            {proj.title}
                          </h4>
                          <p className="text-xs text-[#5A6751] truncate mt-0.5">
                            {proj.techStack.join(' · ')}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => openEditForm(proj)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1A2215] bg-white hover:bg-[#EEF2E7] border border-[#CFD8C5] rounded-lg transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5 text-[#3D4E29]" aria-hidden="true" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProject(proj.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              ) : messages.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-sm font-semibold text-[#1A2215] mb-1">No messages yet</p>
                  <p className="text-xs text-[#5A6751]">
                    Submissions from the portfolio contact form will appear here.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {messages.map((msg) => (
                    <article
                      key={msg.id}
                      className={`rounded-xl border p-4 transition-colors ${
                        msg.isRead
                          ? 'bg-[#FAFBF8] border-[#DCE3D4]'
                          : 'bg-[#F0F5EA] border-[#3D4E29]/45'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-semibold text-[#1A2215]">{msg.name}</h4>
                            <span className="text-xs font-medium text-[#3D4E29]">{msg.email}</span>
                          </div>
                          <p className="font-mono text-[11px] text-[#64715A] tabular-nums mt-0.5">
                            {new Date(msg.createdAt).toLocaleString()} ·{' '}
                            {msg.isRead ? 'Read' : 'Unread'}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleToggleMessageRead(msg)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#1A2215] bg-white hover:bg-[#EEF2E7] border border-[#CFD8C5] rounded-lg transition-colors cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5 text-[#3D4E29]" aria-hidden="true" />
                            {msg.isRead ? 'Mark Unread' : 'Mark Read'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteMessage(msg.id)}
                            aria-label={`Delete message from ${msg.name}`}
                            className="p-1.5 text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <p className="text-sm text-[#2C3625] leading-relaxed whitespace-pre-wrap">
                        {msg.message}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
