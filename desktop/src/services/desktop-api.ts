import { invoke } from "@tauri-apps/api/core";

export interface Project {
  id: string;
  name: string;
  description?: string;
  category: string;
  platform: string;
  theme_id?: string;
  components_tree: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export const dbQuery = <T = any>(sql: string, params?: any[]): Promise<T[]> =>
  invoke("db_query", { sql, params });

export const dbExecute = (sql: string, params?: any[]): Promise<number> =>
  invoke("db_execute", { sql, params });

export const saveProject = (project: Partial<Project>): Promise<void> =>
  invoke("save_project", { project });

export const getProjects = (): Promise<Project[]> =>
  invoke("get_projects");
