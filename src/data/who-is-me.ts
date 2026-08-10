import type { Profile, ProfileLink } from '../domain/types.js';

export const WHO_IS_ME_ENDPOINT = 'https://mateusdcc.vercel.app/who-is-me';
const LOCAL_PROFILE_PATH = './assets/data/who-is-me.json';

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === 'object' && value !== null;
}

function hasStrings(value: JsonRecord, fields: string[]): boolean {
  return fields.every((field) => typeof value[field] === 'string');
}

function hasContext(value: unknown): boolean {
  return isRecord(value) && hasStrings(value, ['title', 'description']);
}

function isPayload(value: unknown): value is JsonRecord {
  if (!isRecord(value)) return false;
  return typeof value.version === 'number'
    && hasStrings(value, ['schema', 'id', 'name', 'role', 'avatar', 'summary', 'bio', 'website'])
    && Array.isArray(value.links)
    && hasContext(value.context);
}

function profileLink(value: unknown): ProfileLink | null {
  if (!isRecord(value)) return null;
  if (typeof value.id !== 'string' || typeof value.label !== 'string' || typeof value.url !== 'string') return null;
  return { id: value.id, label: value.label, url: value.url };
}

function payloadContext(payload: JsonRecord): Profile['context'] {
  const context = payload.context as JsonRecord;
  return { title: context.title as string, description: context.description as string };
}

function payloadLinks(payload: JsonRecord): ProfileLink[] {
  return (payload.links as unknown[]).map(profileLink).filter((link): link is ProfileLink => Boolean(link));
}

function mergeProfile(payload: JsonRecord, fallback: Profile): Profile {
  return {
    ...fallback,
    schema: payload.schema as string, version: payload.version as number, id: payload.id as string,
    name: payload.name as string, handle: payload.id as string, role: payload.role as string,
    avatar: payload.avatar as string, summary: payload.summary as string, bio: payload.bio as string,
    website: payload.website as string, links: payloadLinks(payload), context: payloadContext(payload),
  };
}

async function requestProfile(url: string): Promise<JsonRecord | null> {
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    const value: unknown = await response.json();
    return isPayload(value) ? value : null;
  } catch {
    return null;
  }
}

export async function loadWhoIsMeProfile(fallback: Profile): Promise<Profile> {
  for (const source of [WHO_IS_ME_ENDPOINT, LOCAL_PROFILE_PATH]) {
    const payload = await requestProfile(source);
    if (payload) return mergeProfile(payload, fallback);
  }
  return fallback;
}
