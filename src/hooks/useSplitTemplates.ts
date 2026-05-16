import { useSplitStore } from '../store/useSplitStore';
import { SplitTemplate } from '../types/split';

export function useSplitTemplates() {
  const builtInTemplates = useSplitStore((s) => s.builtInTemplates);
  const customTemplates = useSplitStore((s) => s.customTemplates);
  const activeSplit = useSplitStore((s) => s.activeSplit);
  const activateSplit = useSplitStore((s) => s.activateSplit);
  const deactivateSplit = useSplitStore((s) => s.deactivateSplit);
  const deleteCustomTemplate = useSplitStore((s) => s.deleteCustomTemplate);
  const duplicateTemplate = useSplitStore((s) => s.duplicateTemplate);

  const allTemplates: SplitTemplate[] = [...builtInTemplates, ...customTemplates];

  function isActive(templateId: string): boolean {
    return activeSplit?.templateId === templateId;
  }

  return {
    builtInTemplates,
    customTemplates,
    allTemplates,
    activeSplit,
    activateSplit,
    deactivateSplit,
    deleteCustomTemplate,
    duplicateTemplate,
    isActive,
  };
}
