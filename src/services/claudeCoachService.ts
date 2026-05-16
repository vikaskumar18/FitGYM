import { AIProviderID, AIModelTier, AIProviderSettings } from '../types/aiProvider';
import { AIFeatureTask, CoachCard, ProgramCard, MealPlanCard, InsightCard, CoachingTipCard } from '../types/coach';
import { CoachContextSnapshot } from '../types/coach';
import { StreamChunk, AIService } from './AIServiceInterface';
import { createAIService } from './aiServiceFactory';
import { getAPIKey } from './aiKeyStore';
import {
  buildSystemPrompt,
  buildProgramGenerationPrompt,
  buildMealPlanPrompt,
  buildWeeklyInsightPrompt,
  buildCoachingTipPrompt,
} from '../utils/promptBuilders';

function resolveProvider(
  task: AIFeatureTask,
  settings: AIProviderSettings,
): { providerId: AIProviderID; tier: AIModelTier } {
  const providerId = settings.providerOverrideByTask[task] ?? settings.activeProviderId;
  const tier = settings.preferredTierByTask[task] ??
    (task === 'programGeneration' || task === 'historyAnalysis' ? 'powerful' : 'fast');
  return { providerId, tier };
}

async function getService(
  task: AIFeatureTask,
  settings: AIProviderSettings,
): Promise<{ service: AIService; tier: AIModelTier }> {
  const { providerId, tier } = resolveProvider(task, settings);
  const apiKey = await getAPIKey(providerId);
  if (!apiKey) throw new Error(`NO_KEY:${providerId}`);
  return { service: createAIService(providerId, apiKey), tier };
}

export async function* streamCoachMessage(
  ctx: CoachContextSnapshot,
  messages: Array<{ role: 'user' | 'assistant'; content: string }>,
  settings: AIProviderSettings,
): AsyncGenerator<StreamChunk> {
  const { service, tier } = await getService('chat', settings);
  const systemPrompt = buildSystemPrompt(ctx);
  yield* service.streamMessage(systemPrompt, messages, tier);
}

export async function generateProgram(
  ctx: CoachContextSnapshot,
  daysPerWeek: number,
  splitType: string,
  settings: AIProviderSettings,
): Promise<ProgramCard> {
  const { service, tier } = await getService('programGeneration', settings);
  const systemPrompt = buildSystemPrompt(ctx);
  const userPrompt = buildProgramGenerationPrompt(daysPerWeek, ctx.primaryGoal, splitType);
  return service.generateStructured<ProgramCard>(systemPrompt, userPrompt, tier);
}

export async function generateMealPlan(
  ctx: CoachContextSnapshot,
  kcalTarget: number,
  proteinG: number,
  carbsG: number,
  fatG: number,
  settings: AIProviderSettings,
): Promise<MealPlanCard> {
  const { service, tier } = await getService('mealPlanning', settings);
  const systemPrompt = buildSystemPrompt(ctx);
  const userPrompt = buildMealPlanPrompt(kcalTarget, proteinG, carbsG, fatG);
  return service.generateStructured<MealPlanCard>(systemPrompt, userPrompt, tier);
}

export async function generateWeeklyInsight(
  ctx: CoachContextSnapshot,
  settings: AIProviderSettings,
): Promise<InsightCard> {
  const { service, tier } = await getService('weeklyInsight', settings);
  const systemPrompt = buildSystemPrompt(ctx);
  const userPrompt = buildWeeklyInsightPrompt(ctx.recentSessionSummaries);
  return service.generateStructured<InsightCard>(systemPrompt, userPrompt, tier);
}

export async function generateCoachingTip(
  ctx: CoachContextSnapshot,
  sessionName: string,
  totalVolume: number,
  settings: AIProviderSettings,
): Promise<CoachingTipCard> {
  const { service, tier } = await getService('coachingTip', settings);
  const systemPrompt = buildSystemPrompt(ctx);
  const userPrompt = buildCoachingTipPrompt(sessionName, totalVolume);
  const result = await service.generateStructured<{ tip: string; context: string }>(
    systemPrompt,
    userPrompt,
    tier,
  );
  return { type: 'coaching_tip', ...result };
}
