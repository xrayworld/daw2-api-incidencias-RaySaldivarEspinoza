export type IncidentPriority = 'low' | 'high';

export interface IIncident {
  id: number;
  title: string;
  priority: IncidentPriority;
  resolved: boolean;
}

export interface IIncidentCreateInput {
  title: string;
  priority: IncidentPriority;
  resolved: boolean;
}

export interface IIncidentUpdateInput {
  title?: string;
  priority?: IncidentPriority;
  resolved?: boolean;
}

export interface IServiceResult<T> {
  ok: boolean;
  status: number;
  message: string;
  data?: T;
}

export interface IIncidentHttpModel {
  getAll(): IIncident[];
  getById(id: number): IIncident | null;
  post(input: IIncidentCreateInput): IIncident;
  put(id: number, input: IIncidentUpdateInput): IIncident | null;
  delete(id: number): IIncident | null;
}
