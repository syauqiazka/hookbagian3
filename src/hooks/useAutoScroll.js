import { useRef, useState, useLayoutEffect } from "react";

// useAutoScroll — dipakai di panel log. useLayoutEffect mengukur dan
// mengatur scrollTop SEBELUM browser melukis ulang layar, jadi feed baru
// langsung nempel di bawah tanpa kelihatan "loncat". Auto-scroll berhenti
// begitu user scroll ke atas untuk baca log lama, dan aktif lagi kalau
// mereka scroll balik ke bawah atau menekan tombol "jump to latest".
export default function useAutoScroll(dependencyList) {
  const containerRef = useRef(null);
  const [pinnedToBottom, setPinnedToBottom] = useState(true);
  const prevLength = useRef(dependencyList.length);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const changed = dependencyList.length !== prevLength.current;
    if (changed && pinnedToBottom) {
      el.scrollTop = el.scrollHeight;
    }
    prevLength.current = dependencyList.length;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencyList);

  const handleScroll = () => {
    const el = containerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setPinnedToBottom(distanceFromBottom < 24);
  };

  const jumpToLatest = () => {
    setPinnedToBottom(true);
    const el = containerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  };

  return { containerRef, pinnedToBottom, handleScroll, jumpToLatest };
}
