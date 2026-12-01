import type {
  IIncidentCreateInput,
  IIncidentUpdateInput,
  IncidentPriority
} from '../interfaces/incident.interface';

export interface IValidationResult<T> {
  valid: boolean;
  error?: string;
  value?: T;
}

function isValidPriority(value: unknown): value is IncidentPriority {
  return value === 'low' || value === 'high';
}

export function validateIncidentId(rawId: string | undefined): IValidationResult<number> {
  if (!rawId) {
    return { valid: false, error: 'Incident ID parameter is required.' };
  }

  const parsedId = Number(rawId);
  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    return { valid: false, error: 'Incident ID must be a positive integer.' };
  }

  return { valid: true, value: parsedId };
}

export function validateCreateIncident(body: unknown): IValidationResult<IIncidentCreateInput> {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { valid: false, error: 'Request body must be a JSON object.' };
  }

  const record = body as Record<string, unknown>;

  if (typeof record.title !== 'string' || record.title.trim().length === 0) {
    return { valid: false, error: 'Field "title" is required and must be a non-empty string.' };
  }

  if (!isValidPriority(record.priority)) {
    return { valid: false, error: 'Field "priority" must be either "low" or "high".' };
  }

  if (typeof record.resolved !== 'boolean') {
    return { valid: false, error: 'Field "resolved" is required and must be a boolean (true or false).' };
  }

  return {
    valid: true,
    value: {
      title: record.title.trim(),
      priority: record.priority,
      resolved: record.resolved
    }
  };
}

export function validateUpdateIncident(body: unknown): IValidationResult<IIncidentUpdateInput> {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { valid: false, error: 'Request body must be a JSON object.' };
  }

  const record = body as Record<string, unknown>;
  const cleaned: IIncidentUpdateInput = {};
  let hasAtLeastOneField = false;

  if (record.title !== undefined) {
    if (typeof record.title !== 'string' || record.title.trim().length === 0) {
      return { valid: false, error: 'Field "title" must be a non-empty string.' };
    }
    cleaned.title = record.title.trim();
    hasAtLeastOneField = true;
  }

  if (record.priority !== undefined) {
    if (!isValidPriority(record.priority)) {
      return { valid: false, error: 'Field "priority" must be either "low" or "high".' };
    }
    cleaned.priority = record.priority;
    hasAtLeastOneField = true;
  }

  if (record.resolved !== undefined) {
    if (typeof record.resolved !== 'boolean') {
      return { valid: false, error: 'Field "resolved" must be a boolean (true or false).' };
    }
    cleaned.resolved = record.resolved;
    hasAtLeastOneField = true;
  }

  if (!hasAtLeastOneField) {
    return {
      valid: false,
      error: 'Provide at least one field to update: "title", "priority", or "resolved".'
    };
  }

  return { valid: true, value: cleaned };
}
