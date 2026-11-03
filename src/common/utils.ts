export function normalizeString(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function generateId(): string {
  const randomString = Math.random().toString(36).substring(2, 8);
  const timestamp = Date.now().toString(36);
  return `${randomString}${timestamp}`;
}
