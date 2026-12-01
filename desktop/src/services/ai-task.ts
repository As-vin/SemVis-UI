export type TaskStatus = "pending" | "designing" | "completed" | "failed";

export type ExportFormat = "html" | "jsx" | "vue" | "tokens" | "css-modules";

export type GenerationMode = "complete-html" | "design-system" | "react-component" | "vue-component";

export interface TaskVersion {
  version: number;
  htmlCode: string;
  promptSnapshot: string;
  description: string;
  styleId?: string;
  paletteId?: string;
  fontId?: string;
  createdAt: number;
  feedback?: string;
  changeNote?: string;
}

export interface IterationMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

export interface DesignTask {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  styleId?: string;
  paletteId?: string;
  fontId?: string;
  configId: string;
  htmlCode: string;
  currentVersion: number;
  versions: TaskVersion[];
  iterationMessages: IterationMessage[];
  exportFormat: ExportFormat;
  generationMode: GenerationMode;
  error?: string;
  createdAt: number;
  updatedAt: number;
}

export interface TaskQueueState {
  tasks: DesignTask[];
  activeTaskId: string | null;
}

const TASKS_KEY = "semvis_ai_tasks";
const QUEUE_STATE_KEY = "semvis_ai_queue_state";

export function generateTaskId(): string {
  return `task_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
}

/** 数据迁移：补全新增字段的默认值 */
function migrateTask(task: Partial<DesignTask> & { id: string }): DesignTask {
  return {
    title: task.title ?? "",
    description: task.description ?? "",
    status: task.status ?? "pending",
    styleId: task.styleId,
    paletteId: task.paletteId,
    fontId: task.fontId,
    configId: task.configId ?? "",
    htmlCode: task.htmlCode ?? "",
    currentVersion: task.currentVersion ?? 0,
    versions: Array.isArray(task.versions) ? task.versions : [],
    iterationMessages: Array.isArray(task.iterationMessages) ? task.iterationMessages : [],
    exportFormat: (task.exportFormat as ExportFormat) ?? "html",
    generationMode: (task.generationMode as GenerationMode) ?? "complete-html",
    error: task.error,
    createdAt: task.createdAt ?? Date.now(),
    updatedAt: task.updatedAt ?? Date.now(),
    ...task,
  } as DesignTask;
}

export function loadTasks(): DesignTask[] {
  try {
    const raw = localStorage.getItem(TASKS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<DesignTask>[];
      return parsed.map((t) => migrateTask(t as Partial<DesignTask> & { id: string }));
    }
  } catch { /* ignore */ }
  return [];
}

export function saveTasks(tasks: DesignTask[]) {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

export function loadQueueState(): TaskQueueState {
  try {
    const raw = localStorage.getItem(QUEUE_STATE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return { tasks: [], activeTaskId: null };
}

export function saveQueueState(state: TaskQueueState) {
  localStorage.setItem(QUEUE_STATE_KEY, JSON.stringify(state));
}

export function createTask(
  title: string,
  description: string,
  configId: string,
  options?: { styleId?: string; paletteId?: string; fontId?: string; generationMode?: GenerationMode }
): DesignTask {
  const now = Date.now();
  const task: DesignTask = {
    id: generateTaskId(),
    title,
    description,
    status: "pending",
    configId,
    styleId: options?.styleId,
    paletteId: options?.paletteId,
    fontId: options?.fontId,
    htmlCode: "",
    currentVersion: 0,
    versions: [],
    iterationMessages: [],
    exportFormat: "html",
    generationMode: options?.generationMode ?? "complete-html",
    createdAt: now,
    updatedAt: now,
  };
  const tasks = loadTasks();
  tasks.unshift(task);
  saveTasks(tasks);
  return task;
}

export function updateTask(taskId: string, patch: Partial<DesignTask>): DesignTask | null {
  const tasks = loadTasks();
  const idx = tasks.findIndex((t) => t.id === taskId);
  if (idx === -1) return null;
  tasks[idx] = { ...tasks[idx], ...patch, updatedAt: Date.now() };
  saveTasks(tasks);
  return tasks[idx];
}

export function deleteTask(taskId: string): boolean {
  const tasks = loadTasks();
  const filtered = tasks.filter((t) => t.id !== taskId);
  if (filtered.length === tasks.length) return false;
  saveTasks(filtered);
  return true;
}

export function getTaskById(taskId: string): DesignTask | null {
  return loadTasks().find((t) => t.id === taskId) || null;
}

export function getPendingTasks(): DesignTask[] {
  return loadTasks().filter((t) => t.status === "pending");
}

export function getNextPendingTask(): DesignTask | null {
  return loadTasks().find((t) => t.status === "pending") || null;
}

export function getTaskStatusCount(): Record<TaskStatus, number> {
  const tasks = loadTasks();
  return {
    pending: tasks.filter((t) => t.status === "pending").length,
    designing: tasks.filter((t) => t.status === "designing").length,
    completed: tasks.filter((t) => t.status === "completed").length,
    failed: tasks.filter((t) => t.status === "failed").length,
  };
}

export function clearCompletedTasks(): number {
  const tasks = loadTasks();
  const remaining = tasks.filter((t) => t.status !== "completed");
  const removed = tasks.length - remaining.length;
  saveTasks(remaining);
  return removed;
}

export function clearAllTasks() {
  localStorage.removeItem(TASKS_KEY);
  localStorage.removeItem(QUEUE_STATE_KEY);
}

export function setTaskDesigning(taskId: string): DesignTask | null {
  return updateTask(taskId, { status: "designing", error: undefined });
}

export function setTaskCompleted(taskId: string, htmlCode: string, promptSnapshot?: string, changeNote?: string): DesignTask | null {
  const task = getTaskById(taskId);
  if (!task) return null;
  const nextVersion = task.currentVersion + 1;
  const version: TaskVersion = {
    version: nextVersion,
    htmlCode,
    promptSnapshot: promptSnapshot ?? "",
    description: task.description,
    styleId: task.styleId,
    paletteId: task.paletteId,
    fontId: task.fontId,
    createdAt: Date.now(),
    changeNote,
  };
  const versions = [...task.versions, version];
  return updateTask(taskId, {
    status: "completed",
    htmlCode,
    currentVersion: nextVersion,
    versions,
  });
}

export function setTaskFailed(taskId: string, error: string): DesignTask | null {
  return updateTask(taskId, { status: "failed", error });
}

export function retryTask(taskId: string): DesignTask | null {
  return updateTask(taskId, { status: "pending", error: undefined, htmlCode: "" });
}

export function addTaskVersion(
  taskId: string,
  htmlCode: string,
  promptSnapshot: string,
  changeNote?: string
): DesignTask | null {
  const task = getTaskById(taskId);
  if (!task) return null;
  const nextVersion = task.currentVersion + 1;
  const version: TaskVersion = {
    version: nextVersion,
    htmlCode,
    promptSnapshot,
    description: task.description,
    styleId: task.styleId,
    paletteId: task.paletteId,
    fontId: task.fontId,
    createdAt: Date.now(),
    changeNote,
  };
  return updateTask(taskId, {
    htmlCode,
    currentVersion: nextVersion,
    versions: [...task.versions, version],
  });
}

export function rollbackToVersion(taskId: string, versionNum: number): DesignTask | null {
  const task = getTaskById(taskId);
  if (!task) return null;
  const target = task.versions.find((v) => v.version === versionNum);
  if (!target) return null;
  return updateTask(taskId, {
    htmlCode: target.htmlCode,
    currentVersion: target.version,
    styleId: target.styleId,
    paletteId: target.paletteId,
    fontId: target.fontId,
    status: "completed",
    error: undefined,
  });
}

export function addIterationMessage(
  taskId: string,
  message: IterationMessage
): DesignTask | null {
  const task = getTaskById(taskId);
  if (!task) return null;
  return updateTask(taskId, {
    iterationMessages: [...task.iterationMessages, message],
  });
}

export function updateTaskExportFormat(taskId: string, format: ExportFormat): DesignTask | null {
  return updateTask(taskId, { exportFormat: format });
}

export function updateTaskGenerationMode(taskId: string, mode: GenerationMode): DesignTask | null {
  return updateTask(taskId, { generationMode: mode });
}
