/* SKYWARD hangar compatibility guard.
 * The current static build renders its fleet through HZ() in
 * assets/index-BtKCJCSw.js. Do not import private scene functions here:
 * the flight bundle does not export a hangar renderer.
 * This module is intentionally inert until a verified shared renderer exists.
 */
(function () {
  "use strict";
  const validIds = new Set(["scout", "racer", "cine", "cargo", "long"]);
  window.skywardHangar = Object.freeze({
    validIds: Object.freeze(Array.from(validIds)),
    normalizeDroneId(value) {
      return typeof value === "string" && validIds.has(value) ? value : "scout";
    }
  });
})();
