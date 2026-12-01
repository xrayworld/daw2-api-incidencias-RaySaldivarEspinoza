import type { APIRoute } from 'astro';
import {
  deleteIncidentController,
  getAllIncidentsController,
  getIncidentByIdController,
  postIncidentController,
  putIncidentController
} from '../controllers/incident.controller';

export const INCIDENTS_BASE_PATH = '/api/v1/incidents';
export const INCIDENTS_ITEM_PATH = '/api/v1/incidents/:id';

export const handleGetAllIncidents: APIRoute = function(context) {
  return getAllIncidentsController(context);
};

export const handleGetIncidentById: APIRoute = function(context) {
  return getIncidentByIdController(context);
};

export const handlePostIncident: APIRoute = function(context) {
  return postIncidentController(context);
};

export const handlePutIncident: APIRoute = function(context) {
  return putIncidentController(context);
};

export const handleDeleteIncident: APIRoute = function(context) {
  return deleteIncidentController(context);
};
