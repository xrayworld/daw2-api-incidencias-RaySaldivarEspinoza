import fs from 'node:fs';
import path from 'node:path';
import type { IIncident } from '../interfaces/incident.interface';

const DATABASE_PATH = path.resolve(
  process.cwd(),
  'src',
  'repositories',
  'incidents.json'
);

export function readIncidentsFromDisk(): IIncident[] {
  const rawContent = fs.readFileSync(DATABASE_PATH, 'utf-8');
  return JSON.parse(rawContent) as IIncident[];
}

export function writeIncidentsToDisk(incidents: IIncident[]): void {
  const serialized = JSON.stringify(incidents, null, 2);
  fs.writeFileSync(DATABASE_PATH, serialized, 'utf-8');
}
