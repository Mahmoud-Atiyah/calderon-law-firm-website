/**
 * Small runtime patch to strip non-serialisable values (functions) from the
 * payloads Next.js sends to worker threads during static export. In this
 * sandboxed environment, attempting to clone functions causes the export
 * worker to throw a DataCloneError. By removing function values up front we
 * keep the worker messages serialisable without changing application code.
 */

/* eslint-disable no-undef */
const { MessagePort, Worker } = require("worker_threads");

const stripFunctions = (value) => {
  if (!value || typeof value !== "object") {
    return typeof value === "function" ? undefined : value;
  }

  if (Array.isArray(value)) {
    return value.map(stripFunctions);
  }

  const clone = {};
  for (const [key, val] of Object.entries(value)) {
    if (typeof val === "function") continue;
    clone[key] = stripFunctions(val);
  }
  return clone;
};

const patchPostMessage = (proto) => {
  if (!proto?.postMessage) return;

  const original = proto.postMessage;
  proto.postMessage = function patchedPostMessage(value, ...rest) {
    const safeValue = stripFunctions(value);
    return original.call(this, safeValue, ...rest);
  };
};

patchPostMessage(MessagePort?.prototype);
patchPostMessage(Worker?.prototype);
