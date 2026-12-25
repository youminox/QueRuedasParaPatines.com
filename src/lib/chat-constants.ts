export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/queruedasparapatines-chat";

export const OPEN_CHAT_EVENT = "qrpp-open-chat";
export const PREFILL_SELECTOR_EVENT = "qrpp-prefill-selector";

export function openChat(initialPrompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(OPEN_CHAT_EVENT, {
      detail: { prompt: initialPrompt || "" },
    })
  );
}

export function scrollToSelector(preset?: {
  query?: string;
  skateType?: string;
  tab?: "selector" | "comparator";
}) {
  if (typeof window === "undefined") return;
  if (preset) {
    window.dispatchEvent(new CustomEvent(PREFILL_SELECTOR_EVENT, { detail: preset }));
  }
  const el = document.getElementById("selector-ruedas");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = "/selector/";
  }
}
