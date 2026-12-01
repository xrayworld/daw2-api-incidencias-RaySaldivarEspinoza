import type {
  IIncident,
  IIncidentCreateInput,
  IIncidentHttpModel,
  IIncidentUpdateInput,
  IncidentPriority
} from '../interfaces/incident.interface';
import {
  readIncidentsFromDisk,
  writeIncidentsToDisk
} from '../repositories/incident.repository';
import { generateNextId } from '../utils/helpers.util';

export class IncidentModel implements IIncident {
  public id: number;
  public title: string;
  public priority: IncidentPriority;
  public resolved: boolean;

  constructor(
    id: number,
    title: string,
    priority: IncidentPriority,
    resolved: boolean
  ) {
    this.id = id;
    this.title = title;
    this.priority = priority;
    this.resolved = resolved;
  }
}

export class IncidentHttpModel implements IIncidentHttpModel {
  public getAll(): IIncident[] {
    return readIncidentsFromDisk();
  }

  public getById(id: number): IIncident | null {
    const incidents = readIncidentsFromDisk();
    for (let i = 0; i < incidents.length; i++) {
      if (incidents[i].id === id) {
        return incidents[i];
      }
    }
    return null;
  }

  public post(input: IIncidentCreateInput): IIncident {
    const incidents = readIncidentsFromDisk();
    const ids: number[] = [];

    for (let i = 0; i < incidents.length; i++) {
      ids.push(incidents[i].id);
    }

    const nextId = generateNextId(ids);
    const created = new IncidentModel(
      nextId,
      input.title,
      input.priority,
      input.resolved
    );

    incidents.push(created);
    writeIncidentsToDisk(incidents);
    return created;
  }

  public put(id: number, input: IIncidentUpdateInput): IIncident | null {
    const incidents = readIncidentsFromDisk();
    let targetIndex = -1;

    for (let i = 0; i < incidents.length; i++) {
      if (incidents[i].id === id) {
        targetIndex = i;
        break;
      }
    }

    if (targetIndex === -1) {
      return null;
    }

    const existing = incidents[targetIndex];
    const updated = new IncidentModel(
      existing.id,
      input.title !== undefined ? input.title : existing.title,
      input.priority !== undefined ? input.priority : existing.priority,
      input.resolved !== undefined ? input.resolved : existing.resolved
    );

    incidents[targetIndex] = updated;
    writeIncidentsToDisk(incidents);
    return updated;
  }

  public delete(id: number): IIncident | null {
    const incidents = readIncidentsFromDisk();
    const remaining: IIncident[] = [];
    let removed: IIncident | null = null;

    for (let i = 0; i < incidents.length; i++) {
      if (incidents[i].id === id) {
        removed = incidents[i];
      } else {
        remaining.push(incidents[i]);
      }
    }

    if (!removed) {
      return null;
    }

    writeIncidentsToDisk(remaining);
    return removed;
  }
}
