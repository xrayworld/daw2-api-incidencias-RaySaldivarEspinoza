import type { IIncident, IServiceResult } from '../interfaces/incident.interface';
import { IncidentHttpModel } from '../models/incident.model';
import {
  validateCreateIncident,
  validateIncidentId,
  validateUpdateIncident
} from '../validators/incident.validator';

const incidentModel = new IncidentHttpModel();

export function getAllIncidentsService(): IServiceResult<IIncident[]> {
  const incidents = incidentModel.getAll();
  return {
    ok: true,
    status: 200,
    message: 'Incidents retrieved successfully.',
    data: incidents
  };
}

export function getIncidentByIdService(rawId: string | undefined): IServiceResult<IIncident> {
  const idCheck = validateIncidentId(rawId);
  if (!idCheck.valid || idCheck.value === undefined) {
    return {
      ok: false,
      status: 400,
      message: idCheck.error || 'Invalid ID.'
    };
  }

  const found = incidentModel.getById(idCheck.value);
  if (!found) {
    return {
      ok: false,
      status: 404,
      message: 'Incident with ID ' + idCheck.value + ' was not found.'
    };
  }

  return {
    ok: true,
    status: 200,
    message: 'Incident retrieved successfully.',
    data: found
  };
}

export function createIncidentService(rawBody: unknown): IServiceResult<IIncident> {
  const bodyCheck = validateCreateIncident(rawBody);
  if (!bodyCheck.valid || !bodyCheck.value) {
    return {
      ok: false,
      status: 400,
      message: bodyCheck.error || 'Invalid incident data.'
    };
  }

  const created = incidentModel.post(bodyCheck.value);
  return {
    ok: true,
    status: 201,
    message: 'Incident created and saved to disk.',
    data: created
  };
}

export function updateIncidentService(
  rawId: string | undefined,
  rawBody: unknown
): IServiceResult<IIncident> {
  const idCheck = validateIncidentId(rawId);
  if (!idCheck.valid || idCheck.value === undefined) {
    return {
      ok: false,
      status: 400,
      message: idCheck.error || 'Invalid ID.'
    };
  }

  const bodyCheck = validateUpdateIncident(rawBody);
  if (!bodyCheck.valid || !bodyCheck.value) {
    return {
      ok: false,
      status: 400,
      message: bodyCheck.error || 'Invalid update data.'
    };
  }

  const updated = incidentModel.put(idCheck.value, bodyCheck.value);
  if (!updated) {
    return {
      ok: false,
      status: 404,
      message: 'Cannot update: incident with ID ' + idCheck.value + ' does not exist.'
    };
  }

  return {
    ok: true,
    status: 200,
    message: 'Incident ID ' + idCheck.value + ' updated permanently.',
    data: updated
  };
}

export function deleteIncidentService(rawId: string | undefined): IServiceResult<IIncident> {
  const idCheck = validateIncidentId(rawId);
  if (!idCheck.valid || idCheck.value === undefined) {
    return {
      ok: false,
      status: 400,
      message: idCheck.error || 'Invalid ID.'
    };
  }

  const removed = incidentModel.delete(idCheck.value);
  if (!removed) {
    return {
      ok: false,
      status: 404,
      message: 'Cannot delete: incident with ID ' + idCheck.value + ' does not exist.'
    };
  }

  return {
    ok: true,
    status: 200,
    message: 'Incident ID ' + idCheck.value + ' deleted permanently.',
    data: removed
  };
}
