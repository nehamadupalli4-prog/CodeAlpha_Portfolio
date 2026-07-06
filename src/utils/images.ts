// Eagerly import every image dropped into these folders so that simply adding
// a file + referencing its filename in data/projects.ts or data/certifications.ts
// is enough to display it — no import statements needed per image.

const projectImages = import.meta.glob('../assets/projects/*', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const certificateImages = import.meta.glob('../assets/certificates/*', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

function buildLookup(modules: Record<string, string>) {
  const lookup: Record<string, string> = {};
  for (const path in modules) {
    const filename = path.split('/').pop();
    if (filename) lookup[filename] = modules[path];
  }
  return lookup;
}

const projectLookup = buildLookup(projectImages);
const certificateLookup = buildLookup(certificateImages);

export function resolveProjectImage(filename?: string): string | undefined {
  if (!filename) return undefined;
  return projectLookup[filename];
}

export function resolveCertificateImage(filename?: string): string | undefined {
  if (!filename) return undefined;
  return certificateLookup[filename];
}
