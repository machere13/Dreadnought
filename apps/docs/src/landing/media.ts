const film = '/demo/select.mp4';
let filmUrl = film;
let soundtrack: Promise<Blob> | undefined;

async function download(url: string) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to preload ${url}`);
  return response.blob();
}

export function audioTrack() {
  return soundtrack ??= download('/audio/abyss-bed.mp3').catch(error => {
    soundtrack = undefined;
    throw error;
  });
}

export async function preloadFilm() {
  filmUrl = URL.createObjectURL(await download(film));
}

export function demoSource() {
  return filmUrl;
}
