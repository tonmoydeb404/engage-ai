import { createButton, injectCSS, waitForElement } from "../utils/dom";
import { enhanceText } from "../utils/features";

function injectButton(commentBox: Element) {
  const footer = commentBox.querySelector("#footer");
  const input = commentBox.querySelector("#contenteditable-root");

  if (!footer || !input) return;
  if (footer.querySelector(".engage-ai_btn")) return;

  const btn = createButton((event) => {
    enhanceText(input, event.target as HTMLButtonElement);
  });

  footer.insertBefore(btn, footer.children[1]);
}

export function init() {
  console.log("[Extension] YouTube logic loaded");

  injectCSS();
  waitForElement("#commentbox", (box) => {
    if (!(box as any)._hasButtonListener) {
      injectButton(box);
      (box as any)._hasButtonListener = true;
    }
  });
}

init();
