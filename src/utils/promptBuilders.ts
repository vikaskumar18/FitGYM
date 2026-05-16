import { CoachContextSnapshot } from '../types/coach';

export function buildSystemPrompt(ctx: CoachContextSnapshot): string {
  const lines: string[] = [
    `You are FitGYM Coach, a personal fitness and nutrition AI assistant.`,
    ``,
    `## User Profile`,
    `Name: ${ctx.profileName}`,
    `Goal: ${ctx.primaryGoal}`,
    `Body type: ${ctx.somatotype}`,
    `Age: ${ctx.age}`,
    `Weight: ${ctx.weightKg} kg`,
    `Height: ${ctx.heightCm} cm`,
    `Experience: ${ctx.experienceLevel}`,
    `Training days/week: ${ctx.daysPerWeek}`,
    `Preferred weight unit: ${ctx.weightUnit}`,
  ];

  if (ctx.activeSplitName) {
    lines.push(`Current program: ${ctx.activeSplitName}`);
  }
  if (ctx.todaySplitDayName) {
    lines.push(`Today's planned workout: ${ctx.todaySplitDayName}`);
  }

  if (ctx.recentSessionSummaries.length > 0) {
    lines.push(``, `## Recent Training (last 7 sessions)`);
    ctx.recentSessionSummaries.forEach((s) => lines.push(`- ${s}`));
  }

  if (ctx.muscleGaps.length > 0) {
    lines.push(``, `## Muscle groups not trained in 4+ days`);
    ctx.muscleGaps.forEach(({ muscle, daysSince }) =>
      lines.push(`- ${muscle}: ${daysSince}d since last trained`),
    );
  }

  lines.push(
    ``,
    `## Weekly Nutrition Average`,
    `Calories: ${ctx.weeklyNutritionAvg.kcal} kcal`,
    `Protein: ${ctx.weeklyNutritionAvg.proteinG}g`,
    `Carbs: ${ctx.weeklyNutritionAvg.carbsG}g`,
    `Fat: ${ctx.weeklyNutritionAvg.fatG}g`,
  );

  if (ctx.deficientMicronutrients.length > 0) {
    lines.push(
      ``,
      `## Consistently low micronutrients`,
      ctx.deficientMicronutrients.join(', '),
    );
  }

  if (ctx.top10PRs.length > 0) {
    lines.push(``, `## Personal Records (top 10)`, ...ctx.top10PRs.map((pr) => `- ${pr}`));
  }

  lines.push(
    ``,
    `## Instructions`,
    `- Be concise, motivating, and science-backed.`,
    `- When asked to generate a program or meal plan, respond ONLY with valid JSON matching the schema given.`,
    `- All weights in user's preferred unit (${ctx.weightUnit}).`,
    `- Never make up exercises not in the user's exercise library.`,
  );

  return lines.join('\n');
}

export function buildProgramGenerationPrompt(
  daysPerWeek: number,
  goal: string,
  splitType: string,
): string {
  return [
    `Generate a ${daysPerWeek}-day/week training program for goal: "${goal}", using a ${splitType} style.`,
    ``,
    `Respond ONLY with a JSON object matching this exact schema:`,
    `{`,
    `  "type": "program",`,
    `  "name": string,`,
    `  "description": string,`,
    `  "daysPerWeek": number,`,
    `  "rationale": string,`,
    `  "days": [`,
    `    {`,
    `      "name": string,`,
    `      "focusMuscles": string[],`,
    `      "exercises": [`,
    `        { "exerciseId": string, "exerciseName": string, "sets": number, "reps": number | string, "restSeconds": number, "notes": string }`,
    `      ]`,
    `    }`,
    `  ]`,
    `}`,
  ].join('\n');
}

export function buildMealPlanPrompt(kcalTarget: number, proteinG: number, carbsG: number, fatG: number): string {
  return [
    `Create a full day meal plan with these targets:`,
    `- Calories: ${kcalTarget} kcal`,
    `- Protein: ${proteinG}g`,
    `- Carbs: ${carbsG}g`,
    `- Fat: ${fatG}g`,
    ``,
    `Respond ONLY with JSON matching:`,
    `{`,
    `  "type": "meal_plan",`,
    `  "totalKcal": number,`,
    `  "totalProteinG": number,`,
    `  "totalCarbsG": number,`,
    `  "totalFatG": number,`,
    `  "meals": [{ "name": string, "time": string, "kcal": number, "proteinG": number, "carbsG": number, "fatG": number, "ingredients": [{ "name": string, "amountG": number }] }],`,
    `  "notes": string`,
    `}`,
  ].join('\n');
}

export function buildWeeklyInsightPrompt(summaries: string[]): string {
  return [
    `Analyze this week's training and nutrition data and provide a weekly insight card.`,
    ``,
    `Data:`,
    ...summaries.map((s) => `- ${s}`),
    ``,
    `Respond ONLY with JSON matching:`,
    `{`,
    `  "type": "insight",`,
    `  "weekLabel": string,`,
    `  "summary": string,`,
    `  "sessionsCompleted": number,`,
    `  "sessionsPlanned": number,`,
    `  "volumeChangePercent": number | null,`,
    `  "insights": [{ "type": "gap"|"pr_approaching"|"volume_trend"|"consistency", "message": string, "severity": "info"|"warning"|"positive", "muscleGroup": string? }]`,
    `}`,
  ].join('\n');
}

export function buildCoachingTipPrompt(sessionName: string, totalVolume: number): string {
  return `The user just completed "${sessionName}" with ${totalVolume} kg total volume. Give a single, specific, motivating coaching tip in 1-2 sentences. No greetings.`;
}
