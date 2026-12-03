import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";

const source = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
const script = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
}).outputText;

function mount(reducedMotion = false) {
  const states = [];
  const refs = [];
  const effects = [];
  const timers = new Map();
  const plays = [];
  const scrolls = [];
  const focus = [];
  let stateIndex, refIndex, effectIndex;
  let nextTimer = 0;
  let galleryMayPlay = false;
  const exports = {};
  const jsx = (type, props) => ({ type, props });
  const react = {
    useState(initial) {
      const i = stateIndex++;
      if (i === states.length) states.push(initial);
      return [states[i], update => { states[i] = update; }];
    },
    useRef(initial) {
      const i = refIndex++;
      return refs[i] ?? (refs[i] = { current: initial });
    },
    useEffect(callback, deps) {
      const i = effectIndex++;
      const prior = effects[i];
      if (prior?.deps.every((value, index) => Object.is(value, deps[index]))) return;
      prior?.cleanup?.();
      effects[i] = { deps, cleanup: callback() };
    },
  };
  const modules = {
    react,
    "react/jsx-runtime": { jsx, jsxs: jsx, Fragment: "fragment" },
    "framer-motion": { MotionConfig: "motion-config" },
    "@/hooks/useReducedMotionPreference": { useReducedMotionPreference: () => reducedMotion },
    "@/hooks/useBackgroundMusic": {
      useBackgroundMusic: () => ({ playMusic: volume => { plays.push(volume); return new Promise(() => {}); } }),
    },
    "@/hooks/useGalleryAnimation": {
      useGalleryAnimation: (_, ready) => { galleryMayPlay = ready; },
    },
  };
  runInNewContext(script, {
    exports,
    require: path => modules[path] ?? { default: path },
    window: { scrollTo: options => scrolls.push(options.top) },
    setTimeout: (callback, delay) => {
      const id = ++nextTimer;
      timers.set(id, { callback, delay });
      return id;
    },
    clearTimeout: id => timers.delete(id),
  });
  return {
    render: () => {
      stateIndex = refIndex = effectIndex = 0;
      const root = exports.default();
      const overlay = root.props.children.find(child => child.type === "@/components/InvitationOverlay");
      const main = root.props.children.find(child => child.type === "main");
      main.props.children.find(child => child.type === "@/components/HeroSection").props.headingRef.current ??= {
        focus: options => focus.push(options.preventScroll),
      };
      return { ...overlay.props, inert: main.props.inert, galleryMayPlay };
    },
    timers, plays, scrolls, focus,
    runTimer: () => {
      const [[id, { callback }]] = [...timers];
      timers.delete(id);
      callback();
    },
    unmount: () => effects.forEach(({ cleanup }) => cleanup?.()),
  };
}

test("a pending play promise and duplicate invitation clicks leave a single opening timer", () => {
  const home = mount();
  const { openInvitation } = home.render();
  openInvitation();
  openInvitation();
  assert.deepEqual(home.plays, [0.15]);
  assert.deepEqual([...home.timers.values()].map(timer => timer.delay), [1200]);
  assert.equal(home.render().isOpening, true);
  assert.equal(home.render().galleryMayPlay, false);
  home.runTimer();
  const revealing = home.render();
  assert.equal(revealing.isOpened, true);
  assert.equal(revealing.galleryMayPlay, false);
  assert.deepEqual(home.scrolls, [0]);
  revealing.onRevealed();
  assert.equal(home.render().galleryMayPlay, true);
  assert.equal(home.timers.size, 0);
  home.unmount();
});

test("the invitation reveal fallback and both phases clean up their timers on unmount", () => {
  const duringOpening = mount();
  duringOpening.render().openInvitation();
  duringOpening.unmount();
  assert.equal(duringOpening.timers.size, 0);
  assert.deepEqual(duringOpening.scrolls, []);

  const duringFade = mount();
  duringFade.render().openInvitation();
  duringFade.runTimer();
  assert.equal(duringFade.render().galleryMayPlay, false);
  assert.deepEqual([...duringFade.timers.values()].map(timer => timer.delay), [1100]);
  duringFade.unmount();
  assert.equal(duringFade.timers.size, 0);

  const fallback = mount();
  fallback.render().openInvitation();
  fallback.runTimer();
  fallback.render();
  fallback.runTimer();
  assert.equal(fallback.render().galleryMayPlay, true);
  assert.equal(fallback.timers.size, 0);
  fallback.unmount();
});

