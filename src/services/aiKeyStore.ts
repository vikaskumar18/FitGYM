import * as SecureStore from 'expo-secure-store';
import { AIProviderID } from '../types/aiProvider';

const KEY_PREFIX = 'fitgym_apikey_';

function storageKey(providerId: AIProviderID): string {
  return `${KEY_PREFIX}${providerId}`;
}

export async function saveAPIKey(providerId: AIProviderID, key: string): Promise<void> {
  await SecureStore.setItemAsync(storageKey(providerId), key);
}

export async function getAPIKey(providerId: AIProviderID): Promise<string | null> {
  return SecureStore.getItemAsync(storageKey(providerId));
}

export async function deleteAPIKey(providerId: AIProviderID): Promise<void> {
  await SecureStore.deleteItemAsync(storageKey(providerId));
}

export async function hasAPIKey(providerId: AIProviderID): Promise<boolean> {
  const key = await getAPIKey(providerId);
  return key !== null && key.length > 0;
}

export async function checkAllKeys(
  providerIds: AIProviderID[],
): Promise<Record<AIProviderID, boolean>> {
  const results = await Promise.all(providerIds.map((id) => hasAPIKey(id)));
  return Object.fromEntries(
    providerIds.map((id, i) => [id, results[i]]),
  ) as Record<AIProviderID, boolean>;
}
