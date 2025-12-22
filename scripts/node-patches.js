/**
 * Small runtime patch to strip non-serialisable values (functions) from the
 * payloads Next.js sends to worker threads during static export. In this
 * sandboxed environment, attempting to clone functions causes the export
 * worker to throw a DataCloneError. By removing function values up front we
 * keep the worker messages serialisable without changing application code.
 */

const sanitizeNodeOptions = () => {
  const options = process.env.NODE_OPTIONS;
  if (!options) return;

  const filtered = options
    .split(/\s+/)
    .filter((opt) => opt && !opt.startsWith("--r=") && opt !== "--r");

  if (filtered.length === 0) {
    delete process.env.NODE_OPTIONS;
    return;
  }

  process.env.NODE_OPTIONS = filtered.join(" ");
};

sanitizeNodeOptions();

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { MessagePort, Worker } = require("worker_threads");

const SKIP = Symbol("skip-function");

const stripFunctions = (value, seen = new WeakMap()) => {
  if (typeof value === "function") return SKIP;
  if (!value || typeof value !== "object") return value;

  if (seen.has(value)) return seen.get(value);

  if (Array.isArray(value)) {
    const clone = [];
    seen.set(value, clone);
    for (const item of value) {
      const cleaned = stripFunctions(item, seen);
      clone.push(cleaned === SKIP ? undefined : cleaned);
    }
    return clone;
  }

  const proto = Object.getPrototypeOf(value);
  if (proto !== Object.prototype && proto !== null) {
    return value;
  }

  const clone = {};
  seen.set(value, clone);
  for (const [key, val] of Object.entries(value)) {
    const cleaned = stripFunctions(val, seen);
    if (cleaned === SKIP) continue;
    clone[key] = cleaned;
  }
  return clone;
};

const patchPostMessage = (proto) => {
  if (!proto?.postMessage) return;

  const original = proto.postMessage;
  proto.postMessage = function patchedPostMessage(value, ...rest) {
    const safeValue = stripFunctions(value);
    return original.call(this, safeValue === SKIP ? undefined : safeValue, ...rest);
  };
};

patchPostMessage(MessagePort?.prototype);
patchPostMessage(Worker?.prototype);
