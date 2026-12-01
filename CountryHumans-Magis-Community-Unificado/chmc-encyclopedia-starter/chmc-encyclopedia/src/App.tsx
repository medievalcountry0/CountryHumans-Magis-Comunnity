import { useEffect, useMemo, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { JSONContent } from "@tiptap/core";
import {
  BookOpen, Castle, Dna, Users, Library, ShieldCheck, Crown,
  Moon, Sun, LogOut, Menu, X, Plus, Search, ChevronRight,
  FileText, ScrollText, FolderOpen, FolderPlus, Pencil, Trash2,
  ArrowUp, ArrowDown, LockKeyhole, ImagePlus, Eye, History,
  RotateCcw, Save, Clock, Copy, Check, Database, Settings, ChevronDown,
} from "lucide-react";
import { hasSupabaseConfig, supabase } from "./supabase";
import RichEditor from "./RichEditor";
import ArticleReader from "./ArticleReader";
import { DEFAULT_SITE_SETTINGS, SEED_ENTRIES } from "./seedData";

type ModuleKey = "inicio" | "lore" | "castas" | "fichas" | "biblioteca" | "admin";
type Role = "admin" | "editor" | "viewer";

type Entry = {
  id: string;
  module: string;
  title: string;
  slug: string;
  summary: string | null;
  body: string;
  category: string | null;
  parent_id: string | null;
  sort_order: number;
  updated_at: string;
  content_json: JSONContent | null;
  cover_image: string | null;
  cover_alt: string | null;
};

type EntryVersion = {
  id: string;
  entry_id: string;
  module: string | null;
  title: string | null;
  category: string | null;
  summary: string | null;
  changed_by: string | null;
  changed_at: string;
};

type UserProfile = {
  id: string;
  email: string | null;
  display_name: string | null;
  role: Role;
  is_blocked?: boolean;
  last_seen_at?: string | null;
  created_at: string;
};

type SiteSettings = {
  site_title: string;
  site_subtitle: string;
  ficha_title: string;
  ficha_instructions: string;
  ficha_template: string;
};

const modules = [
  { key: "inicio", label: "Inicio", description: "Bienvenida, guía y disposiciones institucionales", icon: BookOpen },
  { key: "lore", label: "Lore", description: "Los 10 Reinos, su historia y organización", icon: Castle },
  { key: "castas", label: "Castas", description: "Grimorio y tratado biológico de las 13 Castas", icon: Dna },
  { key: "fichas", label: "Fichas", description: "Plantilla oficial y registro de personajes", icon: Users },
  { key: "biblioteca", label: "Biblioteca", description: "Bibliografía y documentos de consulta", icon: Library },
  { key: "admin", label: "Administración", description: "Gestión global del archivo, base inicial y versiones", icon: ShieldCheck },
] as const;

function makeSlug(value: string) {
  return value.toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function App() {
  const [active, setActive] = useState<ModuleKey>("inicio");
  const [dark, setDark] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [session, setSession] = useState<any>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [role, setRole] = useState<Role | null>(null);
  const [isBlocked, setIsBlocked] = useState(false);
  const [roleLoading, setRoleLoading] = useState(false);
  const [roleError, setRoleError] = useState("");
  const [onlineUserIds, setOnlineUserIds] = useState<Record<string, boolean>>({});

  const [siteSettings, setSiteSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [savingSettings, setSavingSettings] = useState(false);
  const [seedingDb, setSeedingDb] = useState(false);

  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [branchFilter, setBranchFilter] = useState("TODAS");
  const [parentId, setParentId] = useState<string | null>(null);
  const [viewingEntry, setViewingEntry] = useState<Entry | null>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  function toggleExpand(id: string) {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }
  const [copiedTemplate, setCopiedTemplate] = useState(false);

  const [showEditor, setShowEditor] = useState(false);
  const [editing, setEditing] = useState<Entry | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [summary, setSummary] = useState("");
  const [body, setBody] = useState("");
  const [contentJson, setContentJson] = useState<JSONContent | null>(null);
  const [editorParent, setEditorParent] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [coverAlt, setCoverAlt] = useState("");
  const [uploadingCover, setUploadingCover] = useState(false);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [notice, setNotice] = useState("");

  const [versions, setVersions] = useState<EntryVersion[]>([]);
  const [versionsLoading, setVersionsLoading] = useState(false);
  const [restoringVersion, setRestoringVersion] = useState<string | null>(null);

  const [usersList, setUsersList] = useState<UserProfile[]>([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [userActionId, setUserActionId] = useState<string | null>(null);

  const canEdit = role === "admin" || role === "editor";
  const isAdmin = role === "admin";
  const currentModule = modules.find((item) => item.key === active);

  const categoryFilters = useMemo(() => {
    if (active !== "castas" && active !== "fichas") return [];
    const unique = Array.from(
      new Set(
        entries
          .filter((entry) => entry.parent_id === parentId && entry.category)
          .map((entry) => entry.category as string)
      )
    );
    return ["TODAS", ...unique];
  }, [active, entries, parentId]);

  const currentEntries = useMemo(() => {
    return entries
      .filter((entry) => entry.parent_id === parentId)
      .filter((entry) => {
        if ((active === "castas" || active === "fichas") && branchFilter !== "TODAS") {
          if (entry.category !== branchFilter) return false;
        }
        const term = query.trim().toLowerCase();
        if (!term) return true;
        return entry.title.toLowerCase().includes(term) ||
          (entry.summary ?? "").toLowerCase().includes(term) ||
          (entry.category ?? "").toLowerCase().includes(term) ||
          (entry.body ?? "").toLowerCase().includes(term);
      })
      .sort((a, b) => a.sort_order !== b.sort_order
        ? a.sort_order - b.sort_order
        : a.title.localeCompare(b.title));
  }, [active, branchFilter, entries, parentId, query]);

  const ancestors = useMemo(() => {
    const result: Entry[] = [];
    let current = entries.find((entry) => entry.id === parentId);
    const visited = new Set<string>();
    while (current && !visited.has(current.id)) {
      visited.add(current.id);
      result.unshift(current);
      current = current.parent_id
        ? entries.find((entry) => entry.id === current!.parent_id)
        : undefined;
    }
    return result;
  }, [entries, parentId]);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, newSession) => setSession(newSession)
    );
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const client = supabase;
    if (!client || !session?.user?.id) {
      setRole(null);
      setRoleLoading(false);
      setRoleError("");
      return;
    }
    let cancelled = false;
    async function loadRole() {
      setRoleLoading(true);
      setRoleError("");
      const { data, error } = await client!
        .from("profiles").select("role, is_blocked")
        .eq("id", session.user.id).maybeSingle();
      if (cancelled) return;
      if (error) {
        setRole(null);
        setIsBlocked(false);
        setRoleError("No se pudieron consultar tus permisos.");
      } else if (data?.role === "admin" || data?.role === "editor" || data?.role === "viewer") {
        setRole(data.role);
        setIsBlocked(Boolean(data.is_blocked));
        client!.from("profiles").update({ last_seen_at: new Date().toISOString() }).eq("id", session.user.id).then(() => {});
      } else {
        setRole(null);
        setIsBlocked(false);
        setRoleError("Tu cuenta todavía no tiene un rol asignado.");
      }
      setRoleLoading(false);
    }
    loadRole();
    return () => { cancelled = true; };
  }, [session]);


  useEffect(() => {
    const client = supabase;
    if (!client || !session?.user?.id) {
      setOnlineUserIds({});
      return;
    }
    const channel = client.channel("grimorio-online", {
      config: { presence: { key: session.user.id } },
    });

    const syncPresence = () => {
      const state = channel.presenceState();
      const activeMap: Record<string, boolean> = {};
      Object.keys(state).forEach((key) => {
        activeMap[key] = true;
      });
      setOnlineUserIds(activeMap);
    };

    channel
      .on("presence", { event: "sync" }, syncPresence)
      .on("presence", { event: "join" }, syncPresence)
      .on("presence", { event: "leave" }, syncPresence)
      .subscribe(async (status) => {
        if (status === "SUBSCRIBED") {
          await channel.track({
            user_id: session.user.id,
            email: session.user.email,
            online_at: new Date().toISOString(),
          });
        }
      });

    return () => {
      channel.unsubscribe();
    };
  }, [session]);

  async function loadSiteSettings() {
    const client = supabase;
    if (!client || !session) return;
    const { data, error } = await client
      .from("site_settings")
      .select("site_title, site_subtitle, ficha_title, ficha_instructions, ficha_template")
      .eq("id", 1)
      .maybeSingle();

    if (!error && data) {
      const merged: SiteSettings = {
        site_title: data.site_title || DEFAULT_SITE_SETTINGS.site_title,
        site_subtitle: data.site_subtitle || DEFAULT_SITE_SETTINGS.site_subtitle,
        ficha_title: data.ficha_title || DEFAULT_SITE_SETTINGS.ficha_title,
        ficha_instructions: data.ficha_instructions || DEFAULT_SITE_SETTINGS.ficha_instructions,
        ficha_template: data.ficha_template || DEFAULT_SITE_SETTINGS.ficha_template,
      };
      setSiteSettings(merged);
      setSettingsForm(merged);
    }
  }

  useEffect(() => {
    if (session) loadSiteSettings();
  }, [session]);

  useEffect(() => {
    const client = supabase;
    if (!client || !session || active === "admin") {
      setEntries([]);
      return;
    }
    let cancelled = false;
    async function loadEntries() {
      setLoading(true);
      const { data, error } = await client!
        .from("entries").select("*").eq("module", active)
        .order("sort_order", { ascending: true })
        .order("title", { ascending: true });
      if (cancelled) return;
      if (error) setNotice("No se pudieron cargar los artículos.");
      else setEntries((data ?? []) as Entry[]);
      setLoading(false);
    }
    setParentId(null);
    setQuery("");
    setBranchFilter("TODAS");
    setViewingEntry(null);
    loadEntries();
    return () => { cancelled = true; };
  }, [active, session]);

  async function refreshEntries() {
    const client = supabase;
    if (!client || !session || active === "admin") return;
    const { data, error } = await client
      .from("entries").select("*").eq("module", active)
      .order("sort_order", { ascending: true })
      .order("title", { ascending: true });
    if (error) {
      setNotice("No se pudieron actualizar los artículos.");
      return;
    }
    setEntries((data ?? []) as Entry[]);
  }

  async function loadVersions() {
    const client = supabase;
    if (!client || !isAdmin) return;
    setVersionsLoading(true);
    const { data, error } = await client
      .from("entry_versions").select("*")
      .order("changed_at", { ascending: false })
      .limit(100);
    if (error) {
      setNotice("No se pudo cargar el historial de versiones.");
      setVersions([]);
    } else {
      setVersions((data ?? []) as EntryVersion[]);
    }
    setVersionsLoading(false);
  }

  async function loadUsers() {
    const client = supabase;
    if (!client || !isAdmin) return;
    setUsersLoading(true);
    const { data, error } = await client
      .from("profiles")
      .select("id, email, display_name, role, is_blocked, last_seen_at, created_at")
      .order("created_at", { ascending: true });
    if (error) {
      setNotice("No se pudo cargar la lista de usuarios.");
      setUsersList([]);
    } else {
      setUsersList((data ?? []) as UserProfile[]);
    }
    setUsersLoading(false);
  }

  async function updateUserRole(userId: string, newRole: Role) {
    const client = supabase;
    if (!client || !isAdmin || userActionId) return;
    setUserActionId(userId);
    const { error } = await client.from("profiles").update({ role: newRole }).eq("id", userId);
    if (error) {
      setNotice(`No se pudo actualizar el rol: ${error.message}`);
    } else {
      setNotice("Rol actualizado correctamente.");
      await loadUsers();
    }
    setUserActionId(null);
  }

  async function toggleBlockUser(user: UserProfile) {
    const client = supabase;
    if (!client || !isAdmin || userActionId) return;
    if (user.id === session?.user?.id) {
      setNotice("No podés restringir tu propia cuenta de administrador.");
      return;
    }
    const nextBlocked = !Boolean(user.is_blocked);
    setUserActionId(user.id);
    const { error } = await client
      .from("profiles")
      .update({ is_blocked: nextBlocked })
      .eq("id", user.id);
    if (error) {
      setNotice(`No se pudo actualizar la restricción: ${error.message}`);
    } else {
      setNotice(nextBlocked ? "Usuario restringido." : "Acceso habilitado nuevamente.");
      await loadUsers();
    }
    setUserActionId(null);
  }

  async function deleteUserAccess(user: UserProfile) {
    const client = supabase;
    if (!client || !isAdmin || userActionId) return;
    if (user.id === session?.user?.id) {
      setNotice("No podés eliminar tu propia cuenta de administrador.");
      return;
    }
    const label = user.email || user.display_name || user.id;
    if (!window.confirm(`¿Eliminar definitivamente el acceso de "${label}"? Ya no podrá iniciar sesión en el Grimorio.`)) return;
    setUserActionId(user.id);
    const { error } = await client.rpc("admin_delete_user", { target_user_id: user.id });
    if (error) {
      setNotice(`No se pudo eliminar el acceso: ${error.message}`);
    } else {
      setNotice(`Acceso de "${label}" eliminado.`);
      await loadUsers();
    }
    setUserActionId(null);
  }

  useEffect(() => {
    if (active === "admin" && isAdmin) {
      loadVersions();
      loadUsers();
    } else {
      setVersions([]);
      setUsersList([]);
    }
  }, [active, isAdmin]);

  useEffect(() => {
    if (!showEditor || !dirty) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [showEditor, dirty]);

  function confirmDiscard() {
    if (!dirty) return true;
    return window.confirm("Tenés cambios sin guardar. ¿Querés descartarlos?");
  }

  function closeEditor() {
    if (!confirmDiscard()) return;
    setShowEditor(false);
    setDirty(false);
  }

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const client = supabase;
    if (!client) {
      setAuthError("La conexión con la base de datos no está configurada.");
      return;
    }
    setAuthError("");
    const { error } = await client.auth.signInWithPassword({ email, password });
    if (error) setAuthError("Correo o contraseña incorrectos.");
  }

  async function signOut() {
    if (showEditor && !confirmDiscard()) return;
    const client = supabase;
    if (!client) return;
    await client.auth.signOut();
    setRole(null);
    setEntries([]);
    setViewingEntry(null);
    setActive("inicio");
    setShowEditor(false);
    setDirty(false);
  }

  async function copyFichaTemplate() {
    try {
      await navigator.clipboard.writeText(siteSettings.ficha_template);
      setCopiedTemplate(true);
      setNotice("Plantilla oficial copiada al portapapeles.");
      setTimeout(() => setCopiedTemplate(false), 2500);
    } catch {
      setNotice("No se pudo copiar automáticamente. Seleccioná el texto del recuadro y copialo manualmente.");
    }
  }

  async function saveGlobalSettings(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const client = supabase;
    if (!client || !isAdmin || !session?.user?.id || savingSettings) return;
    setSavingSettings(true);
    setNotice("Guardando configuración global...");
    const payload = {
      id: 1,
      site_title: settingsForm.site_title.trim() || DEFAULT_SITE_SETTINGS.site_title,
      site_subtitle: settingsForm.site_subtitle.trim() || DEFAULT_SITE_SETTINGS.site_subtitle,
      ficha_title: settingsForm.ficha_title.trim() || DEFAULT_SITE_SETTINGS.ficha_title,
      ficha_instructions: settingsForm.ficha_instructions.trim(),
      ficha_template: settingsForm.ficha_template,
      updated_at: new Date().toISOString(),
      updated_by: session.user.id,
    };
    const { error } = await client.from("site_settings").upsert(payload, { onConflict: "id" });
    setSavingSettings(false);
    if (error) {
      setNotice(`No se pudo guardar la configuración global: ${error.message}`);
      return;
    }
    setSiteSettings({
      site_title: payload.site_title,
      site_subtitle: payload.site_subtitle,
      ficha_title: payload.ficha_title,
      ficha_instructions: payload.ficha_instructions,
      ficha_template: payload.ficha_template,
    });
    setNotice("Configuración global y plantilla oficial publicadas para toda la comunidad.");
  }

  async function seedBaseData(mode: "missing" | "reset") {
    const client = supabase;
    if (!client || !isAdmin || !session?.user?.id || seedingDb) return;

    if (mode === "reset") {
      const confirmed = window.confirm(
        "¿Restaurar Inicio, Lore (10 Reinos), Castas (13 Castas) y la plantilla oficial a su versión original de fábrica? Se reemplazarán los textos editados de esas secciones (las fichas de personajes y biblioteca no se borrarán)."
      );
      if (!confirmed) return;
    }

    setSeedingDb(true);
    setNotice(mode === "reset" ? "Restaurando base inicial..." : "Cargando contenido inicial...");

    try {
      if (mode === "reset") {
        const { error: delError } = await client
          .from("entries")
          .delete()
          .in("module", ["inicio", "lore", "castas"]);
        if (delError) throw delError;

        const { error: setError } = await client.from("site_settings").upsert({
          id: 1,
          ...DEFAULT_SITE_SETTINGS,
          updated_at: new Date().toISOString(),
          updated_by: session.user.id,
        }, { onConflict: "id" });
        if (setError) throw setError;
        setSiteSettings(DEFAULT_SITE_SETTINGS);
        setSettingsForm(DEFAULT_SITE_SETTINGS);
      } else {
        const { data: existingSettings } = await client
          .from("site_settings")
          .select("id")
          .eq("id", 1)
          .maybeSingle();
        if (!existingSettings) {
          await client.from("site_settings").insert({
            id: 1,
            ...DEFAULT_SITE_SETTINGS,
            updated_at: new Date().toISOString(),
            updated_by: session.user.id,
          });
          setSiteSettings(DEFAULT_SITE_SETTINGS);
          setSettingsForm(DEFAULT_SITE_SETTINGS);
        }
      }

      const { data: existingRows, error: fetchErr } = await client
        .from("entries")
        .select("id, module, slug")
        .in("module", ["inicio", "lore", "castas"]);
      if (fetchErr) throw fetchErr;

      const existingMap = new Map<string, string>();
      (existingRows ?? []).forEach((row: { id: string; module: string; slug: string }) => {
        existingMap.set(`${row.module}::${row.slug}`, row.id);
      });

      const moduleCounters: Record<string, number> = { inicio: 0, lore: 0, castas: 0 };

      for (const item of SEED_ENTRIES) {
        const sortOrder = moduleCounters[item.module]++;
        const parentKey = `${item.module}::${item.slug}`;
        let parentEntryId = existingMap.get(parentKey);

        if (!parentEntryId) {
          const { data: insertedParent, error: pErr } = await client
            .from("entries")
            .insert({
              module: item.module,
              title: item.title,
              slug: item.slug,
              category: item.category ?? null,
              summary: item.summary ?? null,
              body: item.body,
              parent_id: null,
              sort_order: sortOrder,
              created_by: session.user.id,
              updated_by: session.user.id,
            })
            .select("id")
            .single();
          if (pErr) throw pErr;
          parentEntryId = insertedParent.id;
          existingMap.set(parentKey, parentEntryId!);
        }

        if (item.children && parentEntryId) {
          for (let cIdx = 0; cIdx < item.children.length; cIdx++) {
            const child = item.children[cIdx];
            const childKey = `${item.module}::${child.slug}`;
            if (!existingMap.has(childKey)) {
              const { data: insertedChild, error: cErr } = await client
                .from("entries")
                .insert({
                  module: item.module,
                  title: child.title,
                  slug: child.slug,
                  category: child.category ?? null,
                  summary: child.summary ?? null,
                  body: child.body,
                  parent_id: parentEntryId,
                  sort_order: cIdx,
                  created_by: session.user.id,
                  updated_by: session.user.id,
                })
                .select("id")
                .single();
              if (cErr) throw cErr;
              existingMap.set(childKey, insertedChild.id);
            }
          }
        }
      }

      setNotice(
        mode === "reset"
          ? "Base inicial restaurada correctamente (Inicio, 10 Reinos, 13 Castas y Plantilla de Ficha)."
          : "Contenido inicial faltante cargado correctamente."
      );
      if (isAdmin) await loadVersions();
    } catch (error: any) {
      setNotice(`Error al procesar la base inicial: ${error?.message || "Error desconocido"}`);
    } finally {
      setSeedingDb(false);
    }
  }

  function openNew(targetParent: string | null = parentId) {
    if (!canEdit) return;
    setEditing(null);
    setTitle("");
    setCategory((active === "castas" || active === "fichas") && branchFilter !== "TODAS" ? branchFilter : "");
    setSummary("");
    setBody("");
    setContentJson(null);
    setCoverImage("");
    setCoverAlt("");
    setEditorParent(targetParent ?? "");
    setDirty(false);
    setNotice("");
    setShowEditor(true);
  }

  function openEdit(entry: Entry) {
    if (!canEdit) return;
    setEditing(entry);
    setTitle(entry.title);
    setCategory(entry.category ?? "");
    setSummary(entry.summary ?? "");
    setBody(entry.body ?? "");
    setContentJson(entry.content_json ?? null);
    setCoverImage(entry.cover_image ?? "");
    setCoverAlt(entry.cover_alt ?? "");
    setEditorParent(entry.parent_id ?? "");
    setDirty(false);
    setNotice("");
    setShowEditor(true);
  }

  function getDescendantIds(id: string): string[] {
    const result: string[] = [];
    const visited = new Set<string>();
    function visit(parent: string) {
      if (visited.has(parent)) return;
      visited.add(parent);
      const children = entries.filter((entry) => entry.parent_id === parent);
      for (const child of children) {
        result.push(child.id);
        visit(child.id);
      }
    }
    visit(id);
    return result;
  }

  async function uploadImage(file: File): Promise<string> {
    const client = supabase;
    if (!client || !session?.user?.id || !canEdit) {
      throw new Error("No tenés permisos para subir imágenes.");
    }
    if (!file.type.startsWith("image/")) {
      throw new Error("El archivo seleccionado no es una imagen.");
    }
    const safeName = file.name.toLowerCase().replace(/[^a-z0-9.-]/g, "-");
    const path = `${session.user.id}/${Date.now()}-${safeName}`;
    const { error } = await client.storage.from("grimorio-images")
      .upload(path, file, { cacheControl: "3600", upsert: false, contentType: file.type });
    if (error) throw error;
    const { data } = client.storage.from("grimorio-images").getPublicUrl(path);
    return data.publicUrl;
  }

  async function handleCoverUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setUploadingCover(true);
    setNotice("");
    try {
      const url = await uploadImage(file);
      setCoverImage(url);
      setDirty(true);
      setNotice("Portada cargada correctamente. Recordá guardar los cambios.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "No se pudo subir la portada.");
    } finally {
      setUploadingCover(false);
    }
  }

  async function saveEntry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const client = supabase;
    if (!client || !canEdit || saving) return;
    if (!title.trim()) {
      setNotice("El artículo necesita un título.");
      return;
    }
    const selectedParent = editorParent || null;
    if (editing && selectedParent &&
      (selectedParent === editing.id || getDescendantIds(editing.id).includes(selectedParent))) {
      setNotice("No podés colocar un apartado dentro de sí mismo.");
      return;
    }

    setSaving(true);
    setNotice("Guardando cambios...");
    const payload = {
      module: active,
      title: title.trim(),
      slug: editing ? editing.slug : makeSlug(title),
      category: category.trim() || null,
      summary: summary.trim() || null,
      body,
      content_json: contentJson,
      cover_image: coverImage || null,
      cover_alt: coverAlt.trim() || null,
      parent_id: selectedParent,
      updated_at: new Date().toISOString(),
      updated_by: session.user.id,
    };

    let error;
    if (editing) {
      const result = await client.from("entries").update(payload).eq("id", editing.id);
      error = result.error;
    } else {
      const siblings = entries.filter((entry) => entry.parent_id === selectedParent);
      const result = await client.from("entries").insert({
        ...payload, sort_order: siblings.length, created_by: session.user.id,
      });
      error = result.error;
    }

    setSaving(false);
    if (error) {
      setNotice(`No se pudo guardar: ${error.message}`);
      return;
    }

    setDirty(false);
    setShowEditor(false);
    setNotice(editing ? "Guardado correctamente. El artículo fue actualizado." : "Guardado correctamente. El apartado fue creado.");
    setParentId(selectedParent);
    await refreshEntries();
  }

  async function restoreVersion(version: EntryVersion) {
    const client = supabase;
    if (!client || !isAdmin || restoringVersion) return;
    const confirmed = window.confirm(
      `¿Restaurar la versión anterior de "${version.title ?? "este artículo"}"? La versión actual también quedará guardada en el historial.`
    );
    if (!confirmed) return;

    setRestoringVersion(version.id);
    const { error } = await client.rpc("restore_entry_version", {
      version_id: version.id,
    });
    if (error) {
      setNotice(`No se pudo restaurar la versión: ${error.message}`);
    } else {
      setNotice("Versión restaurada correctamente.");
      await loadVersions();
      await refreshEntries();
    }
    setRestoringVersion(null);
  }

  async function deleteEntry(entry: Entry) {
    const client = supabase;
    if (!client || !isAdmin) return;
    const children = entries.filter((item) => item.parent_id === entry.id);
    if (children.length > 0) {
      setNotice("Este apartado contiene subapartados. Primero tenés que moverlos o eliminarlos.");
      return;
    }
    if (!window.confirm(`¿Querés eliminar "${entry.title}"? Esta acción no se puede deshacer.`)) return;
    const { error } = await client.from("entries").delete().eq("id", entry.id);
    if (error) {
      setNotice("No se pudo eliminar el artículo.");
      return;
    }
    if (viewingEntry?.id === entry.id) setViewingEntry(null);
    setNotice("Artículo eliminado.");
    await refreshEntries();
  }

  async function moveEntry(entry: Entry, direction: -1 | 1) {
    const client = supabase;
    if (!client || !canEdit) return;
    const siblings = entries.filter((item) => item.parent_id === entry.parent_id)
      .sort((a, b) => a.sort_order !== b.sort_order
        ? a.sort_order - b.sort_order
        : a.title.localeCompare(b.title));
    const index = siblings.findIndex((item) => item.id === entry.id);
    const targetIndex = index + direction;
    if (index < 0 || targetIndex < 0 || targetIndex >= siblings.length) return;
    const reordered = [...siblings];
    const [selected] = reordered.splice(index, 1);
    reordered.splice(targetIndex, 0, selected);
    for (let position = 0; position < reordered.length; position++) {
      const { error } = await client.from("entries")
        .update({ sort_order: position }).eq("id", reordered[position].id);
      if (error) {
        setNotice("No se pudo reordenar el contenido.");
        await refreshEntries();
        return;
      }
    }
    await refreshEntries();
  }

  function openModule(key: ModuleKey) {
    if (showEditor && !confirmDiscard()) return;
    setShowEditor(false);
    setDirty(false);
    setActive(key);
    setParentId(null);
    setQuery("");
    setBranchFilter("TODAS");
    setViewingEntry(null);
    setExpandedIds({});
    setMobileMenu(false);
    setNotice("");
  }

  const isAccordionModule = active === "lore" || active === "castas";

  function formatFilterLabel(cat: string) {
    if (cat === "TODAS") return active === "castas" ? "Todas las castas" : "Todos los reinos";
    const clean = cat.replace(/\s*\([^)]*\)/g, "").trim();
    if (active === "castas") {
      if (clean.toLowerCase().startsWith("rama ")) {
        return "Casta " + clean.slice(5).trim();
      }
    }
    return clean;
  }

  const filteredFlatEntries = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    return entries
      .filter((entry) => {
        if ((active === "castas" || active === "fichas") && branchFilter !== "TODAS" && entry.category !== branchFilter) {
          return false;
        }
        return (
          entry.title.toLowerCase().includes(term) ||
          (entry.summary ?? "").toLowerCase().includes(term) ||
          (entry.category ?? "").toLowerCase().includes(term) ||
          (entry.body ?? "").toLowerCase().includes(term)
        );
      })
      .sort((a, b) => a.sort_order !== b.sort_order ? a.sort_order - b.sort_order : a.title.localeCompare(b.title));
  }, [active, branchFilter, entries, query]);

  function renderAccordionNode(entry: Entry, siblings: Entry[], depth: number, visited: Set<string>) {
    if (visited.has(entry.id) || depth > 6) return null;
    const nextVisited = new Set(visited);
    nextVisited.add(entry.id);

    const children = entries
      .filter((item) => item.parent_id === entry.id)
      .sort((a, b) => a.sort_order !== b.sort_order ? a.sort_order - b.sort_order : a.title.localeCompare(b.title));
    const isOpen = Boolean(expandedIds[entry.id]);
    const siblingIndex = siblings.findIndex((item) => item.id === entry.id);

    return (
      <div className={`accordion-item depth-${Math.min(depth, 3)}`} key={entry.id}>
        <div
          className={`accordion-header ${isOpen ? "open" : ""}`}
          role="button"
          tabIndex={0}
          aria-expanded={isOpen}
          onClick={() => toggleExpand(entry.id)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggleExpand(entry.id);
            }
          }}
        >
          <div className="accordion-title-wrap">
            <span className="accordion-chevron">
              {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
            </span>
            <div>
              <div className="entry-meta">
                {entry.category && <span>{entry.category}</span>}
                {children.length > 0 && (
                  <span>{children.length} {children.length === 1 ? "apartado" : "apartados"}</span>
                )}
              </div>
              <h3 className="accordion-title">{entry.title}</h3>
              {!isOpen && entry.summary && <p className="accordion-preview">{entry.summary}</p>}
            </div>
          </div>

          {canEdit && (
            <div className="entry-actions accordion-actions" onClick={(e) => e.stopPropagation()}>
              <button type="button" onClick={() => openNew(entry.id)} title="Añadir subapartado">
                <FolderPlus size={15} /> + Subapartado
              </button>
              <button type="button" onClick={() => openEdit(entry)} title="Editar">
                <Pencil size={15} /> Editar
              </button>
              <button type="button" onClick={() => moveEntry(entry, -1)} disabled={siblingIndex === 0} aria-label="Mover hacia arriba">
                <ArrowUp size={15} />
              </button>
              <button type="button" onClick={() => moveEntry(entry, 1)} disabled={siblingIndex === siblings.length - 1} aria-label="Mover hacia abajo">
                <ArrowDown size={15} />
              </button>
              {isAdmin && (
                <button type="button" className="danger-action" onClick={() => deleteEntry(entry)} aria-label="Eliminar">
                  <Trash2 size={15} />
                </button>
              )}
            </div>
          )}
        </div>

        {isOpen && (
          <div className="accordion-panel">
            {entry.summary && <p className="accordion-summary">{entry.summary}</p>}

            {children.length > 0 ? (
              <>
                {entry.body?.trim() && (
                  <div className="accordion-full-link">
                    <button type="button" className="secondary-button" onClick={() => setViewingEntry(entry)}>
                      <Eye size={15} /> Leer artículo completo de corrido
                    </button>
                  </div>
                )}
                <div className="accordion-children">
                  {children.map((child) => renderAccordionNode(child, children, depth + 1, nextVisited))}
                </div>
                {canEdit && (
                  <div className="accordion-add-child">
                    <button type="button" className="secondary-button" onClick={() => openNew(entry.id)}>
                      <Plus size={15} /> Añadir apartado dentro de "{entry.title}"
                    </button>
                  </div>
                )}
              </>
            ) : entry.body?.trim() ? (
              <div className="article-reader accordion-body-content" dangerouslySetInnerHTML={{ __html: entry.body }} />
            ) : (
              <p className="accordion-empty">Sin contenido redactado todavía.</p>
            )}
          </div>
        )}
      </div>
    );
  }

  if (!hasSupabaseConfig || !supabase) {
    return <div className="app"><main className="login-panel">
      <h1>{siteSettings.site_title}</h1><p>La conexión con Supabase no está configurada.</p>
    </main></div>;
  }

  if (!session) {
    return <div className="app"><main className="login-panel">
      <div className="brand-mark"><Crown size={30} /></div>
      <p className="eyebrow">{siteSettings.site_subtitle}</p>
      <h1>{siteSettings.site_title}</h1>
      <p>Archivo privado de conocimiento y documentación.</p>
      <form onSubmit={signIn}>
        <label htmlFor="email">Correo electrónico</label>
        <input id="email" type="email" value={email}
          onChange={(event) => setEmail(event.target.value)} placeholder="Tu correo" required />
        <label htmlFor="password">Contraseña</label>
        <input id="password" type="password" value={password}
          onChange={(event) => setPassword(event.target.value)} placeholder="Tu contraseña" required />
        {authError && <p className="notice">{authError}</p>}
        <button className="primary-button" type="submit">Ingresar al archivo</button>
      </form>
    </main></div>;
  }

  if (isBlocked) {
    return <div className="app"><main className="login-panel">
      <div className="brand-mark"><LockKeyhole size={30} /></div>
      <p className="eyebrow">{siteSettings.site_subtitle}</p>
      <h1>Acceso restringido</h1>
      <p>Tu cuenta fue restringida por la administración de {siteSettings.site_title}.</p>
      <button className="secondary-button" onClick={signOut}>Cerrar sesión</button>
    </main></div>;
  }

  return (
    <div className={`app ${dark ? "" : "light"}`}>
      <header className="topbar">
        <button className="icon-button mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Abrir menú">
          {mobileMenu ? <X /> : <Menu />}
        </button>
        <div className="brand">
          <div className="brand-mark"><Crown size={24} /></div>
          <div><div className="brand-name">{siteSettings.site_title}</div>
            <div className="brand-subtitle">{siteSettings.site_subtitle}</div></div>
        </div>
        <div className="topbar-actions">
          <button className="icon-button" onClick={() => setDark(!dark)} aria-label="Cambiar tema">
            {dark ? <Sun /> : <Moon />}
          </button>
          <button className="icon-button" onClick={signOut} aria-label="Salir"><LogOut /></button>
        </div>
      </header>

      <div className="layout">
        <aside className={`sidebar ${mobileMenu ? "open" : ""}`}>
          <div className="sidebar-heading">Archivo central</div>
          <nav>
            {modules.map((item) => {
              const Icon = item.icon;
              return <button key={item.key}
                className={`nav-item ${active === item.key ? "active" : ""}`}
                onClick={() => openModule(item.key)}>
                <Icon size={19} /><span>{item.label}</span><ChevronRight size={15} />
              </button>;
            })}
          </nav>
          <div className="sidebar-footer"><LockKeyhole size={15} /><span>Acceso privado</span></div>
        </aside>

        <main className="main-content">
          <div className="hero">
            <p className="eyebrow">{siteSettings.site_subtitle}</p>
            <h1>{currentModule?.label ?? siteSettings.site_title}</h1>
            <p>{currentModule?.description}</p>
          </div>

          {roleLoading && <div className="notice">Consultando tus permisos...</div>}
          {roleError && <div className="notice">{roleError}</div>}
          {notice && <div className="notice"><span>{notice}</span>
            <button onClick={() => setNotice("")} aria-label="Cerrar aviso"><X size={16} /></button>
          </div>}

          {active === "admin" ? (
            <section className="welcome-card">
              <ShieldCheck size={30} />
              <h2>Administración del archivo</h2>
              <p>Desde aquí se centraliza la gestión del acceso, configuración global y restauración de {siteSettings.site_title}.</p>
              <div className="entry-meta"><span>Tu cuenta</span><strong>{session.user.email}</strong></div>
              <div className="entry-meta"><span>Permisos actuales</span>
                <strong>{roleLoading ? "Consultando..." : role === "admin" ? "Administrador" : role === "editor" ? "Editor" : role === "viewer" ? "Lector" : "Sin rol asignado"}</strong>
              </div>
              <p>Los permisos de creación, edición y eliminación se aplican también desde la base de datos.</p>

              {isAdmin && (
                <>
                  <div className="admin-block">
                    <div className="section-head">
                      <div>
                        <h2><Settings size={21} /> Configuración global y plantilla de ficha</h2>
                        <p>Editá el título, subtítulo del portal y la plantilla oficial visible para todos los usuarios.</p>
                      </div>
                    </div>
                    <form className="admin-settings-form" onSubmit={saveGlobalSettings}>
                      <label htmlFor="global-title">Título del portal</label>
                      <input id="global-title" value={settingsForm.site_title}
                        onChange={(e) => setSettingsForm({ ...settingsForm, site_title: e.target.value })} required />

                      <label htmlFor="global-subtitle">Subtítulo del portal</label>
                      <input id="global-subtitle" value={settingsForm.site_subtitle}
                        onChange={(e) => setSettingsForm({ ...settingsForm, site_subtitle: e.target.value })} required />

                      <label htmlFor="global-ficha-title">Título de la plantilla de ficha</label>
                      <input id="global-ficha-title" value={settingsForm.ficha_title}
                        onChange={(e) => setSettingsForm({ ...settingsForm, ficha_title: e.target.value })} required />

                      <label htmlFor="global-ficha-instructions">Instrucciones de ficha</label>
                      <textarea id="global-ficha-instructions" rows={3} value={settingsForm.ficha_instructions}
                        onChange={(e) => setSettingsForm({ ...settingsForm, ficha_instructions: e.target.value })} />

                      <label htmlFor="global-ficha-template">Plantilla oficial (New Member Form)</label>
                      <textarea id="global-ficha-template" className="mono-textarea" rows={10} value={settingsForm.ficha_template}
                        onChange={(e) => setSettingsForm({ ...settingsForm, ficha_template: e.target.value })} />

                      <div className="modal-actions">
                        <button className="primary-button" type="submit" disabled={savingSettings}>
                          <Save size={17} /> {savingSettings ? "Guardando..." : "Guardar y publicar configuración"}
                        </button>
                      </div>
                    </form>
                  </div>

                  <div className="admin-block">
                    <div className="section-head">
                      <div>
                        <h2><Database size={21} /> Base inicial del Lore (The Magis Community)</h2>
                        <p>Cargá el lore precargado (Inicio, Reglas, 10 Reinos y 13 Castas) o restaurá esos módulos a su versión original de fábrica.</p>
                      </div>
                    </div>
                    <div className="admin-seed-actions">
                      <button className="secondary-button" onClick={() => seedBaseData("missing")} disabled={seedingDb}>
                        <Database size={16} /> {seedingDb ? "Procesando..." : "Cargar contenido inicial faltante"}
                      </button>
                      <button className="secondary-button danger-button" onClick={() => seedBaseData("reset")} disabled={seedingDb}>
                        <RotateCcw size={16} /> {seedingDb ? "Restaurando..." : "Restaurar base inicial de fábrica"}
                      </button>
                    </div>
                  </div>

                  <div className="admin-block">
                    <div className="section-head">
                      <div>
                        <h2><Users size={21} /> Miembros y estado de conexión</h2>
                        <p>Controlá quién está conectado en tiempo real, su rol, restricciones y borrado.</p>
                      </div>
                      <button className="secondary-button" onClick={loadUsers} disabled={usersLoading}>
                        <Clock size={16} /> Actualizar
                      </button>
                    </div>

                    {usersLoading ? <div className="empty-state">Cargando miembros...</div> :
                      usersList.length === 0 ? <div className="empty-state">No hay miembros registrados en profiles.</div> :
                      <div className="version-list">
                        {usersList.map((u) => {
                          const isSelf = u.id === session?.user?.id;
                          const isOnline = Boolean(onlineUserIds[u.id]);
                          const blocked = Boolean(u.is_blocked);
                          return (
                            <article className="version-card" key={u.id}>
                              <div className="version-info">
                                <div className="member-title-row">
                                  <strong>{u.email || u.display_name || "Usuario sin correo visible"}</strong>
                                  <span className={`status-pill ${isOnline ? "online" : "offline"}`}>
                                    {isOnline ? "Activo" : "Inactivo"}
                                  </span>
                                  {blocked && <span className="status-pill blocked">Restringido</span>}
                                </div>
                                <span>{u.display_name ? `${u.display_name} · ` : ""}{u.role === "admin" ? "Administrador" : u.role === "editor" ? "Editor" : "Lector (viewer)"}{isSelf ? " · (Tu cuenta)" : ""}</span>
                                <small>
                                  Alta: {new Date(u.created_at).toLocaleString("es-AR")}
                                  {u.last_seen_at ? ` · Última conexión: ${new Date(u.last_seen_at).toLocaleString("es-AR")}` : ""}
                                </small>
                              </div>
                              <div className="user-row-actions">
                                <select
                                  aria-label={`Rol de ${u.email || u.id}`}
                                  value={u.role}
                                  disabled={isSelf || userActionId === u.id}
                                  onChange={(e) => updateUserRole(u.id, e.target.value as Role)}
                                >
                                  <option value="viewer">Lector</option>
                                  <option value="editor">Editor</option>
                                  <option value="admin">Admin</option>
                                </select>
                                {!isSelf && (
                                  <>
                                    <button
                                      type="button"
                                      className="secondary-button"
                                      disabled={userActionId === u.id}
                                      onClick={() => toggleBlockUser(u)}
                                    >
                                      <LockKeyhole size={15} /> {blocked ? "Habilitar" : "Restringir"}
                                    </button>
                                    <button
                                      type="button"
                                      className="secondary-button danger-button"
                                      disabled={userActionId === u.id}
                                      onClick={() => deleteUserAccess(u)}
                                    >
                                      <Trash2 size={15} /> {userActionId === u.id ? "Procesando..." : "Borrar"}
                                    </button>
                                  </>
                                )}
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    }
                  </div>

                  <div className="version-history">
                    <div className="section-head">
                      <div><h2><History size={21} /> Historial de versiones</h2>
                        <p>Las últimas 100 modificaciones registradas.</p></div>
                      <button className="secondary-button" onClick={loadVersions} disabled={versionsLoading}>
                        <Clock size={16} /> Actualizar
                      </button>
                    </div>

                    {versionsLoading ? <div className="empty-state">Cargando historial...</div> :
                      versions.length === 0 ? <div className="empty-state">Todavía no hay versiones anteriores guardadas. Aparecerán cuando se edite un artículo existente.</div> :
                      <div className="version-list">
                        {versions.map((version) => (
                          <article className="version-card" key={version.id}>
                            <div className="version-info">
                              <strong>{version.title || "Artículo sin título"}</strong>
                              <span>{version.module || "Sección"}{version.category ? ` · ${version.category}` : ""}</span>
                              <small>{new Date(version.changed_at).toLocaleString("es-AR")} · Usuario: {version.changed_by ? version.changed_by.slice(0, 8) : "No identificado"}</small>
                            </div>
                            <button className="secondary-button"
                              onClick={() => restoreVersion(version)}
                              disabled={restoringVersion !== null}>
                              <RotateCcw size={15} />
                              {restoringVersion === version.id ? "Restaurando..." : "Restaurar"}
                            </button>
                          </article>
                        ))}
                      </div>
                    }
                  </div>
                </>
              )}
              {!isAdmin && <p className="form-hint">La configuración global, restauración de base e historial de versiones están disponibles únicamente para administradores.</p>}
            </section>
          ) : active === "inicio" && entries.length === 0 && !loading ? (
            <section className="welcome-card">
              <ScrollText size={32} /><h2>Bienvenido a {siteSettings.site_title}</h2>
              <p>Este archivo reúne la documentación, los registros y el conocimiento de {siteSettings.site_subtitle}.</p>
              <p>Seleccioná una sección del menú para comenzar a consultar su contenido.</p>
              {isAdmin && (
                <div style={{ marginTop: 18 }}>
                  <button className="primary-button" onClick={() => seedBaseData("missing")} disabled={seedingDb}>
                    <Database size={17} /> {seedingDb ? "Cargando..." : "Cargar base inicial de Lore (Reglas, 10 Reinos y 13 Castas)"}
                  </button>
                </div>
              )}
            </section>
          ) : viewingEntry ? (
            <section className="article-view">
              {viewingEntry.cover_image && <figure className="article-cover">
                <img src={viewingEntry.cover_image} alt={viewingEntry.cover_alt || viewingEntry.title} />
                {viewingEntry.cover_alt && <figcaption>{viewingEntry.cover_alt}</figcaption>}
              </figure>}
              <ArticleReader title={viewingEntry.title} category={viewingEntry.category}
                summary={viewingEntry.summary} content={viewingEntry.content_json}
                body={viewingEntry.body} onBack={() => setViewingEntry(null)} />
              {canEdit && <button className="secondary-button" onClick={() => openEdit(viewingEntry)}>
                <Pencil size={16} /> Editar artículo
              </button>}
            </section>
          ) : (
            <>
              {active === "fichas" && !parentId && (
                <section className="ficha-rules-card">
                  <p className="eyebrow">Lobby / Fichas — Normativa de Ingreso</p>
                  <h2>¡Importante!</h2>
                  <p className="ficha-important-alert">➤ Debes ser mayor de 17 años para ingresar a la comunidad.</p>
                  <ol className="ficha-rules-list">
                    <li><strong>Ingreso:</strong> Habla con cualquier administrador. Te explicará el funcionamiento de la comunidad, los personajes disponibles, la ficha y el plazo de entrega.</li>
                    <li><strong>Ficha y reserva:</strong> Tienes 24 horas para entregar tu ficha. Si necesitas más tiempo, avisa a un administrador antes de que termine el plazo. Si no lo haces, la reserva del personaje se perderá. Los miembros antiguos pueden solicitar una extensión de hasta 48 horas.</li>
                    <li><strong>Personajes:</strong> Cada miembro puede tener 2 personajes. Si mantienes buena actividad, la administración podrá autorizar un tercer personaje.</li>
                    <li><strong>Aprobación:</strong> Tu ficha será revisada por un administrador. Solo podrás entrar a los grupos principales cuando haya sido aprobada.</li>
                    <li><strong>Personajes permitidos:</strong> Solo se aceptan entidades geográficas reales (países, estados, ciudades, organizaciones, tribus antiguas, monarquías e imperios). No se permiten OC ni personajes de animes, caricaturas u otras franquicias. Personajes sólo fem y male.</li>
                    <li><strong>Habilidades:</strong> Explica qué hace cada habilidad, sus limitaciones, cuánto dura (TD) y cuánto tarda en recargarse (CD). Deben ser equilibradas y adecuadas para un rol narrativo. (<strong>TD:</strong> turnos que la habilidad permanece activa · <strong>CD:</strong> turnos necesarios para volver a usarla).</li>
                  </ol>
                </section>
              )}

              {active === "fichas" && !parentId && (
                <section className="ficha-template-card">
                  <div className="section-head">
                    <div>
                      <p className="eyebrow">Registro Oficial de Personajes</p>
                      <h2>{siteSettings.ficha_title}</h2>
                    </div>
                    <button className="primary-button" onClick={copyFichaTemplate}>
                      {copiedTemplate ? <Check size={17} /> : <Copy size={17} />}
                      {copiedTemplate ? "¡Plantilla copiada!" : "Copiar Plantilla Completa"}
                    </button>
                  </div>
                  {siteSettings.ficha_instructions && (
                    <p className="ficha-instructions">{siteSettings.ficha_instructions}</p>
                  )}
                  <pre className="ficha-template-box">{siteSettings.ficha_template}</pre>
                </section>
              )}

              <div className="section-head"><div><h2>Contenido del archivo</h2>
                <p>{parentId ? "Apartados y documentos de esta sección." : "Explorá los apartados disponibles."}</p></div>
                {canEdit && <button className="primary-button" onClick={() => openNew()}>
                  <Plus size={17} /> Nuevo apartado
                </button>}
              </div>

              <div className="toolbar">
                <div className="search-box"><Search size={17} />
                  <input value={query} onChange={(event) => setQuery(event.target.value)}
                    placeholder={
                      active === "castas"
                        ? "Buscar casta, símbolo, feromona o compatibilidad..."
                        : active === "fichas"
                          ? "Buscar personaje, familia, reino o casta..."
                          : "Buscar en este nivel..."
                    } />
                </div>
                {(active === "castas" || active === "fichas") && categoryFilters.length > 1 && (
                  <div className="branch-filters" role="group" aria-label={active === "castas" ? "Filtrar por rama evolutiva" : "Filtrar por reino"}>
                    {categoryFilters.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        className={`branch-chip ${branchFilter === cat ? "active" : ""}`}
                        onClick={() => setBranchFilter(cat)}
                      >
                        {formatFilterLabel(cat)}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {!(isAccordionModule && !parentId) && (
              <div className="breadcrumbs">
                <button onClick={() => setParentId(null)}>{currentModule?.label}</button>
                {ancestors.map((ancestor) => <span key={ancestor.id}><ChevronRight size={14} />
                  <button onClick={() => setParentId(ancestor.id)}>{ancestor.title}</button></span>)}
              </div>
              )}

              {loading ? <div className="empty-state">Cargando contenido...</div> :
                isAccordionModule && !parentId ? (
                  query.trim() ? (
                    filteredFlatEntries.length === 0 ? (
                      <div className="empty-state">
                        <FolderOpen size={30} /><h3>No hay coincidencias</h3>
                        <p>No encontramos apartados que coincidan con tu búsqueda o filtro.</p>
                      </div>
                    ) : (
                      <div className="accordion-list">
                        {filteredFlatEntries.map((entry) => renderAccordionNode(entry, filteredFlatEntries, 0, new Set()))}
                      </div>
                    )
                  ) : currentEntries.length === 0 ? (
                    <div className="empty-state">
                      <FolderOpen size={30} /><h3>No hay apartados todavía</h3>
                      <p>Todavía no se agregó contenido aquí.</p>
                      {canEdit && <button className="primary-button" onClick={() => openNew()}>
                        <Plus size={17} /> Crear primer apartado
                      </button>}
                    </div>
                  ) : (
                    <div className="accordion-list">
                      {currentEntries.map((entry) => renderAccordionNode(entry, currentEntries, 0, new Set()))}
                    </div>
                  )
                ) : currentEntries.length === 0 ? <div className="empty-state">
                  <FolderOpen size={30} /><h3>No hay apartados en este nivel</h3>
                  <p>{query || branchFilter !== "TODAS" ? "No encontramos coincidencias para tu búsqueda o filtro." : "Todavía no se agregó contenido aquí."}</p>
                  {canEdit && !query && branchFilter === "TODAS" && <button className="primary-button" onClick={() => openNew()}>
                    <Plus size={17} /> Crear primer apartado
                  </button>}
                </div> :
                active === "inicio" && !parentId ? (
                <div className="inline-blocks-list">
                  {currentEntries.map((entry) => {
                    const childCount = entries.filter((item) => item.parent_id === entry.id).length;
                    const siblingIndex = currentEntries.findIndex((item) => item.id === entry.id);
                    return (
                      <article className="inline-block-card" key={entry.id}>
                        <div className="inline-block-head">
                          <div>
                            {entry.category && <p className="eyebrow">{entry.category}</p>}
                            <h2>{entry.title}</h2>
                          </div>
                          {(canEdit || childCount > 0) && (
                            <div className="entry-actions">
                              {childCount > 0 && (
                                <button onClick={() => setParentId(entry.id)}><FolderOpen size={15} /> Abrir apartados ({childCount})</button>
                              )}
                              {canEdit && <>
                                <button onClick={() => openEdit(entry)}><Pencil size={15} /> Editar</button>
                                <button onClick={() => moveEntry(entry, -1)} disabled={siblingIndex === 0} aria-label="Mover hacia arriba"><ArrowUp size={15} /></button>
                                <button onClick={() => moveEntry(entry, 1)} disabled={siblingIndex === currentEntries.length - 1} aria-label="Mover hacia abajo"><ArrowDown size={15} /></button>
                              </>}
                              {isAdmin && <button className="danger-action" onClick={() => deleteEntry(entry)}><Trash2 size={15} /> Eliminar</button>}
                            </div>
                          )}
                        </div>
                        {entry.body ? (
                          <div className="article-reader inline-block-body" dangerouslySetInnerHTML={{ __html: entry.body }} />
                        ) : entry.summary ? (
                          <p className="inline-block-summary">{entry.summary}</p>
                        ) : null}
                      </article>
                    );
                  })}
                </div>
                ) : (
                <div className="entry-list">
                  {currentEntries.map((entry) => {
                    const childCount = entries.filter((item) => item.parent_id === entry.id).length;
                    const hasArticle = Boolean(entry.body?.trim() || entry.content_json);
                    const siblingIndex = currentEntries.findIndex((item) => item.id === entry.id);
                    return <article className="entry-card" key={entry.id}>
                      {active === "fichas" && entry.cover_image ?
                        <div className="entry-cover"><img src={entry.cover_image} alt={entry.cover_alt || entry.title} /></div> :
                        <div className="entry-icon">{childCount > 0 ? <FolderOpen size={23} /> : <FileText size={23} />}</div>}
                      <div className="entry-content">
                        <div className="entry-meta">
                          {entry.category && <span>{entry.category}</span>}
                          {childCount > 0 && <span>{childCount} {childCount === 1 ? "subapartado" : "subapartados"}</span>}
                        </div>
                        <h3>{entry.title}</h3>
                        {entry.summary && <p>{entry.summary}</p>}
                        <div className="entry-actions">
                          {childCount > 0 && (
                            <button onClick={() => setParentId(entry.id)}><FolderOpen size={15} /> Abrir apartados</button>
                          )}
                          {hasArticle && <button onClick={() => setViewingEntry(entry)}><Eye size={15} /> Leer artículo</button>}
                          {canEdit && <>
                            <button onClick={() => openNew(entry.id)}><FolderPlus size={15} /> Añadir subapartado</button>
                            <button onClick={() => openEdit(entry)}><Pencil size={15} /> Editar</button>
                            <button onClick={() => moveEntry(entry, -1)} disabled={siblingIndex === 0} aria-label="Mover hacia arriba"><ArrowUp size={15} /></button>
                            <button onClick={() => moveEntry(entry, 1)} disabled={siblingIndex === currentEntries.length - 1} aria-label="Mover hacia abajo"><ArrowDown size={15} /></button>
                          </>}
                          {isAdmin && <button className="danger-action" onClick={() => deleteEntry(entry)}><Trash2 size={15} /> Eliminar</button>}
                        </div>
                      </div>
                    </article>;
                  })}
                </div>
                )
              }
            </>
          )}
        </main>
      </div>

      {showEditor && <div className="modal-backdrop" onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeEditor();
      }}>
        <section className="editor-modal">
          <div className="section-head">
            <div><p className="eyebrow">{editing ? "Modificar contenido" : "Nuevo contenido"}</p>
              <h2>{editing ? "Editar apartado" : "Crear apartado"}</h2></div>
            <button className="icon-button" onClick={closeEditor} aria-label="Cerrar"><X /></button>
          </div>

          <form onSubmit={saveEntry}>
            <label htmlFor="entry-title">Título</label>
            <input id="entry-title" value={title} onChange={(event) => { setTitle(event.target.value); setDirty(true); }} placeholder="Nombre del apartado" required />

            <label htmlFor="entry-category">Categoría</label>
            <input id="entry-category" value={category} onChange={(event) => { setCategory(event.target.value); setDirty(true); }} placeholder="Categoría (opcional)" />

            <label htmlFor="entry-summary">Descripción breve</label>
            <textarea id="entry-summary" value={summary} onChange={(event) => { setSummary(event.target.value); setDirty(true); }} placeholder="Una breve introducción..." rows={2} />

            <div className="cover-upload-section">
              <label>Imagen de portada</label>
              {coverImage && <div className="cover-preview">
                <img src={coverImage} alt="Vista previa de portada" />
                <button type="button" className="secondary-button" onClick={() => { setCoverImage(""); setDirty(true); }}>Quitar portada</button>
              </div>}
              <label className="upload-button"><ImagePlus size={17} />
                {uploadingCover ? "Subiendo imagen..." : coverImage ? "Cambiar portada" : "Seleccionar imagen"}
                <input type="file" accept="image/*" onChange={handleCoverUpload} disabled={uploadingCover} hidden />
              </label>
              <label htmlFor="cover-alt">Descripción de la imagen</label>
              <input id="cover-alt" value={coverAlt} onChange={(event) => { setCoverAlt(event.target.value); setDirty(true); }} placeholder="Texto alternativo (opcional)" />
            </div>

            <label>Contenido del artículo</label>
            <RichEditor
              key={editing?.id ?? "new-entry"}
              initialContent={editing?.content_json ?? null}
              initialText={editing?.body ?? ""}
              onChange={(json, html) => { setContentJson(json); setBody(html); setDirty(true); }}
              onUploadImage={uploadImage}
            />

            <label htmlFor="entry-parent">Ubicación dentro del archivo</label>
            <select id="entry-parent" value={editorParent} onChange={(event) => { setEditorParent(event.target.value); setDirty(true); }}>
              <option value="">Nivel principal</option>
              {entries.filter((entry) => {
                if (entry.id === editing?.id) return false;
                if (editing && getDescendantIds(editing.id).includes(entry.id)) return false;
                return true;
              }).sort((a, b) => a.title.localeCompare(b.title))
                .map((entry) => <option key={entry.id} value={entry.id}>{entry.title}</option>)}
            </select>

            <p className="form-hint">Podés ubicar este contenido en el nivel principal o dentro de otro apartado. Los apartados pueden contener otros apartados sin un límite fijo de profundidad.</p>

            {dirty && <p className="save-status pending">Tenés cambios sin guardar.</p>}
            <div className="modal-actions">
              <button type="button" className="secondary-button" onClick={closeEditor} disabled={saving}>Cancelar</button>
              <button className="primary-button" type="submit" disabled={uploadingCover || saving}>
                <Save size={17} /> {saving ? "Guardando..." : editing ? "Guardar cambios" : "Crear apartado"}
              </button>
            </div>
          </form>
        </section>
      </div>}
    </div>
  );
}
