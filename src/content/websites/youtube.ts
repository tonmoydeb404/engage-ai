import { createButton, injectCSS, waitForElement } from "../utils/dom";

function injectButton(commentBox: Element) {
  const footer = commentBox.querySelector("#footer");
  const input = commentBox.querySelector("#contenteditable-root");

  console.log({ footer, input });

  if (!footer || !input) return;
  if (footer.querySelector(".engage-ai_btn")) return;

  const btn = createButton(() => {
    input.innerHTML = "hello world";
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
