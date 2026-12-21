export interface StudioLinkParams {
  prompt?: string;
  source?: string;
  title?: string;
  tool?: string;
  lang?: string;
}

const STUDIO_BASE_URL = 'https://studio.nepalai.tech';

export function buildStudioUrl(params: StudioLinkParams = {}): string {
  const url = new URL(STUDIO_BASE_URL);

  if (params.source && params.source.trim()) {
    url.searchParams.set('source', params.source.trim().slice(0, 60));
  }
  if (params.tool && params.tool.trim()) {
    url.searchParams.set('tool', params.tool.trim().slice(0, 60));
  }
  if (params.title && params.title.trim()) {
    url.searchParams.set('title', params.title.trim().slice(0, 120));
  }
  if (params.lang === 'ne' || params.lang === 'en') {
    url.searchParams.set('lang', params.lang);
  }
  if (params.prompt && params.prompt.trim()) {
    url.searchParams.set('prompt', params.prompt.trim().slice(0, 900));
  }

  return url.toString();
}
