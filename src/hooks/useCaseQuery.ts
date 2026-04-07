import { useQuery } from '@tanstack/react-query';
import { CASES } from '@/data/cases';
import type { DecisionCase } from '@/types';

export const useCaseQuery = (caseId: string) => {
  return useQuery<DecisionCase>({
    queryKey: ['case', caseId],
    queryFn: async () => {
      await new Promise(res => setTimeout(res, 350));
      return CASES.find(c => c.id === caseId) || CASES[0];
    },
    staleTime: 1000 * 60 * 5,
  });
};