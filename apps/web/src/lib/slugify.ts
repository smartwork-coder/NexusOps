export function generateSlug(input: string, maxLength: number = 32): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/[\s_-]+/g, '-') // Replace spaces, underscores with a single hyphen
    .replace(/^-+|-+$/g, '') // Trim leading/trailing hyphens
    .slice(0, maxLength)
    .replace(/-+$/, ''); // Ensure no trailing hyphen after cut
}
