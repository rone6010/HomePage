import '@testing-library/jest-dom';

// Node 25 起內建 localStorage（未指定檔案時為 undefined），會讓 vitest 略過 jsdom 的版本。
// 此時改用 jsdom 提供的 localStorage；CI 的 Node 22 不受影響。
if (!globalThis.localStorage) {
  const { jsdom } = globalThis as unknown as { jsdom: { window: Window } };
  Object.defineProperty(globalThis, 'localStorage', {
    value: jsdom.window.localStorage,
    configurable: true,
    writable: true,
  });
}
