import { useRef, useCallback } from 'react';
import BottomSheet from '@gorhom/bottom-sheet';

export function useBottomSheet() {
  const ref = useRef<BottomSheet>(null);

  const open = useCallback(() => ref.current?.expand(), []);
  const close = useCallback(() => ref.current?.close(), []);
  const snapTo = useCallback((index: number) => ref.current?.snapToIndex(index), []);

  return { ref, open, close, snapTo };
}
