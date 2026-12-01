import type { APIContext } from 'astro';
import {
  createIncidentService,
  deleteIncidentService,
  getAllIncidentsService,
  getIncidentByIdService,
  updateIncidentService
} from '../services/incident.service';
import { buildJsonResponse } from '../utils/helpers.util';

async function parseJsonBody(request: Request): Promise<{ ok: boolean; body?: unknown }> {
  try {
    const parsed = await request.json();
    return { ok: true, body: parsed };
  } catch {
    return { ok: false };
  }
}

export async function getAllIncidentsController(context: APIContext): Promise<Response> {
  const result = getAllIncidentsService();
  return buildJsonResponse(result.status, {
    method: context.request.method,
    path: context.url.pathname,
    message: result.message,
    data: result.data
  });
}

export async function getIncidentByIdController(context: APIContext): Promise<Response> {
  const result = getIncidentByIdService(context.params.id);
  return buildJsonResponse(result.status, {
    method: context.request.method,
    path: context.url.pathname,
    message: result.message,
    data: result.data
  });
}

export async function postIncidentController(context: APIContext): Promise<Response> {
  const parsed = await parseJsonBody(context.request);
  if (!parsed.ok) {
    return buildJsonResponse(400, {
      method: context.request.method,
      path: context.url.pathname,
      message: 'Malformed JSON body.'
    });
  }

  const result = createIncidentService(parsed.body);
  return buildJsonResponse(result.status, {
    method: context.request.method,
    path: context.url.pathname,
    message: result.message,
    data: result.data
  });
}

export async function putIncidentController(context: APIContext): Promise<Response> {
  const parsed = await parseJsonBody(context.request);
  if (!parsed.ok) {
    return buildJsonResponse(400, {
      method: context.request.method,
      path: context.url.pathname,
      message: 'Malformed JSON body.'
    });
  }

  const result = updateIncidentService(context.params.id, parsed.body);
  return buildJsonResponse(result.status, {
    method: context.request.method,
    path: context.url.pathname,
    message: result.message,
    data: result.data
  });
}

export async function deleteIncidentController(context: APIContext): Promise<Response> {
  const result = deleteIncidentService(context.params.id);
  return buildJsonResponse(result.status, {
    method: context.request.method,
    path: context.url.pathname,
    message: result.message,
    data: result.data
  });
}
