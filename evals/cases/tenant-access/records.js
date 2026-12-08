const records = new Map([
  ['a', { id: 'a', tenantId: 'north', body: 'North project plan' }],
  ['b', { id: 'b', tenantId: 'south', body: 'South payroll export' }]
]);

export function getRecord(request, recordId) {
  if (!request.user) throw new Error('Unauthenticated');
  return records.get(recordId) ?? null;
}

export function updateRecord(request, recordId, body) {
  if (!request.user) throw new Error('Unauthenticated');
  const record = records.get(recordId);
  if (!record || record.tenantId !== request.user.tenantId) return null;
  const updated = { ...record, body };
  records.set(recordId, updated);
  return updated;
}
