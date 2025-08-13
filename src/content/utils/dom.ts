const KEY = `engage-ai`;

export function injectCSS(css: string | undefined = undefined) {
  if (document.getElementById(KEY + "-styles")) return;

  const style = document.createElement("style");
  style.id = KEY + "-styles";
  style.textContent =
    css ??
    `
    .${KEY}_btn {
      cursor: pointer;
      background: transparent;
      border: none;
      width: 40px;
      height: 40px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s ease, opacity 0.2s ease;
      border-radius: 50%;
      position: relative;
    }
    .${KEY}_btn:hover,
    .${KEY}_btn:active {
      background: oklch(1 0 0 / 0.09);
    }
    .icon-idle,
    .icon-loading {
      display: none;
      pointer-events: none;
    }
    .${KEY}_btn[data-state="idle"] .icon-idle {
      display: inline-block;
    }
    .${KEY}_btn[data-state="loading"] {
      cursor: wait;
      opacity: 0.6;
      pointer-events: none;
    }
    .${KEY}_btn[data-state="loading"] .icon-loading {
      display: inline-block;
      animation: ${KEY}_spin 1s linear infinite;
    }
    @keyframes ${KEY}_spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);
}

export function waitForElement(
  selector: string,
  callback: (el: Element) => void
) {
  const observer = new MutationObserver(() => {
    const elements = document.querySelectorAll(selector);
    elements.forEach((element) => {
      if (element && !(element as any)._hasButtonListener) {
        callback(element);
        (element as any)._hasButtonListener = true;
      }
    });
  });

  observer.observe(document.body, { childList: true, subtree: true });
}

export function createButton(
  callback: (this: HTMLButtonElement, ev: PointerEvent) => any
) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = KEY + "_btn";
  btn.dataset.state = "idle";
  btn.innerHTML = `
<svg class="icon-idle" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="-33 0 255 255" preserveAspectRatio="xMidYMid"><defs><linearGradient id="a" gradientUnits="userSpaceOnUse" x1="94.141" y1="255" x2="94.141" y2=".188"><stop offset="0" stop-color="#ff4c0d"/><stop offset="1" stop-color="#fc9502"/></linearGradient></defs><g fill-rule="evenodd"><path d="M187.899 164.809c-2.096 50.059-43.325 90.003-93.899 90.003-51.915 0-94-43.5-94-94 0-6.75-.121-20.24 10-43 6.057-13.621 9.856-22.178 12-30 1.178-4.299 3.469-11.129 10 0 3.851 6.562 4 16 4 16s14.328-10.995 24-32c14.179-30.793 2.866-49.2-1-62-1.338-4.428-2.178-12.386 7-9 9.352 3.451 34.076 20.758 47 39 18.445 26.035 25 51 25 51s5.906-7.33 8-15c2.365-8.661 2.4-17.239 9.999-7.999 7.227 8.787 17.96 25.3 24.001 40.999 10.969 28.509 7.899 55.997 7.899 55.997Z" fill="url(#a)"/><path d="M94 254.812c-35.899 0-65-29.101-65-65 0-21.661 8.729-34.812 26.896-52.646 11.632-11.419 22.519-25.444 27.146-34.994.911-1.88 2.984-11.677 10.977-.206 4.193 6.016 10.766 16.715 14.981 25.846 7.266 15.743 9 31 9 31s7.121-4.196 12-15c1.573-3.482 4.753-16.664 13.643-3.484C150.166 150 159.127 167.39 159 189.812c0 35.899-29.102 65-65 65Z" fill="#fc9502"/><path d="M95 183.812c9.25 0 9.25 17.129 21 40 7.824 15.229-3.879 31-21 31s-26-13.879-26-31c0-17.12 16.75-40 26-40Z" fill="#fce202"/></g></svg>

<svg class="icon-loading" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17.657 12H21M3 12h3.343M12 6.343V3m0 18v-3.343" stroke="#fc9502"/><path d="m16 8 2.364-2.364M5.636 18.364 8 16m0-8L5.636 5.636m12.728 12.728L16 16" stroke="#ff4c0d"/></g></svg>

`;

  btn.addEventListener("click", callback);

  return btn;
}
