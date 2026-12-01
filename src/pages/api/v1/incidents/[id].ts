import {
  handleDeleteIncident,
  handleGetIncidentById,
  handlePutIncident
} from '../../../../routes/incident.routes';

export const GET = handleGetIncidentById;
export const PUT = handlePutIncident;
export const DELETE = handleDeleteIncident;
