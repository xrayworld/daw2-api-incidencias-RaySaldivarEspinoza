export function generateNextId(existingIds: number[]): number {
  let maxId = 0;
  for (let i = 0; i < existingIds.length; i++) {
    if (existingIds[i] > maxId) {
      maxId = existingIds[i];
    }
  }
  return maxId + 1;
}

export function formatTimestamp(): string {
  return new Date().toISOString();
}

export function buildJsonResponse(status: number, payload: unknown): Response {
  const formattedBody = JSON.stringify(payload, null, 2) + '\n';
  return new Response(formattedBody, {
    status: status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8'
    }
  });
}
