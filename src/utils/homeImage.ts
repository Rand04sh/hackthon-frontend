const files = import.meta.glob('../assets/home/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

/** homeImage('hero-window') -> URL of src/assets/home/hero-window.(jpg|png|webp) */
export function homeImage(name: string): string | undefined {
  const hit = Object.keys(files).find((p) => p.split('/').pop()!.replace(/\.\w+$/, '') === name);
  return hit ? files[hit] : undefined;
}
