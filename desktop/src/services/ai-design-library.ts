export interface DesignLibraryItem {
  id: string;
  title: string;
  description: string;
  htmlCode: string;
  promptSnapshot: string;
  changeNote?: string;
  createdAt: number;
}

const LIBRARY_KEY = "semvis_ai_design_library";

export function loadDesignLibrary(): DesignLibraryItem[] {
  try {
    const raw = localStorage.getItem(LIBRARY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DesignLibraryItem[];
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch { /* ignore */ }
  return [];
}

export function saveDesignLibrary(items: DesignLibraryItem[]) {
  localStorage.setItem(LIBRARY_KEY, JSON.stringify(items));
}

export function addToDesignLibrary(
  data: Omit<DesignLibraryItem, "id" | "createdAt">
): DesignLibraryItem {
  const item: DesignLibraryItem = {
    ...data,
    id: `lib_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    createdAt: Date.now(),
  };
  const items = loadDesignLibrary();
  items.unshift(item);
  saveDesignLibrary(items);
  return item;
}

export function deleteFromDesignLibrary(id: string): boolean {
  const items = loadDesignLibrary();
  const filtered = items.filter((i) => i.id !== id);
  if (filtered.length === items.length) return false;
  saveDesignLibrary(filtered);
  return true;
}

export function clearDesignLibrary() {
  localStorage.removeItem(LIBRARY_KEY);
}

export function getDesignLibraryCount(): number {
  return loadDesignLibrary().length;
}