test("the page stays inert until reveal and focus moves to the heading without scrolling", () => {
  const home = mount();
  const invitation = home.render();
  assert.equal(invitation.inert, true);
  invitation.openInvitation();
  home.runTimer();
  const fading = home.render();
  assert.equal(fading.inert, true);
  assert.deepEqual(home.focus, []);
  fading.onRevealed();
  assert.equal(home.render().inert, false);
  assert.deepEqual(home.focus, [true]);
  assert.deepEqual(home.scrolls, [0]);
  home.unmount();
});

test("reduced motion reveals without an opacity event and still requests music once", () => {
  const home = mount(true);
  const invitation = home.render();
  invitation.openInvitation();
  invitation.openInvitation();
  assert.deepEqual(home.plays, [0.15]);
  assert.deepEqual([...home.timers.values()].map(timer => timer.delay), [0]);
  home.runTimer();
  assert.equal(home.render().inert, false);
  assert.equal(home.render().galleryMayPlay, true);
  assert.deepEqual(home.focus, [true]);
  assert.equal(home.timers.size, 0);
  home.unmount();
});

test("the invitation leaves initial focus alone and only redirects it for Tab or during the fade", () => {
  const overlaySource = readFileSync(new URL("../components/InvitationOverlay.tsx", import.meta.url), "utf8");
  const overlayScript = ts.transpileModule(overlaySource, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  const exports = {};
  const focus = [];
  const document = { activeElement: null };
  const dialog = { focus: options => focus.push(["dialog", options.preventScroll]) };
  const opener = { closest: () => null, focus: () => focus.push(["opener"]) };
  const language = { closest: () => null, focus: () => focus.push(["language"]) };
  const hiddenOption = { closest: () => ({}), focus: () => assert.fail("Hidden option received focus") };
  dialog.querySelectorAll = () => [opener, language, hiddenOption];
  const jsx = (type, props) => ({ type, props });
  let refs, effect;
  const modules = {
    react: {
      useEffect: callback => { effect = callback; },
      useRef: () => ({ current: refs.shift() }),
    },
    "react/jsx-runtime": { jsx, jsxs: jsx, Fragment: "fragment" },
    "@/data/wedding": { weddingInfo: { couple: { groom: "Groom", bride: "Bride" } } },
    "@/contexts/LanguageContext": { useLanguage: () => ({ locale: "zh-TW", dictionary: { invitation: {} } }) },
    "./LanguageSwitcher": { default: "LanguageSwitcher" },
  };
  runInNewContext(overlayScript, { exports, require: name => modules[name], document });
  const render = (isOpened, isRevealed) => {
    refs = [dialog];
    const overlay = exports.default({ isOpened, isRevealed });
    effect();
    return overlay.props;
  };

  const { onKeyDown } = render(false, false);
  assert.deepEqual(focus, []);
  let prevented = 0;
  const keydown = (key, shiftKey = false) => onKeyDown({ key, shiftKey, currentTarget: dialog, preventDefault: () => prevented++ });
  keydown("Enter");
  assert.equal(prevented, 0);
  keydown("Tab");
  assert.deepEqual(focus, [["opener"]]);
  document.activeElement = opener;
  keydown("Tab");
  assert.deepEqual(focus, [["opener"], ["language"]]);
  document.activeElement = language;
  keydown("Tab");
  document.activeElement = opener;
  keydown("Tab", true);
  assert.equal(prevented, 4);
  assert.deepEqual(focus, [["opener"], ["language"], ["opener"], ["language"]]);
  render(true, false);
  render(true, true);
  assert.deepEqual(focus, [["opener"], ["language"], ["opener"], ["language"], ["dialog", true]]);
});
