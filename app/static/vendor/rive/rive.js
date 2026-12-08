(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory();
	else if(typeof define === 'function' && define.amd)
		define([], factory);
	else if(typeof exports === 'object')
		exports["rive"] = factory();
	else
		root["rive"] = factory();
})(this, () => {
return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ([
/* 0 */,
/* 1 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Animation: () => (/* reexport safe */ _Animation__WEBPACK_IMPORTED_MODULE_0__.Animation)
/* harmony export */ });
/* harmony import */ var _Animation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2);



/***/ }),
/* 2 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Animation: () => (/* binding */ Animation)
/* harmony export */ });
/**
 * Represents an animation that can be played on an Artboard.
 * Wraps animations and instances from the runtime and keeps track of playback state.
 *
 * The `Animation` class manages the state and behavior of a single animation instance,
 * including its current time, loop count, and ability to scrub to a specific time.
 *
 * The class provides methods to advance the animation, apply its interpolated keyframe
 * values to the Artboard, and clean up the underlying animation instance when the
 * animation is no longer needed.
 */
var Animation = /** @class */ (function () {
    /**
     * Constructs a new animation
     * @constructor
     * @param {any} animation: runtime animation object
     * @param {any} instance: runtime animation instance object
     */
    function Animation(animation, artboard, runtime, playing) {
        this.animation = animation;
        this.artboard = artboard;
        this.playing = playing;
        this.loopCount = 0;
        /**
         * The time to which the animation should move to on the next render.
         * If not null, the animation will scrub to this time instead of advancing by the given time.
         */
        this.scrubTo = null;
        this.instance = new runtime.LinearAnimationInstance(animation, artboard);
    }
    Object.defineProperty(Animation.prototype, "name", {
        /**
         * Returns the animation's name
         */
        get: function () {
            return this.animation.name;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Animation.prototype, "time", {
        /**
         * Returns the animation's name
         */
        get: function () {
            return this.instance.time;
        },
        /**
         * Sets the animation's current time
         */
        set: function (value) {
            this.instance.time = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Animation.prototype, "loopValue", {
        /**
         * Returns the animation's loop type
         */
        get: function () {
            return this.animation.loopValue;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Animation.prototype, "needsScrub", {
        /**
         * Indicates whether the animation needs to be scrubbed.
         * @returns `true` if the animation needs to be scrubbed, `false` otherwise.
         */
        get: function () {
            return this.scrubTo !== null;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Advances the animation by the give time. If the animation needs scrubbing,
     * time is ignored and the stored scrub value is used.
     * @param time the time to advance the animation by if no scrubbing required
     */
    Animation.prototype.advance = function (time) {
        if (this.scrubTo === null) {
            this.instance.advance(time);
        }
        else {
            this.instance.time = 0;
            this.instance.advance(this.scrubTo);
            this.scrubTo = null;
        }
    };
    /**
     * Apply interpolated keyframe values to the artboard. This should be called after calling
     * .advance() on an animation instance so that new values are applied to properties.
     *
     * Note: This does not advance the artboard, which updates all objects on the artboard
     * @param mix - Mix value for the animation from 0 to 1
     */
    Animation.prototype.apply = function (mix) {
        this.instance.apply(mix);
    };
    /**
     * Deletes the backing Wasm animation instance; once this is called, this
     * animation is no more.
     */
    Animation.prototype.cleanup = function () {
        this.instance.delete();
    };
    return Animation;
}());



/***/ }),
/* 3 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RuntimeLoader: () => (/* binding */ RuntimeLoader),
/* harmony export */   cloudOptions: () => (/* binding */ cloudOptions)
/* harmony export */ });
/* harmony import */ var _rive_advanced_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4);
/* harmony import */ var _rive_threads_mjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);
/* harmony import */ var _rive_threads_mjs__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_rive_threads_mjs__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var package_json__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(6);
var __assign = (undefined && undefined.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};



// A module with a shared memory, an atomic load and a SIMD constant.
var threadsProbe = new Uint8Array([
    0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00, 0x01, 0x09, 0x02, 0x60, 0x00,
    0x01, 0x7f, 0x60, 0x00, 0x01, 0x7b, 0x03, 0x03, 0x02, 0x00, 0x01, 0x05, 0x04,
    0x01, 0x03, 0x01, 0x01, 0x0a, 0x1f, 0x02, 0x08, 0x00, 0x41, 0x00, 0xfe, 0x10,
    0x02, 0x00, 0x0b, 0x14, 0x00, 0xfd, 0x0c, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x0b,
]);
// Words for the refusals the loader warns about when it decides; the
// package's and host's choices stay silent.
var pageRefusalWords = {
    notIsolated: "the page is not cross origin isolated",
    isolationUnsupported: "the page is not cross origin isolated",
    noSharedMemory: "the page cannot share memory with workers",
    noWasmThreads: "the browser cannot run wasm threads with SIMD",
};
// A page that is not isolated gets no shared memory, and the threaded build
// never loads.
function pageThreadsRefusal() {
    if (globalThis.crossOriginIsolated !== true) {
        return globalThis.crossOriginIsolated === undefined
            ? "isolationUnsupported"
            : "notIsolated";
    }
    try {
        new MessageChannel().port1.postMessage(new SharedArrayBuffer(1));
    }
    catch (_a) {
        return "noSharedMemory";
    }
    if (typeof WebAssembly !== "object" || !WebAssembly.validate(threadsProbe)) {
        return "noWasmThreads";
    }
    return null;
}
/**
 * @internal A copy of `options`, as plain strings, which is what the runtime
 * is given.
 */
var cloudOptions = function (options) { return (__assign({ url: String(options.url), namespace: String(options.namespace) }, (options.signInUrl ? { signInUrl: String(options.signInUrl) } : {}))); };
// Whole bytes that fit in a uint32; 0 keeps the runtime's default.
var responseBytesOption = function (value) {
    return typeof value === "number" && value > 0
        ? Math.min(Math.max(Math.floor(value), 1), 0xffffffff)
        : 0;
};
var hostPattern = /^(\*\.)?[a-z0-9-]+(\.[a-z0-9-]+)*$/;
// Warns about allowedHosts entries that never match, or match a whole
// top-level domain.
var checkAllowedHosts = function (hosts) {
    for (var _i = 0, hosts_1 = hosts; _i < hosts_1.length; _i++) {
        var entry = hosts_1[_i];
        var given = String(entry).trim().toLowerCase();
        if (given === "*") {
            continue;
        }
        // A trailing dot names the same host, but "*." is not "*".
        var host = given.replace(/\.$/, "");
        if (!hostPattern.test(host)) {
            console.warn("[Rive] allowedHosts entry \"".concat(entry, "\" never matches. Use a host name ") +
                "(\"api.example.com\"), \"*.example.com\" or \"*\".");
        }
        else if (host.startsWith("*.") && !host.includes(".", 2)) {
            console.warn("[Rive] allowedHosts entry \"".concat(entry, "\" allows every host under a ") +
                "top-level domain.");
        }
    }
};
// Warns about a proxy on this page's own origin, where the iframe's sandbox
// keeps nothing apart from the page.
var checkProxyUrl = function (proxyUrl) {
    var origin;
    try {
        origin = new URL(proxyUrl, document.baseURI).origin;
    }
    catch (_a) {
        return;
    }
    if (origin === location.origin) {
        console.warn("[Rive] proxyUrl \"".concat(proxyUrl, "\" is on this page's origin, so the proxy ") +
            "is not isolated from it. Host it on a separate domain.");
    }
};
// Runtime singleton; use getInstance to provide a callback that returns the
// Rive runtime
var RuntimeLoader = /** @class */ (function () {
    // Class is never instantiated
    function RuntimeLoader() {
    }
    // Rejects all pending awaitInstance() promises and resets loading state so
    // the next call to getInstance() / awaitInstance() can retry with a new URL.
    RuntimeLoader.notifyError = function (error) {
        var _a;
        RuntimeLoader.isLoading = false;
        // The retry decides again, so the answer follows the settings until then.
        if (!RuntimeLoader.triedThreads) {
            RuntimeLoader.threadsOutcome = undefined;
        }
        while (RuntimeLoader.errorCallbackQueue.length > 0) {
            (_a = RuntimeLoader.errorCallbackQueue.shift()) === null || _a === void 0 ? void 0 : _a(error);
        }
        RuntimeLoader.callBackQueue = [];
    };
    RuntimeLoader.setSystemLanguages = function (languages) {
        RuntimeLoader.systemLanguages = languages;
        RuntimeLoader.applySystemLanguages();
    };
    RuntimeLoader.applySystemLanguages = function () {
        var _a, _b;
        var rive = RuntimeLoader.runtime;
        if (!rive) {
            // Applied once it loads.
            return;
        }
        var languages = (_a = RuntimeLoader.systemLanguages) !== null && _a !== void 0 ? _a : (typeof navigator !== "undefined" && navigator.languages
            ? navigator.languages
            : []);
        (_b = rive.setSystemLanguages) === null || _b === void 0 ? void 0 : _b.call(rive, __spreadArray([], languages, true));
    };
    RuntimeLoader.loaded = function (rive) {
        var _a, _b;
        if (RuntimeLoader.enablePerfMarks) {
            performance.mark('rive:wasm-init:end');
            performance.measure('rive:wasm-init', 'rive:wasm-init:start', 'rive:wasm-init:end');
        }
        RuntimeLoader.runtime = rive;
        RuntimeLoader.applyParallelParts();
        RuntimeLoader.applySystemLanguages();
        if (!RuntimeLoader.listeningForLanguageChange &&
            typeof window !== "undefined" &&
            typeof window.addEventListener === "function") {
            RuntimeLoader.listeningForLanguageChange = true;
            window.addEventListener("languagechange", function () {
                if (RuntimeLoader.systemLanguages === null) {
                    RuntimeLoader.applySystemLanguages();
                }
            });
        }
        RuntimeLoader.errorCallbackQueue = [];
        // Before any callback can import a file, so its images reach the worker.
        if (RuntimeLoader.replayWorker) {
            (_a = rive.enableReplayWorker) === null || _a === void 0 ? void 0 : _a.call(rive);
        }
        RuntimeLoader.applyScriptFetch();
        RuntimeLoader.applyCloud();
        // Fire all the callbacks
        while (RuntimeLoader.callBackQueue.length > 0) {
            (_b = RuntimeLoader.callBackQueue.shift()) === null || _b === void 0 ? void 0 : _b(RuntimeLoader.runtime);
        }
    };
    // @rive-app/webgpu can't run without a WebGPU adapter, so it says so before
    // downloading its wasm or starting threads.
    RuntimeLoader.loadRuntime = function () {
        if (false) {}
        RuntimeLoader.loadRuntimeBuild();
    };
    RuntimeLoader.findWebGPUAdapter = function () {
        var gpu = typeof navigator !== "undefined"
            ? navigator.gpu
            : undefined;
        if (!gpu) {
            return Promise.resolve(false);
        }
        return gpu.requestAdapter().then(function (adapter) { return !!adapter; }, function () { return false; });
    };
    // Loads the runtime, threaded once per page where it can be, and otherwise
    // without threads.
    RuntimeLoader.loadRuntimeBuild = function () {
        if (RuntimeLoader.triedThreads) {
            RuntimeLoader.loadUnthreaded();
            return;
        }
        var refusal = RuntimeLoader.decideThreads();
        RuntimeLoader.threadsOutcome = refusal;
        var words = refusal && pageRefusalWords[refusal];
        // A package's or host's choice stays silent, and a retry decides again.
        if (refusal !== null && !words) {
            RuntimeLoader.loadUnthreaded();
            return;
        }
        RuntimeLoader.triedThreads = true;
        if (words) {
            console.warn("Rive is running without threads: ".concat(words, "."));
            RuntimeLoader.loadUnthreaded();
            return;
        }
        var threadsUrl = RuntimeLoader.wasmThreadsURL;
        if (RuntimeLoader.enablePerfMarks)
            performance.mark('rive:wasm-init:start');
        // Not a catch, which would also take a throw from a callback.
        _rive_threads_mjs__WEBPACK_IMPORTED_MODULE_1___default()({ locateFile: function () { return threadsUrl; } }).then(RuntimeLoader.loaded, function (error) {
            var _a;
            RuntimeLoader.threadsOutcome = "loadFailed";
            console.warn("Rive is running without threads: the threaded build failed to load (".concat((_a = error === null || error === void 0 ? void 0 : error.message) !== null && _a !== void 0 ? _a : error, ")."));
            RuntimeLoader.loadUnthreaded();
        });
    };
    // Shared by the loader and threadsRefusal, so the two never disagree.
    RuntimeLoader.decideThreads = function () {
        // Other packages bundle an empty module here, which webpack's interop
        // hands over as an object rather than undefined.
        if (typeof (_rive_threads_mjs__WEBPACK_IMPORTED_MODULE_1___default()) !== "function") {
            return "noThreadedBuild";
        }
        if (RuntimeLoader.wasmThreadsURL === null) {
            return "threadsOff";
        }
        // A host's own binary is a build without threads.
        if (RuntimeLoader.wasmBinary !== null) {
            return "wasmBinary";
        }
        return pageThreadsRefusal();
    };
    RuntimeLoader.loadUnthreaded = function () {
        // Capture the URL at call time so the catch closure always refers to the
        // URL this particular attempt used, even if wasmURL is mutated for a retry.
        var attemptedUrl = RuntimeLoader.wasmURL;
        var wasmBinary = RuntimeLoader.wasmBinary;
        if (RuntimeLoader.enablePerfMarks)
            performance.mark('rive:wasm-init:start');
        _rive_advanced_mjs__WEBPACK_IMPORTED_MODULE_0__["default"](__assign({ 
            // Loads Wasm bundle
            locateFile: function () { return attemptedUrl; } }, (wasmBinary ? { wasmBinary: wasmBinary } : {})))
            .then(RuntimeLoader.loaded)
            .catch(function (error) {
            // Capture specific error details
            var errorDetails = {
                message: (error === null || error === void 0 ? void 0 : error.message) || "Unknown error",
                type: (error === null || error === void 0 ? void 0 : error.name) || "Error",
                // Some browsers may provide additional WebAssembly-specific details
                wasmError: typeof WebAssembly !== "undefined" &&
                    (error instanceof WebAssembly.CompileError ||
                        error instanceof WebAssembly.RuntimeError),
                originalError: error,
            };
            // Log detailed error for debugging
            console.debug("Rive WASM load error details:", errorDetails);
            // In case the primary URL fails, or the wasm was not supported, try the
            // fallback URL (a rive_fallback.wasm compiled for older architectures).
            // The fallback can be customised or disabled via setWasmFallbackUrl().
            // TODO: (Gordon): preemptively test browser support and load the correct wasm file. Then use the fallback only if the primary fails.
            var fallbackUrl = RuntimeLoader.wasmFallbackURL;
            var alreadyOnFallback = fallbackUrl !== null &&
                attemptedUrl.toLowerCase() === fallbackUrl.toLowerCase();
            if (fallbackUrl !== null && !alreadyOnFallback) {
                console.warn("Failed to load WASM from ".concat(attemptedUrl, " (").concat(errorDetails.message, "), trying fallback URL: ").concat(fallbackUrl));
                // Clear wasmBinary so the retry actually fetches via locateFile
                // instead of re-using the same (failing) in-memory binary.
                RuntimeLoader.wasmBinary = null;
                RuntimeLoader.setWasmUrl(fallbackUrl);
                RuntimeLoader.loadUnthreaded();
            }
            else {
                // When alreadyOnFallback is true, wasmURL has already been overwritten
                // with the fallback URL, so we can no longer recover the original
                // primary URL here. The primary URL was logged in the earlier warning.
                var triedUrls = alreadyOnFallback
                    ? "the configured WASM URL or its fallback (".concat(fallbackUrl, ")")
                    : attemptedUrl;
                var errorMessage = [
                    "Could not load Rive WASM file from ".concat(triedUrls, "."),
                    "Possible reasons:",
                    "- Network connection is down",
                    "- WebAssembly is not supported in this environment",
                    "- The WASM file is corrupted or incompatible",
                    "\nError details:",
                    "- Type: ".concat(errorDetails.type),
                    "- Message: ".concat(errorDetails.message),
                    "- WebAssembly-specific error: ".concat(errorDetails.wasmError),
                    "\nTo resolve, you may need to:",
                    "1. Check your network connection",
                    "2. Set a new WASM source via RuntimeLoader.setWasmUrl()",
                    "3. Call RuntimeLoader.awaitInstance() again",
                ].join("\n");
                console.error(errorMessage);
                RuntimeLoader.notifyError(new Error(errorMessage));
            }
        });
    };
    // Provides a runtime instance via a callback
    RuntimeLoader.getInstance = function (callback, onError) {
        // If it's not loading, start loading runtime
        if (!RuntimeLoader.isLoading) {
            RuntimeLoader.isLoading = true;
            RuntimeLoader.loadRuntime();
        }
        if (!RuntimeLoader.runtime) {
            RuntimeLoader.callBackQueue.push(callback);
            if (onError) {
                RuntimeLoader.errorCallbackQueue.push(onError);
            }
        }
        else {
            callback(RuntimeLoader.runtime);
        }
    };
    // Provides a runtime instance via a promise; rejects if WASM fails to load.
    RuntimeLoader.awaitInstance = function () {
        return new Promise(function (resolve, reject) {
            return RuntimeLoader.getInstance(resolve, reject);
        });
    };
    /**
     * @internal Resolves once the replay worker's device caps reach the page,
     * so scripts init against them. Null when there is nothing left to wait
     * for, which keeps every later instance's load synchronous.
     */
    RuntimeLoader.awaitReplayCaps = function () {
        var _a, _b;
        if (RuntimeLoader.replayCapsArrived) {
            return null;
        }
        var pending = (_b = (_a = RuntimeLoader.runtime) === null || _a === void 0 ? void 0 : _a.awaitReplayCaps) === null || _b === void 0 ? void 0 : _b.call(_a);
        if (!pending) {
            return null;
        }
        // A worker that never answers must not hold every load back; its caps
        // then bind when the surface does, as before.
        var timeout = new Promise(function (resolve) {
            return setTimeout(resolve, RuntimeLoader.replayCapsTimeoutMs);
        });
        return Promise.race([pending, timeout]).then(function () {
            RuntimeLoader.replayCapsArrived = true;
        });
    };
    // Manually sets the wasm url
    RuntimeLoader.setWasmUrl = function (url) {
        RuntimeLoader.wasmURL = url;
    };
    // Gets the current wasm url
    RuntimeLoader.getWasmUrl = function () {
        return RuntimeLoader.wasmURL;
    };
    /**
     * Sets the URL used as a fallback when the primary WASM URL fails to load.
     * Pass `null` to disable the fallback entirely.
     *
     * Defaults to pulling from the jsdelivr CDN.
     */
    RuntimeLoader.setWasmFallbackUrl = function (url) {
        RuntimeLoader.wasmFallbackURL = url;
    };
    // Gets the current fallback wasm url (null means fallback is disabled)
    RuntimeLoader.getWasmFallbackUrl = function () {
        return RuntimeLoader.wasmFallbackURL;
    };
    /**
     * Sets the URL of the threaded build's wasm, which
     * `@rive-app/webgl2-threads` and `@rive-app/webgpu` load on a cross origin
     * isolated page. Pass
     * `null` to always load the build without threads. Other packages have no
     * threaded build and ignore it.
     *
     * Defaults to pulling from the unpkg CDN.
     */
    RuntimeLoader.setWasmThreadsUrl = function (url) {
        RuntimeLoader.wasmThreadsURL = url;
    };
    // Gets the threaded build's wasm url (null means threads are off)
    RuntimeLoader.getWasmThreadsUrl = function () {
        return RuntimeLoader.wasmThreadsURL;
    };
    /**
     * @experimental Why this page doesn't run the threaded build, or null when
     * it does. Before load, what the loader would do with the current settings;
     * after, what it did. Never loads or logs.
     */
    RuntimeLoader.threadsRefusal = function () {
        return RuntimeLoader.threadsOutcome === undefined
            ? RuntimeLoader.decideThreads()
            : RuntimeLoader.threadsOutcome;
    };
    /**
     * Sets how many parts a script's parallel call gets on a page that runs
     * the threaded build, the page's thread and one worker thread for each
     * other part. 1 turns parallel calls off, and null leaves the runtime's
     * default of one part per core, up to 8. Set it before the first file
     * loads.
     */
    RuntimeLoader.setParallelParts = function (parts) {
        RuntimeLoader.parallelParts = parts;
        RuntimeLoader.applyParallelParts();
    };
    // Gets the parts set with setParallelParts (null means the default)
    RuntimeLoader.getParallelParts = function () {
        return RuntimeLoader.parallelParts;
    };
    RuntimeLoader.applyParallelParts = function () {
        var _a;
        var scripting = (_a = RuntimeLoader.runtime) === null || _a === void 0 ? void 0 : _a.riveScripting;
        if (scripting) {
            scripting.parallelParts = RuntimeLoader.parallelParts;
        }
    };
    /**
     * @experimental When the threaded build loads, instances with
     * `enableGPUCanvas` hand their canvas to one worker that replays every
     * instance's frames while the page records the next ones. Pass `false`
     * before the runtime loads to keep replay on the page's thread, or `true`
     * to use the worker; a single instance can opt out with
     * `useReplayWorker: false`. Pages where the browser cannot draw on a
     * transferred canvas stay on the page's thread regardless.
     *
     * True by default on `@rive-app/webgl2-threads`, false on
     * `@rive-app/webgpu`.
     */
    RuntimeLoader.setReplayWorker = function (enabled) {
        RuntimeLoader.replayWorker = enabled;
    };
    // Gets whether a threaded runtime may replay on a worker
    RuntimeLoader.getReplayWorker = function () {
        return RuntimeLoader.replayWorker;
    };
    /**
     * @experimental Lets scripts in Rive files call `fetch()`. Pass `true` or
     * options to enable it for every file on the page, `false` to disable it.
     * Only `@rive-app/webgl2-threads` running its threaded build, and
     * `@rive-app/webgpu`, have it; elsewhere this warns once and does nothing.
     *
     * Enabling it lets any script in any file this page loads send what it
     * can read to the hosts it may reach. Limit them with `allowedHosts`.
     * Scripts can't fetch this page's own host unless `allowedHosts` names it.
     *
     * Each call replaces the previous options, and any option left out goes
     * back to its default (an omitted `allowedHosts` allows every host). To
     * change one option, spread the current ones:
     *
     * ```ts
     * RuntimeLoader.setScriptFetch({
     *   ...RuntimeLoader.getScriptFetch(),
     *   maxResponseBytes: 32 * 1024 * 1024,
     * });
     * ```
     *
     * Disabled by default.
     */
    RuntimeLoader.setScriptFetch = function (options) {
        if (options === true) {
            RuntimeLoader.scriptFetch = {};
        }
        else if (options && typeof options === "object") {
            var hosts = options.allowedHosts;
            // Anything else, such as a single host as a string, allows no host
            // rather than falling back to every host.
            if (hosts != null && !Array.isArray(hosts)) {
                console.warn("[Rive] allowedHosts must be an array of host names. Scripts may " +
                    "fetch from no host.");
                hosts = [];
            }
            if (hosts) {
                checkAllowedHosts(hosts);
            }
            if (options.proxyUrl) {
                checkProxyUrl(options.proxyUrl);
            }
            RuntimeLoader.scriptFetch = __assign(__assign({}, options), { allowedHosts: hosts === null || hosts === void 0 ? void 0 : hosts.slice() });
        }
        else {
            RuntimeLoader.scriptFetch = null;
        }
        RuntimeLoader.applyScriptFetch();
    };
    // Gets the script fetch options (null means disabled)
    RuntimeLoader.getScriptFetch = function () {
        var _a;
        var options = RuntimeLoader.scriptFetch;
        return options
            ? __assign(__assign({}, options), { allowedHosts: (_a = options.allowedHosts) === null || _a === void 0 ? void 0 : _a.slice() }) : null;
    };
    RuntimeLoader.applyScriptFetch = function () {
        var _a;
        var runtime = RuntimeLoader.runtime;
        if (!runtime) {
            return;
        }
        var options = RuntimeLoader.scriptFetch;
        if (!runtime.configureScriptFetch) {
            if (options && !RuntimeLoader.warnedNoScriptFetch) {
                RuntimeLoader.warnedNoScriptFetch = true;
                console.warn("[Rive] Script fetch is only available in @rive-app/webgpu, and in " +
                    "@rive-app/webgl2-threads on a cross origin isolated page. " +
                    "Scripts' fetch() stays disabled.");
            }
            return;
        }
        runtime.configureScriptFetch(options && {
            proxyUrl: options.proxyUrl || null,
            allowedHosts: (_a = options.allowedHosts) !== null && _a !== void 0 ? _a : null,
            maxResponseBytes: responseBytesOption(options.maxResponseBytes),
        });
    };
    /**
     * @experimental Lets scripts in Rive files use `rive/cloud`, which talks to
     * a Rive Cloud namespace as this browser's player, or turns it off with
     * `null`. Scripts get no other network access from this: that is
     * {@link RuntimeLoader.setScriptFetch}. Only scripts on the page's main
     * thread can reach Cloud, and only in `@rive-app/webgl2-threads` running
     * its threaded build, or `@rive-app/webgpu`; elsewhere this warns once and
     * does nothing.
     *
     * The player is a device key made on first use and kept in this origin's
     * IndexedDB, so clearing the site's data makes a new player. The page's
     * origin must be on the namespace's `web.origins` list.
     *
     * Off by default.
     */
    RuntimeLoader.setCloud = function (options) {
        // The runtime checks both, as every host's does, and says why it refuses.
        RuntimeLoader.cloud = options ? cloudOptions(options) : null;
        RuntimeLoader.applyCloud();
    };
    /**
     * @internal Adds the endpoint a file's `cloud` option names, for that file
     * to own: the id to import it with, or 0 for the page's. Warns when the
     * runtime refuses it or has no Rive Cloud.
     */
    RuntimeLoader.addFileCloud = function (runtime, cloud) {
        if (!cloud) {
            return 0;
        }
        if (!runtime.addScriptCloud) {
            RuntimeLoader.warnNoCloud();
            return 0;
        }
        var added = runtime.addScriptCloud(cloudOptions(cloud));
        if (added.refused) {
            console.warn("[Rive] cloud: ".concat(added.refused, ". This file's rive/cloud calls fail."));
        }
        return added.id;
    };
    // Gets the Cloud options (null means off)
    RuntimeLoader.getCloud = function () {
        return RuntimeLoader.cloud && __assign({}, RuntimeLoader.cloud);
    };
    RuntimeLoader.warnNoCloud = function () {
        if (!RuntimeLoader.warnedNoCloud) {
            RuntimeLoader.warnedNoCloud = true;
            console.warn("[Rive] Rive Cloud is only available in @rive-app/webgpu, and in " +
                "@rive-app/webgl2-threads on a cross origin isolated page. " +
                "Scripts' rive/cloud calls fail.");
        }
    };
    RuntimeLoader.applyCloud = function () {
        var runtime = RuntimeLoader.runtime;
        if (!runtime) {
            return;
        }
        if (!runtime.configureScriptCloud) {
            if (RuntimeLoader.cloud) {
                RuntimeLoader.warnNoCloud();
            }
            return;
        }
        var refused = runtime.configureScriptCloud(RuntimeLoader.cloud);
        if (refused) {
            console.warn("[Rive] setCloud: ".concat(refused, ". Scripts' rive/cloud calls fail."));
        }
    };
    // Manually sets the wasm binary or clears it with null
    RuntimeLoader.setWasmBinary = function (value) {
        if ((value instanceof ArrayBuffer) || value === null) {
            RuntimeLoader.wasmBinary = value;
            return;
        }
        console.error("setWasmBinary expects an ArrayBuffer or null");
    };
    // Gets the current wasm build as ArrayBuffer or null
    RuntimeLoader.getWasmBinary = function () {
        return RuntimeLoader.wasmBinary;
    };
    var _a;
    // Flag to indicate that loading has started/completed
    RuntimeLoader.isLoading = false;
    // List of callbacks for the runtime that come in while loading
    RuntimeLoader.callBackQueue = [];
    // Path to the Wasm file; default path works for testing only;
    // if embedded wasm is used then this is never used.
    RuntimeLoader.wasmURL = "https://unpkg.com/".concat(package_json__WEBPACK_IMPORTED_MODULE_2__.name, "@").concat(package_json__WEBPACK_IMPORTED_MODULE_2__.version, "/rive.wasm");
    // Fallback WASM URL tried when the primary URL fails. Set to null to disable
    // the fallback entirely. Defaults to pulling from the jsdelivr CDN, in the
    // packages that ship one.
    RuntimeLoader.wasmFallbackURL = ((_a = package_json__WEBPACK_IMPORTED_MODULE_2__.files) === null || _a === void 0 ? void 0 : _a.includes("rive_fallback.wasm"))
        ? "https://cdn.jsdelivr.net/npm/".concat(package_json__WEBPACK_IMPORTED_MODULE_2__.name, "@").concat(package_json__WEBPACK_IMPORTED_MODULE_2__.version, "/rive_fallback.wasm")
        : null;
    RuntimeLoader.wasmBinary = null;
    // The threaded build's wasm, tried first on a page that can run it. Null
    // in packages without one, or to stay on the build without threads.
    RuntimeLoader.wasmThreadsURL = typeof (_rive_threads_mjs__WEBPACK_IMPORTED_MODULE_1___default()) === "function"
        ? "https://unpkg.com/".concat(package_json__WEBPACK_IMPORTED_MODULE_2__.name, "@").concat(package_json__WEBPACK_IMPORTED_MODULE_2__.version, "/rive_threads.wasm")
        : null;
    RuntimeLoader.triedThreads = false;
    // The parts a script's parallel call gets on the threaded build, or null
    // for the runtime's default.
    RuntimeLoader.parallelParts = null;
    // Whether a threaded runtime replays deferred frames on a worker.
    // @rive-app/webgpu replays on the page unless the page turns it on.
    RuntimeLoader.replayWorker = !( true && false);
    RuntimeLoader.replayCapsArrived = false;
    RuntimeLoader.replayCapsTimeoutMs = 2000;
    // Script fetch options, or null while disabled.
    RuntimeLoader.scriptFetch = null;
    RuntimeLoader.warnedNoScriptFetch = false;
    // Where scripts' rive/cloud calls go, or null while they are off.
    RuntimeLoader.cloud = null;
    RuntimeLoader.warnedNoCloud = false;
    // Error callbacks enqueued from .getInstance()
    RuntimeLoader.errorCallbackQueue = [];
    /**
     * When true, performance.mark / performance.measure entries are emitted for
     * WASM initialization.
     */
    RuntimeLoader.enablePerfMarks = false;
    // The languages text without one of its own shapes and falls back with,
    // most preferred first. Null follows navigator.languages, including when
    // the browser's change. See RiveFont.setSystemLanguages.
    RuntimeLoader.systemLanguages = null;
    RuntimeLoader.listeningForLanguageChange = false;
    return RuntimeLoader;
}());



/***/ }),
/* 4 */
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
var Rive=(()=>{var _scriptName=globalThis.document?.currentScript?.src;return async function(moduleArg={}){var moduleRtn;var K=moduleArg,qa=!!globalThis.window,wa=!!globalThis.WorkerGlobalScope;
function xa(){let e=null,k=null;const n=(D,G,E)=>{const J=D?-1:1;let P=0,S=0,U=new Map;const V=la=>{const ra=U;S=P=0;U=new Map;ra.forEach(ya=>{try{ya(la)}catch(ca){console.error(ca)}});this.zb();e&&e.wc(D)};return{add:la=>{P||=G(V);const ra=++S;U.set(ra,la);return J*ra},remove:la=>{U.delete(J*la);P&&0==U.size&&(E(P),P=0)}}},w=n(!1,D=>requestAnimationFrame(D),D=>cancelAnimationFrame(D)),B=n(!0,D=>null.request(D),D=>null.cancel(D));this.requestAnimationFrame=function(D){return w.add(D)};this.cancelAnimationFrame=
function(D){(0>D?B:w).remove(D)};this.rc=function(D){k&&(document.body.remove(k),k=null);D||(k=document.createElement("div"),k.style.backgroundColor="black",k.style.position="fixed",k.style.right=0,k.style.top=0,k.style.color="white",k.style.padding="4px",k.innerHTML="RIVE FPS",D=function(G){k.innerHTML="RIVE FPS "+G.toFixed(1)},document.body.appendChild(k));e=new function(){let G=[0,0],E=0;this.wc=function(J){const P=performance.now();E?(++G[J?1:0],J=P-E,1E3<J&&(D(1E3*Math.max(G[0],G[1])/J),E=0)):
(E=P,G=[0,0])}}};this.zb=function(){}}function Fa(){console.assert(!0);const e=new Map;let k=-Infinity;this.push=function(n){n=n+255>>8;e.has(n)&&clearTimeout(e.get(n));e.set(n,setTimeout(function(){e.delete(n);0==e.length?k=-Infinity:n==k&&(k=Math.max(...e.keys()),console.assert(k<n))},1E3));k=Math.max(n,k);return k<<8}}function Ia(e){return function(){e();const k=K.riveScripting;if(k)for(const n of k.frameBoundary())console.warn(n)}}const Ma=K.onRuntimeInitialized;
K.onRuntimeInitialized=function(){function e(){K.onAssetChange&&K.onAssetChange()}Ma&&Ma();K.startFileScripts=function(E){const J=K.riveScripting;return E&&J&&E.startScripts?J.prepare().then(function(){E.startScripts();return E}):Promise.resolve(E)};let k=K.decodeAudio;K.decodeAudio=function(E,J,P=null){E=k(E,P??null);J(E)};let n=K.decodeFont;K.decodeFont=function(E,J,P=null){E=n(E,P??null);J(E)};const w=K.FileAsset.prototype.decode;K.FileAsset.prototype.decode=function(E,J){E=w.call(this,E,J??null);
e();return E};[["ImageAsset","setRenderImage"],["FontAsset","setFont"],["AudioAsset","setAudioSource"]].forEach(function([E,J]){if(K[E]){E=K[E].prototype;var P=E[J];E[J]=function(S){P.call(this,S);e()}}});let B=K.setFallbackFontCb;K.setFallbackFontCallback="function"===typeof B?function(E){B(E)}:function(){console.warn("Module.setFallbackFontCallback called, but text support is not enabled in this build.")};"function"!==typeof K.setSystemLanguages&&(K.setSystemLanguages=function(){});const D=K.FileAssetLoader;
K.ptrToAsset=E=>{let J=K.ptrToFileAsset(E);return J.isImage?K.ptrToImageAsset(E):J.isFont?K.ptrToFontAsset(E):J.isAudio?K.ptrToAudioAsset(E):J};K.CustomFileAssetLoader=D.extend("CustomFileAssetLoader",{__construct:function({loadContents:E}){this.__parent.__construct.call(this);this.Xb=E},loadContents:function(E,J){E=K.ptrToAsset(E);return this.Xb(E,J)}});K.CDNFileAssetLoader=D.extend("CDNFileAssetLoader",{__construct:function(E){this.__parent.__construct.call(this);this.Zb=E??null},loadContents:function(E){let J=
K.ptrToAsset(E);E=J.cdnUuid;if(""===E)return!1;const P=this.Zb??null;(function(S,U){var V=new XMLHttpRequest;V.responseType="arraybuffer";V.onreadystatechange=function(){4==V.readyState&&200==V.status&&U(V)};V.open("GET",S,!0);V.send(null)})(J.cdnBaseUrl+"/"+E,S=>{J.decode(new Uint8Array(S.response),P)});return!0}});K.FallbackFileAssetLoader=D.extend("FallbackFileAssetLoader",{__construct:function(){this.__parent.__construct.call(this);this.wb=[]},addLoader:function(E){this.wb.push(E)},loadContents:function(E,
J){for(let P of this.wb)if(P.loadContents(E,J))return!0;return!1}});let G=K.computeAlignment;K.computeAlignment=function(E,J,P,S,U=1){return G.call(this,E,J,P,S,U)}};
(function(){function e(q,a,f=null){const c=q.ic,m=q.ta,p=q.sa,t=q.Fa??{i:!1};let h=null;const b=()=>{const z=a().buffer;if(null===h||h.buffer!==z)h=new Uint8Array(z);return h},d=(z,x)=>{if(0>x||(z>>>0)+x>b().length)throw new RangeError("module range out of bounds");z=4096<x?q.cb(x):q.Oa(x);if(0===z)throw Error(`could not stage ${x} bytes for the host`);return z},g=(z,x)=>{const r=d(z,x);z>>>=0;q.Z().set(h.subarray(z,z+x),r);t.i&&(t.Da+=x);return r},l=(z,x)=>{0!==z&&4096<x&&q.fa(z)},v=(z,x,r)=>{0!==
r&&(b().set(q.Z().subarray(z,z+r),x>>>0),t.i&&(t.Ba+=r))},H=(z,x)=>{const r=B(a().buffer,z),y=m();let u=0;try{u=g(z,r),x(u,r)}finally{l(u,r),p(y)}},O=z=>x=>H(x,(r,y)=>c.Ve(z,r,y));return{env:{seed:()=>Date.now()*Math.random(),emscripten_get_now:()=>performance.now(),emscripten_date_now:()=>Date.now(),trace:(z,x,r,y,u,C,I)=>H(z,(R,W)=>c.Wk(R,W,x,r,y,u,C,I)),"console.caller":()=>{},"console.log":O(0),"console.debug":O(0),"console.info":O(0),"console.warn":O(0),"console.error":O(0),"console.time":O(1),
"console.timeLog":O(2),"console.timeEnd":O(3)},rive_rt_v1:(null===f||"rive_rt_v1"===f)&&{log:(z,x,r)=>{const y=m();let u=0;try{u=g(x,r),c.Uj(z,u,r)}finally{l(u,r),p(y)}},mark_needs_update:c.Vj,budget_exceeded:c.Oj,error:(z,x)=>{const r=m();let y=0;try{y=g(z,x),c.Sj(y,x)}finally{l(y,x),p(r)}},now:()=>performance.now(),date_now:()=>Date.now(),features:()=>15,debug_enter:c.Pj,debug_line:c.Rj,debug_leave:c.Qj,utc_offset:c.Wj,is_dst:c.Tj,zone_name:(z,x,r)=>{const y=m();let u=0;try{u=g(x,r);const C=c.Xj(z,
u,r);v(u,x,r);return C}finally{l(u,r),p(y)}},arg:(z,x,r,y)=>{const u=m();let C=0,I=0;try{C=g(z,x);I=g(r,y);const R=c.Nj(C,x,I,y);v(I,r,y);return R}finally{l(I,y),l(C,x),p(u)}},release_pages:()=>{}},rive_data_v1:(null===f||"rive_data_v1"===f)&&{view_model:c.$f,root_view_model:c.Uf,global_view_model:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.yf(z,u,r)}finally{l(u,r),p(y)}},global_view_model_names:(z,x,r)=>{const y=m();let u=0;try{u=g(x,r);const C=c.zf(z,u,r);v(u,x,r);return C}finally{l(u,r),
p(y)}},context:c.kf,context_parent:c.nf,context_view_model:c.qf,context_release:c.pf,context_equal:c.lf,context_identity:c.mf,has_view_model:(z,x)=>{const r=m();let y=0;try{return y=g(z,x),c.Af(y,x)}finally{l(y,x),p(r)}},new_view_model:(z,x,r,y)=>{const u=m();let C=0,I=0;try{return C=g(z,x),I=g(r,y),c.Of(C,x,I,y)}finally{l(I,y),l(C,x),p(u)}},vmi_release:c.pg,vmi_number:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.ng(z,u,r)}finally{l(u,r),p(y)}},vmi_boolean:(z,x,r)=>{const y=m();let u=0;try{return u=
g(x,r),c.eg(z,u,r)}finally{l(u,r),p(y)}},vmi_string:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.qg(z,u,r)}finally{l(u,r),p(y)}},vmi_trigger:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.sg(z,u,r)}finally{l(u,r),p(y)}},vmi_color:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.fg(z,u,r)}finally{l(u,r),p(y)}},vmi_view_model:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.tg(z,u,r)}finally{l(u,r),p(y)}},vmi_property:(z,x,r,y,u)=>{const C=m();let I=0,R=0;try{I=g(x,r);R=g(y,4*u);const W=
c.og(z,I,r,R,u);v(R,y,4*u);return W}finally{l(R,4*u),l(I,r),p(C)}},vmi_instance:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.lg(z,u,r)}finally{l(u,r),p(y)}},vmi_symbol_index:c.rg,vmi_equal:c.hg,vmi_identity:c.jg,view_model_get:c.ag,vmi_list:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.mg(z,u,r)}finally{l(u,r),p(y)}},vmi_enum:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.gg(z,u,r)}finally{l(u,r),p(y)}},vmi_image:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.kg(z,u,r)}finally{l(u,
r),p(y)}},vmi_font:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.ig(z,u,r)}finally{l(u,r),p(y)}},vmi_blob:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.dg(z,u,r)}finally{l(u,r),p(y)}},vmi_artboard:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.cg(z,u,r)}finally{l(u,r),p(y)}},image_get:c.Bf,image_set:c.Cf,font_get:c.vf,font_set:c.xf,font_release:c.wf,blob_present:c.bf,blob_get:(z,x,r)=>{const y=m();let u=0;try{u=g(x,r);const C=c.$e(z,u,r);v(u,x,r);return C}finally{l(u,r),p(y)}},blob_read:(z,
x,r,y)=>{const u=m();let C=0;try{C=d(r,y);const I=c.cf(z,x,C,y);v(C,r,I>>>0<=y?I>>>0:0);return I}finally{l(C,y),p(u)}},blob_name:(z,x,r)=>{const y=m();let u=0;try{u=g(x,r);const C=c.af(z,u,r);v(u,x,r);return C}finally{l(u,r),p(y)}},blob_set:(z,x,r)=>{const y=m();let u=0;try{u=g(x,r),c.ef(z,u,r)}finally{l(u,r),p(y)}},blob_clear:c.Ze,blob_seen:c.df,blob_changed:c.Ye,artboard_get:c.We,artboard_set:c.Xe,enum_get:(z,x,r)=>{const y=m();let u=0;try{u=g(x,r);const C=c.sf(z,u,r);v(u,x,r);return C}finally{l(u,
r),p(y)}},enum_set:(z,x,r)=>{const y=m();let u=0;try{u=g(x,r),c.tf(z,u,r)}finally{l(u,r),p(y)}},enum_values:(z,x,r)=>{const y=m();let u=0;try{u=g(x,r);const C=c.uf(z,u,r);v(u,x,r);return C}finally{l(u,r),p(y)}},prop_release:c.Tf,prop_equal:c.Rf,prop_identity:c.Sf,trigger_fire:c.Yf,list_length:c.Gf,list_push:c.If,list_pop:c.Hf,list_shift:c.Mf,list_clear:c.Df,list_swap:c.Nf,list_insert:c.Ff,list_remove:c.Jf,list_remove_at:c.Lf,list_remove_all_of:c.Kf,list_get:c.Ef,view_model_set:c.bg,color_get:c.hf,
color_set:c.jf,number_get:c.Pf,number_set:c.Qf,boolean_get:c.ff,boolean_set:c.gf,string_get:(z,x,r)=>{const y=m();let u=0;try{u=g(x,r);const C=c.Wf(z,u,r);v(u,x,r);return C}finally{l(u,r),p(y)}},string_changed:c.Vf,string_set:(z,x,r)=>{const y=m();let u=0;try{u=g(x,r),c.Xf(z,u,r)}finally{l(u,r),p(y)}},watch:c.ug,unwatch:c.Zf,convert_result:(z,x,r,y,u,C)=>{const I=m();let R=0;try{R=g(u,C),c.rf(z,x,r,y,R,C)}finally{l(R,C),p(I)}}},rive_artboard_v1:(null===f||"rive_artboard_v1"===f)&&{release:c.Rd,advance:c.$c,
draw:c.hd,instance:c.ud,data:c.gd,width:c.Xd,height:c.rd,set_width:c.Vd,set_height:c.Ud,frame_origin:c.pd,set_frame_origin:c.Td,bounds:(z,x,r)=>{const y=m();let u=0;try{u=g(x,4*r),c.fd(z,u,r),v(u,x,4*r)}finally{l(u,4*r),p(y)}},pointer_event:c.Pd,scroll_event:c.Sd,gamepad_event:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.qd(z,u,r)}finally{l(u,r),p(y)}},keyboard_event:c.vd,text_event:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.Wd(z,u,r)}finally{l(u,r),p(y)}},lane:c.wd,animation:(z,x,
r)=>{const y=m();let u=0;try{return u=g(x,r),c.ad(z,u,r)}finally{l(u,r),p(y)}},animation_release:c.dd,animation_duration:c.cd,animation_advance:c.bd,animation_set_time:c.ed,add_to_path:c.Zc,node:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.xd(z,u,r)}finally{l(u,r),p(y)}},node_release:c.Kd,node_transform:(z,x,r)=>{const y=m();let u=0;try{u=g(x,4*r),c.Nd(z,u,r),v(u,x,4*r)}finally{l(u,4*r),p(y)}},node_set:c.Ld,node_world_transform:(z,x,r)=>{const y=m();let u=0;try{u=g(x,4*r),c.Od(z,u,r),v(u,x,
4*r)}finally{l(u,4*r),p(y)}},node_set_world_transform:(z,x,r)=>{const y=m();let u=0;try{u=g(x,4*r),c.Md(z,u,r)}finally{l(u,4*r),p(y)}},node_decompose:(z,x,r)=>{const y=m();let u=0;try{u=g(x,4*r),c.Bd(z,u,r)}finally{l(u,4*r),p(y)}},node_path_verbs:(z,x,r)=>{const y=m();let u=0;try{u=g(x,r);const C=c.Id(z,u,r);v(u,x,r);return C}finally{l(u,r),p(y)}},node_path_points:(z,x,r)=>{const y=m();let u=0;try{u=g(x,4*r);const C=c.Hd(z,u,r);v(u,x,4*r);return C}finally{l(u,4*r),p(y)}},node_paint:(z,x,r)=>{const y=
m();let u=0;try{u=g(x,4*r);const C=c.Fd(z,u,r);v(u,x,4*r);return C}finally{l(u,4*r),p(y)}},node_children:(z,x,r)=>{const y=m();let u=0;try{u=g(x,4*r);const C=c.Ad(z,u,r);v(u,x,4*r);return C}finally{l(u,4*r),p(y)}},node_parent:c.Gd,property_key:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.Qd(z,u,r)}finally{l(u,r),p(y)}},draw_visit:c.kd,draw_modulated:c.jd,drawable_draw:c.ld,drawable_value:(z,x,r,y)=>{const u=m();let C=0;try{C=g(r,4*y);const I=c.od(z,x,C,y);v(C,r,4*y);return I}finally{l(C,4*
y),p(u)}},drawable_string:(z,x,r,y)=>{const u=m();let C=0;try{C=g(r,y);const I=c.nd(z,x,C,y);v(C,r,y);return I}finally{l(C,y),p(u)}},drawable_properties:(z,x,r)=>{const y=m();let u=0;try{u=g(x,r);const C=c.md(z,u,r);v(u,x,r);return C}finally{l(u,r),p(y)}},node_ref:c.Jd,node_live:c.Dd,host_artboard:c.sd,host_node:c.td,node_name:(z,x,r)=>{const y=m();let u=0;try{u=d(x,r);const C=c.Ed(z,u,r);v(u,x,C>>>0<=r?C>>>0:0);return C}finally{l(u,r),p(y)}},node_find:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,
r),c.Cd(z,u,r)}finally{l(u,r),p(y)}},node_artboard_metrics:(z,x,r)=>{const y=m();let u=0;try{u=g(x,4*r),c.yd(z,u,r),v(u,x,4*r)}finally{l(u,4*r),p(y)}},node_bounds:(z,x,r,y)=>{const u=m();let C=0;try{C=g(r,4*y),c.zd(z,x,C,y),v(C,r,4*y)}finally{l(C,4*y),p(u)}}},rive_audio_v1:(null===f||"rive_audio_v1"===f)&&{source:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.re(z,u,r)}finally{l(u,r),p(y)}},source_release:c.ue,source_duration:c.te,source_sample_rate:c.ve,source_channels:c.se,source_to_blob:c.we,
stream:c.xe,stream_ring:c.Be,stream_seeks:c.Ee,stream_channels:c.ye,stream_sample_rate:c.Ce,stream_seek_frame:c.De,stream_set_loop:c.Fe,stream_ended:c.ze,stream_release:c.Ae,play:c.Yd,play_at_time:c.$d,play_in_time:c.be,play_at_frame:c.Zd,play_in_frame:c.ae,time:c.Ge,time_frame:c.He,sample_rate:c.ee,processor_sample_rate:c.de,processor_channels:c.ce,sound_release:c.ie,sound_play:c.he,sound_pause:c.ge,sound_resume:c.je,sound_stop:c.ne,sound_seek:c.ke,sound_seek_frame:c.le,sound_completed:c.fe,sound_time:c.oe,
sound_time_frame:c.pe,sound_volume:c.qe,sound_set_volume:c.me},rive_path_v1:(null===f||"rive_path_v1"===f)&&{"new":c.yj,update:(z,x,r,y,u,C)=>{const I=m();let R=0,W=0;try{R=g(x,r),W=g(y,4*u),c.Bj(z,R,r,W,u,C)}finally{l(W,4*u),l(R,r),p(I)}},release:c.Aj,add:c.wj,verbs:(z,x,r)=>{const y=m();let u=0;try{u=g(x,r);const C=c.Cj(z,u,r);v(u,x,r);return C}finally{l(u,r),p(y)}},points:(z,x,r)=>{const y=m();let u=0;try{u=g(x,4*r);const C=c.zj(z,u,r);v(u,x,4*r);return C}finally{l(u,4*r),p(y)}},effect_result:(z,
x,r,y)=>{const u=m();let C=0,I=0;try{C=g(z,x),I=g(r,4*y),c.xj(C,x,I,y)}finally{l(I,4*y),l(C,x),p(u)}}},rive_measure_v1:(null===f||"rive_measure_v1"===f)&&{path_new:(z,x,r,y)=>{const u=m();let C=0,I=0;try{return C=g(z,x),I=g(r,4*y),c.Vi(C,x,I,y)}finally{l(I,4*y),l(C,x),p(u)}},contours_new:(z,x,r,y)=>{const u=m();let C=0,I=0;try{return C=g(z,x),I=g(r,4*y),c.Qi(C,x,I,y)}finally{l(I,4*y),l(C,x),p(u)}},contour_next:c.Pi,length:c.Ui,is_closed:c.Ti,pos_tan:(z,x,r,y)=>{const u=m();let C=0;try{C=g(r,4*y),
c.Wi(z,x,C,y),v(C,r,4*y)}finally{l(C,4*y),p(u)}},warp:(z,x,r,y,u)=>{const C=m();let I=0;try{I=g(y,4*u),c.Yi(z,x,r,I,u),v(I,y,4*u)}finally{l(I,4*u),p(C)}},extract:c.Ri,extract_read:(z,x,r,y,u)=>{const C=m();let I=0,R=0;try{I=g(x,r);R=g(y,4*u);const W=c.Si(z,I,r,R,u);v(I,x,r);v(R,y,4*u);return W}finally{l(R,4*u),l(I,r),p(C)}},release:c.Xi},rive_paint_v1:(null===f||"rive_paint_v1"===f)&&{"new":c.oj,release:c.pj,style:c.sj,color:c.lj,thickness:c.tj,join:c.nj,cap:c.kj,blend_mode:c.jj,feather:c.mj,shader:c.qj,
shader_transform:(z,x,r)=>{const y=m();let u=0;try{u=g(x,4*r),c.rj(z,u,r)}finally{l(u,4*r),p(y)}}},rive_canvas_v1:(null===f||"rive_canvas_v1"===f)&&{"new":c.Re,release:c.Se,width:c.Ue,height:c.Pe,resize:c.Te,image:c.Qe,begin_frame:c.Ne,end_frame:c.Oe},rive_gpu_v1:(null===f||"rive_gpu_v1"===f)&&{features:(z,x)=>{const r=m();let y=0;try{y=g(z,4*x);const u=c.Jh(y,x);v(y,z,4*x);return u}finally{l(y,4*x),p(r)}},canvas_new:c.Bh,canvas_release:c.Ch,canvas_color_view:(z,x,r)=>{const y=m();let u=0;try{u=g(x,
4*r);const C=c.zh(z,u,r);v(u,x,4*r);return C}finally{l(u,4*r),p(y)}},canvas_image:c.Ah,canvas_resize:(z,x,r,y,u)=>{const C=m();let I=0;try{I=g(y,4*u);const R=c.Dh(z,x,r,I,u);v(I,y,4*u);return R}finally{l(I,4*u),p(C)}},target_view:(z,x,r)=>{const y=m();let u=0;try{u=g(x,4*r);const C=c.ii(z,u,r);v(u,x,4*r);return C}finally{l(u,4*r),p(y)}},pass_begin:(z,x,r,y)=>{const u=m();let C=0,I=0;try{return C=g(z,x),I=g(r,y),c.Lh(C,x,I,y)}finally{l(I,y),l(C,x),p(u)}},pass_set_pipeline:c.Uh,pass_set_vertex_buffer:c.Xh,
pass_set_index_buffer:c.Th,pass_set_bind_group:(z,x,r,y,u)=>{const C=m();let I=0;try{I=g(y,u),c.Rh(z,x,r,I,u)}finally{l(I,u),p(C)}},pass_set_viewport:c.Yh,pass_set_scissor:c.Vh,pass_set_stencil_reference:c.Wh,pass_set_blend_color:c.Sh,pass_draw:c.Mh,pass_draw_indexed:c.Nh,pass_finish:c.Ph,pass_release:c.Qh,image_view:c.Kh,buffer_new:(z,x,r,y,u)=>{const C=m();let I=0;try{return I=g(y,u),c.th(z,x,r,I,u)}finally{l(I,u),p(C)}},buffer_update:(z,x,r,y)=>{const u=m();let C=0;try{C=g(r,y),c.xh(z,x,C,y)}finally{l(C,
y),p(u)}},buffer_update_blob:c.yh,buffer_new_blob:c.uh,buffer_release:c.wh,texture_new:(z,x)=>{const r=m();let y=0;try{return y=g(z,x),c.mi(y,x)}finally{l(y,x),p(r)}},texture_upload:(z,x,r,y,u)=>{const C=m();let I=0,R=0;try{I=g(x,r),R=g(y,u),c.oi(z,I,r,R,u)}finally{l(R,u),l(I,r),p(C)}},texture_release:c.ni,sampler_new:(z,x)=>{const r=m();let y=0;try{return y=g(z,x),c.ai(y,x)}finally{l(y,x),p(r)}},sampler_release:c.bi,texture_view_new:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.pi(z,u,r)}finally{l(u,
r),p(y)}},texture_view_release:c.ri,shader_target:c.hi,shader_asset_bytes:(z,x,r,y,u)=>{const C=m();let I=0,R=0;try{I=g(x,r);R=g(y,u);const W=c.ci(z,I,r,R,u);v(R,y,u);return W}finally{l(R,u),l(I,r),p(C)}},shader_asset_id:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.di(z,u,r)}finally{l(u,r),p(y)}},shader_module_from_asset:(z,x,r,y)=>{const u=m();let C=0;try{return C=g(x,r),c.ei(z,C,r,y)}finally{l(C,r),p(u)}},shader_module_from_rstb:(z,x,r,y)=>{const u=m();let C=0;try{return C=g(z,x),c.fi(C,
x,r,y)}finally{l(C,x),p(u)}},shader_module_release:c.gi,bind_group_layout_new:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.nh(z,u,r)}finally{l(u,r),p(y)}},bind_group_layout_release:c.oh,bind_group_layout_from_shader:(z,x,r,y)=>{const u=m();let C=0;try{return C=g(r,4*y),c.lh(z,x,C,y)}finally{l(C,4*y),p(u)}},bind_group_layout_from_shaders:(z,x,r,y,u)=>{const C=m();let I=0;try{return I=g(y,4*u),c.mh(z,x,r,I,u)}finally{l(I,4*u),p(C)}},bind_group_layout_from_entries:(z,x,r,y,u,C,I)=>{const R=m();
let W=0,oa=0;try{return W=g(x,r),oa=g(u,C),c.kh(z,W,r,y,oa,C,I)}finally{l(oa,C),l(W,r),p(R)}},bind_group_new:(z,x,r,y,u,C,I)=>{const R=m();let W=0,oa=0,Ca=0;try{return W=g(x,r),oa=g(y,u),Ca=g(C,I),c.ph(z,W,r,oa,u,Ca,I)}finally{l(Ca,I),l(oa,u),l(W,r),p(R)}},bind_group_release:c.rh,pipeline_new:(z,x,r,y)=>{const u=m();let C=0,I=0;try{return C=g(z,x),I=g(r,y),c.Zh(C,x,I,y)}finally{l(I,y),l(C,x),p(u)}},pipeline_release:c.$h,bind_group_layout_from_compute_entry:(z,x,r,y)=>{const u=m();let C=0;try{return C=
g(x,r),c.jh(z,C,r,y)}finally{l(C,r),p(u)}},bind_group_new_v2:(z,x,r,y)=>{const u=m();let C=0,I=0;try{return C=g(z,x),I=g(r,y),c.qh(C,x,I,y)}finally{l(I,y),l(C,x),p(u)}},compute_pipeline_new:(z,x,r,y,u,C,I)=>{const R=m();let W=0,oa=0,Ca=0;try{return W=g(x,r),oa=g(y,4*u),Ca=g(C,I),c.Ih(z,W,r,oa,u,Ca,I)}finally{l(Ca,I),l(oa,4*u),l(W,r),p(R)}},compute_pass_begin:(z,x)=>{const r=m();let y=0;try{return y=g(z,x),c.Eh(y,x)}finally{l(y,x),p(r)}},compute_pass_set_pipeline:c.Hh,compute_pass_dispatch:c.Fh,pass_draw_indirect:c.Oh,
compute_pass_dispatch_indirect:c.Gh,texture_copy:(z,x,r,y)=>{const u=m();let C=0;try{C=g(r,y),c.ki(z,x,C,y)}finally{l(C,y),p(u)}},texture_copy_to_buffer:(z,x,r,y)=>{const u=m();let C=0;try{C=g(r,y),c.li(z,x,C,y)}finally{l(C,y),p(u)}},buffer_copy:c.sh,buffer_read:c.vh},rive_mat4_v1:(null===f||"rive_mat4_v1"===f)&&{multiply:(z,x,r,y,u,C)=>{const I=m();let R=0,W=0,oa=0;try{R=g(z,x),W=g(r,y),oa=g(u,C),c.Oi(R,x,W,y,oa,C),v(R,z,x)}finally{l(oa,C),l(W,y),l(R,x),p(I)}},invert:(z,x,r,y)=>{const u=m();let C=
0,I=0;try{C=g(z,x);I=g(r,y);const R=c.Ni(C,x,I,y);v(C,z,x);return R}finally{l(I,y),l(C,x),p(u)}}},rive_buffer_v1:(null===f||"rive_buffer_v1"===f)&&{"new":c.Ke,update:(z,x,r)=>{const y=m();let u=0;try{u=g(x,r),c.Me(z,u,r)}finally{l(u,r),p(y)}},release:c.Le},rive_mesh_instances_v1:(null===f||"rive_mesh_instances_v1"===f)&&{"new":c.Zi,resize:c.aj,update:(z,x,r,y)=>{const u=m();let C=0;try{C=g(r,y),c.bj(z,x,C,y)}finally{l(C,y),p(u)}},release:c.$i},rive_blob_v1:(null===f||"rive_blob_v1"===f)&&{asset_bytes:(z,
x,r,y,u)=>{const C=m();let I=0,R=0;try{I=g(x,r);R=g(y,u);const W=c.Ie(z,I,r,R,u);v(R,y,u);return W}finally{l(R,u),l(I,r),p(C)}},asset_read:(z,x,r,y,u,C)=>{const I=m();let R=0,W=0;try{R=g(x,r);W=d(u,C);const oa=c.Je(z,R,r,y,W,C);v(W,u,oa>>>0<=C?oa>>>0:0);return oa}finally{l(W,C),l(R,r),p(I)}}},rive_image_v1:(null===f||"rive_image_v1"===f)&&{from_asset:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.ui(z,u,r)}finally{l(u,r),p(y)}},width:c.zi,height:c.wi,release:c.yi,decode:(z,x,r)=>{const y=m();
let u=0;try{return u=g(z,x),c.si(u,x,r)}finally{l(u,x),p(y)}},decode_cancel:c.ti,load:(z,x)=>{const r=m();let y=0;try{return y=g(z,x),c.xi(y,x)}finally{l(y,x),p(r)}},from_pixels:(z,x,r,y)=>{const u=m();let C=0;try{return C=g(r,y),c.vi(z,x,C,y)}finally{l(C,y),p(u)}}},rive_font_v1:(null===f||"rive_font_v1"===f)&&{from_asset:(z,x,r)=>{const y=m();let u=0;try{return u=g(x,r),c.$g(z,u,r)}finally{l(u,r),p(y)}},decode:(z,x)=>{const r=m();let y=0;try{return y=g(z,x),c.Yg(y,x)}finally{l(y,x),p(r)}},release:c.gh,
metrics:(z,x,r)=>{const y=m();let u=0;try{u=g(x,4*r),c.fh(z,u,r),v(u,x,4*r)}finally{l(u,4*r),p(y)}},weight:c.hh,is_italic:c.eh,axis_count:c.Wg,axis:(z,x,r,y)=>{const u=m();let C=0;try{C=g(r,4*y),c.Vg(z,x,C,y),v(C,r,4*y)}finally{l(C,4*y),p(u)}},axis_value:c.Xg,features:(z,x,r)=>{const y=m();let u=0;try{u=g(x,4*r);const C=c.Zg(z,u,r);v(u,x,4*r);return C}finally{l(u,4*r),p(y)}},has_glyph:c.dh,with_options:(z,x,r,y,u)=>{const C=m();let I=0,R=0;try{return I=g(x,4*r),R=g(y,4*u),c.ih(z,I,r,R,u)}finally{l(R,
4*u),l(I,4*r),p(C)}},glyph_verbs:(z,x,r,y)=>{const u=m();let C=0;try{C=g(r,y);const I=c.bh(z,x,C,y);v(C,r,y);return I}finally{l(C,y),p(u)}},glyph_points:(z,x,r,y)=>{const u=m();let C=0;try{C=g(r,4*y);const I=c.ah(z,x,C,y);v(C,r,4*y);return I}finally{l(C,4*y),p(u)}}},rive_text_v1:(null===f||"rive_text_v1"===f)&&{"new":c.Rk,release:c.Sk,append:(z,x,r,y,u,C,I,R,W)=>{const oa=m();let Ca=0;try{Ca=g(x,r),c.Gk(z,Ca,r,y,u,C,I,R,W)}finally{l(Ca,r),p(oa)}},set_marks:c.Vk,clear:c.Jk,layout:(z,x,r)=>{const y=
m();let u=0;try{u=g(x,r),c.Ok(z,u,r)}finally{l(u,r),p(y)}},draw:c.Kk,draw_lines:c.Lk,bounds:(z,x,r)=>{const y=m();let u=0;try{u=g(x,4*r),c.Hk(z,u,r),v(u,x,4*r)}finally{l(u,4*r),p(y)}},length:c.Pk,lines:(z,x,r)=>{const y=m();let u=0;try{u=g(x,4*r);const C=c.Qk(z,u,r);v(u,x,4*r);return C}finally{l(u,4*r),p(y)}},runs:(z,x,r)=>{const y=m();let u=0;try{u=g(x,4*r);const C=c.Tk(z,u,r);v(u,x,4*r);return C}finally{l(u,4*r),p(y)}},glyphs:(z,x,r)=>{const y=m();let u=0;try{u=g(x,4*r);const C=c.Mk(z,u,r);v(u,
x,4*r);return C}finally{l(u,4*r),p(y)}},hit_test:c.Nk,caret:(z,x,r,y)=>{const u=m();let C=0;try{C=g(r,4*y);const I=c.Ik(z,x,C,y);v(C,r,4*y);return I}finally{l(C,4*y),p(u)}},selection_rects:(z,x,r,y,u)=>{const C=m();let I=0;try{I=g(y,4*u);const R=c.Uk(z,x,r,I,u);v(I,y,4*u);return R}finally{l(I,4*u),p(C)}}},rive_shader_v1:(null===f||"rive_shader_v1"===f)&&{linear:c.Yj,radial:c.Zj,release:c.$j},rive_test_v1:(null===f||"rive_test_v1"===f)&&{blob:(z,x,r,y)=>{const u=m();let C=0,I=0;try{C=g(z,x);I=g(r,
y);const R=c.Fk(C,x,I,y);v(I,r,y);return R}finally{l(I,y),l(C,x),p(u)}}},rive_transition_v1:(null===f||"rive_transition_v1"===f)&&{child_draw:c.Yk,child_width:c.$k,child_height:c.Zk,child_artboard:c.Xk},rive_renderer_v1:(null===f||"rive_renderer_v1"===f)&&{save:c.Lj,restore:c.Kj,transform:c.Mj,draw_path:c.Hj,clip_path:c.Dj,modulate_opacity:c.Jj,modulate_color:c.Ij,draw_image:c.Ej,draw_image_mesh:c.Fj,draw_image_mesh_instanced:c.Gj},rive_net_v1:(null===f||"rive_net_v1"===f)&&{fetch:(z,x,r)=>{const y=
m();let u=0;try{return u=g(z,x),c.hj(u,x,r)}finally{l(u,x),p(y)}},fetch_cancel:c.ij,body_read:c.ej,body_take:(z,x,r)=>{const y=m();let u=0;try{u=d(x,r);const C=c.fj(z,u,r);v(u,x,C>>>0<=r?C>>>0:0);return C}finally{l(u,r),p(y)}},body_blob:c.cj,body_unwait:c.gj,body_cancel:c.dj},rive_file_v1:(null===f||"rive_file_v1"===f)&&{decode:(z,x,r,y)=>{const u=m();let C=0,I=0;try{C=g(z,x);I=g(r,4*y);const R=c.Eg(C,x,I,y);v(I,r,4*y);return R}finally{l(I,4*y),l(C,x),p(u)}},decode_blob:(z,x,r)=>{const y=m();let u=
0;try{u=g(x,4*r);const C=c.Gg(z,u,r);v(u,x,4*r);return C}finally{l(u,4*r),p(y)}},release:c.Ug,artboard_count:c.wg,artboard_name:(z,x,r,y)=>{const u=m();let C=0;try{C=g(r,y);const I=c.xg(z,x,C,y);v(C,r,y);return I}finally{l(C,y),p(u)}},bindable:(z,x,r,y)=>{const u=m();let C=0;try{return C=g(x,r),c.yg(z,C,r,y)}finally{l(C,r),p(u)}},bindable_release:c.Dg,bindable_name:(z,x,r)=>{const y=m();let u=0;try{u=g(x,r);const C=c.Cg(z,u,r);v(u,x,r);return C}finally{l(u,r),p(y)}},bindable_data:c.zg,host_bindable:(z,
x,r,y)=>{const u=m();let C=0;try{return C=g(x,r),c.Ig(z,C,r,y)}finally{l(C,r),p(u)}},bindable_equal:c.Ag,bindable_identity:c.Bg,artboard:(z,x,r,y)=>{const u=m();let C=0;try{return C=g(x,r),c.vg(z,C,r,y)}finally{l(C,r),p(u)}},decode_apart:(z,x,r,y,u,C)=>{const I=m();let R=0,W=0;try{R=g(z,x);W=g(u,4*C);const oa=c.Fg(R,x,r,y,W,C);v(W,u,4*C);return oa}finally{l(W,4*C),l(R,x),p(I)}},decode_blob_apart:(z,x,r,y,u)=>{const C=m();let I=0;try{I=g(y,4*u);const R=c.Hg(z,x,r,I,u);v(I,y,4*u);return R}finally{l(I,
4*u),p(C)}},loaded:c.Tg,isolation:c.Jg,lane:c.Kg,lane_isolation:c.Ng,lane_stoppable:c.Sg,lane_busy_ms:c.Lg,lane_frames:c.Mg,lane_stop_after_ms:c.Rg,lane_set_stop_after_ms:c.Qg,lane_patience_ms:c.Og,lane_set_patience_ms:c.Pg},rive_lanes_v1:(null===f||"rive_lanes_v1"===f)&&{start:(z,x,r,y,u,C)=>{const I=m();let R=0,W=0;try{return R=g(r,y),W=g(u,4*C),c.Hi(z,x,R,y,W,C)}finally{l(W,4*C),l(R,y),p(I)}},state:c.Ii,failed:(z,x,r)=>{const y=m();let u=0;try{u=d(x,r);const C=c.Ei(z,u,r);v(u,x,C>>>0<=r?C>>>0:
0);return C}finally{l(u,r),p(y)}},stop:c.Ji,release:c.Fi,result:c.Gi,watch:c.Mi,wait:c.Ki,cancel_wait:c.Di,wait_within:c.Li},rive_jobs_v1:(null===f||"rive_jobs_v1"===f)&&{threads:c.Ci,join:c.Ai,join_any:(z,x,r)=>{const y=m();let u=0;try{return u=g(z,4*x),c.Bi(u,x,r)}finally{l(u,4*x),p(y)}}},rive_parallel_v1:(null===f||"rive_parallel_v1"===f)&&{size:c.vj,run:c.uj,waiting:()=>{}},rive_shared_v1:(null===f||"rive_shared_v1"===f)&&{region_create:c.ik,region_size:c.mk,region_lock:c.jk,region_unlock:c.nk,
region_read:(z,x,r,y)=>{const u=m();let C=0;try{C=d(r,y);const I=c.lk(z,x,C,y);v(C,r,0!==I?y:0);return I}finally{l(C,y),p(u)}},region_write:(z,x,r,y)=>{const u=m();let C=0;try{return C=g(r,y),c.pk(z,x,C,y)}finally{l(C,y),p(u)}},region_poisoned:c.kk,atomic_load:c.ck,atomic_store:c.dk,atomic_add:c.ak,atomic_cas:c.bk,ring_create:c.sk,ring_write:(z,x,r,y,u)=>{const C=m();let I=0,R=0;try{return I=g(x,r),R=g(y,4*u),c.xk(z,I,r,R,u)}finally{l(R,4*u),l(I,r),p(C)}},ring_read:(z,x,r)=>{const y=m();let u=0;try{u=
d(x,r);const C=c.uk(z,u,r);z=C-1;v(u,x,z>>>0<=r?z>>>0:0);return C}finally{l(u,r),p(y)}},ring_drop:c.tk,ring_used:c.wk,ring_signal:c.vk,snapshot_create:c.Bk,snapshot_publish:(z,x,r,y,u)=>{const C=m();let I=0,R=0;try{return I=g(x,r),R=g(y,4*u),c.Ck(z,I,r,R,u)}finally{l(R,4*u),l(I,r),p(C)}},snapshot_read:(z,x,r)=>{const y=m();let u=0;try{u=d(x,r);const C=c.Dk(z,u,r);z=C-1;v(u,x,z>>>0<=r?z>>>0:0);return C}finally{l(u,r),p(y)}},snapshot_seq:c.Ek,read_done:c.hk,signal_create:c.yk,signal_notify:c.zk,signal_seq:c.Ak,
blob_create:(z,x)=>{const r=m();let y=0;try{return y=g(z,x),c.ek(y,x)}finally{l(y,x),p(r)}},blob_size:c.gk,blob_read:(z,x,r,y)=>{const u=m();let C=0;try{C=d(r,y);const I=c.fk(z,x,C,y);v(C,r,I>>>0<=y?I>>>0:0);return I}finally{l(C,y),p(u)}},retain:c.rk,release:c.qk}}}function k(q,a,f=null){const c=a.Fa??{i:!1},m=()=>{const h=Error(a.j);a.j=null;throw h;},p=()=>{throw Error("librive faulted in a nested script call");},t=()=>{throw Error("script VM was released");};return{Uj:(null===f||"rive_rt_v1"===
f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(0)),Vj:(null===f||"rive_rt_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(1)),Oj:(null===f||"rive_rt_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(2)),Sj:(null===f||"rive_rt_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=
g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(3)),Pj:(null===f||"rive_rt_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(4)),Rj:(null===f||"rive_rt_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(5)),Qj:(null===f||"rive_rt_v1"===f)&&(h=>()=>{0===a.g&&t();c.i&&c.l++;try{h(a.g)}catch(d){var b=d;a.h=!0;throw b;}a.h&&p();null!==a.j&&m()})(q(6)),Wj:(null===
f||"rive_rt_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(7)),Tj:(null===f||"rive_rt_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(8)),Xj:(null===f||"rive_rt_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(9)),Nj:(null===f||"rive_rt_v1"===f)&&
(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(10)),$f:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(11)),Uf:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(12)),yf:(null===f||"rive_data_v1"===f)&&(h=>(b,
d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(13)),zf:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(14)),kf:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(15)),nf:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===
a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(16)),qf:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(17)),pf:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(18)),lf:(null===f||"rive_data_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,
b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(19)),mf:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(20)),Af:(null===f||"rive_data_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(21)),Of:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,
l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(22)),pg:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(23)),ng:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(24)),eg:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=
v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(25)),qg:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(26)),sg:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(27)),fg:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=
v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(28)),tg:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(29)),og:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;let H;try{H=h(a.g,b,d,g,l,v)}catch(O){throw b=O,a.h=!0,b;}a.h&&p();null!==a.j&&m();return H})(q(30)),lg:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=
v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(31)),rg:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(32)),hg:(null===f||"rive_data_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(33)),jg:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&
p();null!==a.j&&m();return d})(q(34)),ag:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(35)),mg:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(36)),gg:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();
null!==a.j&&m();return l})(q(37)),kg:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(38)),ig:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(39)),dg:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&
p();null!==a.j&&m();return l})(q(40)),cg:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(41)),Bf:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(42)),Cf:(null===f||"rive_data_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&
m()})(q(43)),vf:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(44)),xf:(null===f||"rive_data_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(45)),wf:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(46)),bf:(null===f||"rive_data_v1"===f)&&(h=>
b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(47)),$e:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(48)),cf:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(49)),af:(null===f||"rive_data_v1"===f)&&(h=>
(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(50)),ef:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(51)),Ze:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(52)),df:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,
b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(53)),Ye:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(54)),We:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(55)),Xe:(null===f||"rive_data_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&
p();null!==a.j&&m()})(q(56)),sf:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(57)),tf:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(58)),uf:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();
return l})(q(59)),Tf:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(60)),Rf:(null===f||"rive_data_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(61)),Sf:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(62)),Yf:(null===f||
"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(63)),Gf:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(64)),If:(null===f||"rive_data_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(65)),Hf:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;
let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(66)),Mf:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(67)),Df:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(68)),Nf:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=
l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(69)),Ff:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(70)),Jf:(null===f||"rive_data_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(71)),Lf:(null===f||"rive_data_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(72)),Kf:(null===
f||"rive_data_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(73)),Ef:(null===f||"rive_data_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(74)),bg:(null===f||"rive_data_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(75)),hf:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&
t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(76)),jf:(null===f||"rive_data_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(77)),Pf:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(78)),Qf:(null===f||"rive_data_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=
g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(79)),ff:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(80)),gf:(null===f||"rive_data_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(81)),Wf:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&
m();return l})(q(82)),Vf:(null===f||"rive_data_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(83)),Xf:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(84)),ug:(null===f||"rive_data_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(85)),Zf:(null===f||"rive_data_v1"===
f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(86)),rf:(null===f||"rive_data_v1"===f)&&(h=>(b,d,g,l,v,H)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l,v,H)}catch(O){throw b=O,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(87)),Rd:(null===f||"rive_artboard_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(88)),$c:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;
try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(89)),hd:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(90)),ud:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(91)),gd:(null===f||"rive_artboard_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,
b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(92)),Xd:(null===f||"rive_artboard_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(93)),rd:(null===f||"rive_artboard_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(94)),Vd:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=
g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(95)),Ud:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(96)),pd:(null===f||"rive_artboard_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(97)),Td:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&
m()})(q(98)),fd:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(99)),Pd:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;let H;try{H=h(a.g,b,d,g,l,v)}catch(O){throw b=O,a.h=!0,b;}a.h&&p();null!==a.j&&m();return H})(q(100)),Sd:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g,l,v,H,O,z,x)=>{0===a.g&&t();c.i&&c.l++;let r;try{r=h(a.g,b,d,g,l,v,H,O,z,x)}catch(y){throw b=y,a.h=
!0,b;}a.h&&p();null!==a.j&&m();return r})(q(101)),qd:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(102)),vd:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;let H;try{H=h(a.g,b,d,g,l,v)}catch(O){throw b=O,a.h=!0,b;}a.h&&p();null!==a.j&&m();return H})(q(103)),Wd:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,
b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(104)),wd:(null===f||"rive_artboard_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(105)),ad:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(106)),dd:(null===f||"rive_artboard_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,
b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(107)),cd:(null===f||"rive_artboard_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(108)),bd:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(109)),ed:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=
l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(110)),Zc:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g,l,v,H,O,z)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l,v,H,O,z)}catch(x){throw b=x,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(111)),xd:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(112)),Kd:(null===f||"rive_artboard_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=
d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(113)),Nd:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(114)),Ld:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(115)),Od:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==
a.j&&m()})(q(116)),Md:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(117)),Bd:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(118)),Id:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(119)),
Hd:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(120)),Fd:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(121)),Ad:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&
m();return l})(q(122)),Gd:(null===f||"rive_artboard_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(123)),Qd:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(124)),kd:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&
m()})(q(125)),jd:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(126)),ld:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(127)),od:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(128)),
nd:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(129)),md:(null===f||"rive_artboard_v1"===f)&&(h=>void 0===h?n("rive_artboard_v1","drawable_properties"):(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(130)),Jd:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,
b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(131)),Dd:(null===f||"rive_artboard_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(132)),sd:(null===f||"rive_artboard_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(133)),td:(null===f||"rive_artboard_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=
g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(134)),Ed:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(135)),Cd:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(136)),yd:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=
l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(137)),zd:(null===f||"rive_artboard_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(138)),re:(null===f||"rive_audio_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(139)),ue:(null===f||"rive_audio_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==
a.j&&m()})(q(140)),te:(null===f||"rive_audio_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(141)),ve:(null===f||"rive_audio_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(142)),se:(null===f||"rive_audio_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(143)),
we:(null===f||"rive_audio_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(144)),xe:(null===f||"rive_audio_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;let H;try{H=h(a.g,b,d,g,l,v)}catch(O){throw b=O,a.h=!0,b;}a.h&&p();null!==a.j&&m();return H})(q(145)),Be:(null===f||"rive_audio_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(146)),
Ee:(null===f||"rive_audio_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(147)),ye:(null===f||"rive_audio_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(148)),Ce:(null===f||"rive_audio_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(149)),De:(null===f||"rive_audio_v1"===
f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(150)),Fe:(null===f||"rive_audio_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(151)),ze:(null===f||"rive_audio_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(152)),Ae:(null===f||"rive_audio_v1"===f)&&(h=>b=>{0===a.g&&
t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(153)),Yd:(null===f||"rive_audio_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(154)),$d:(null===f||"rive_audio_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(155)),be:(null===f||"rive_audio_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=
h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(156)),Zd:(null===f||"rive_audio_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(157)),ae:(null===f||"rive_audio_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(158)),Ge:(null===f||"rive_audio_v1"===f)&&(h=>()=>{0===a.g&&t();c.i&&c.l++;try{var b=h(a.g)}catch(d){throw b=
d,a.h=!0,b;}a.h&&p();null!==a.j&&m();return b})(q(159)),He:(null===f||"rive_audio_v1"===f)&&(h=>()=>{0===a.g&&t();c.i&&c.l++;try{var b=h(a.g)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m();return b})(q(160)),ee:(null===f||"rive_audio_v1"===f)&&(h=>()=>{0===a.g&&t();c.i&&c.l++;try{var b=h(a.g)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m();return b})(q(161)),de:(null===f||"rive_audio_v1"===f)&&(h=>()=>{0===a.g&&t();c.i&&c.l++;try{var b=h(a.g)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==
a.j&&m();return b})(q(162)),ce:(null===f||"rive_audio_v1"===f)&&(h=>()=>{0===a.g&&t();c.i&&c.l++;try{var b=h(a.g)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m();return b})(q(163)),ie:(null===f||"rive_audio_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(164)),he:(null===f||"rive_audio_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(165)),ge:(null===f||"rive_audio_v1"===
f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(166)),je:(null===f||"rive_audio_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(167)),ne:(null===f||"rive_audio_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(168)),ke:(null===f||"rive_audio_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,
d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(169)),le:(null===f||"rive_audio_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(170)),fe:(null===f||"rive_audio_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(171)),oe:(null===f||"rive_audio_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=
g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(172)),pe:(null===f||"rive_audio_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(173)),qe:(null===f||"rive_audio_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(174)),me:(null===f||"rive_audio_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&
p();null!==a.j&&m()})(q(175)),yj:(null===f||"rive_path_v1"===f)&&(h=>()=>{0===a.g&&t();c.i&&c.l++;try{var b=h(a.g)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m();return b})(q(176)),Bj:(null===f||"rive_path_v1"===f)&&(h=>(b,d,g,l,v,H)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l,v,H)}catch(O){throw b=O,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(177)),Aj:(null===f||"rive_path_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(178)),wj:(null===
f||"rive_path_v1"===f)&&(h=>(b,d,g,l,v,H,O,z)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l,v,H,O,z)}catch(x){throw b=x,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(179)),Cj:(null===f||"rive_path_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(180)),zj:(null===f||"rive_path_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(181)),
xj:(null===f||"rive_path_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(182)),Vi:(null===f||"rive_measure_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(183)),Qi:(null===f||"rive_measure_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(184)),
Pi:(null===f||"rive_measure_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(185)),Ui:(null===f||"rive_measure_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(186)),Ti:(null===f||"rive_measure_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(187)),Wi:(null===
f||"rive_measure_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(188)),Yi:(null===f||"rive_measure_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l,v)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(189)),Ri:(null===f||"rive_measure_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(190)),Si:(null===
f||"rive_measure_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;let H;try{H=h(a.g,b,d,g,l,v)}catch(O){throw b=O,a.h=!0,b;}a.h&&p();null!==a.j&&m();return H})(q(191)),Xi:(null===f||"rive_measure_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(192)),oj:(null===f||"rive_paint_v1"===f)&&(h=>()=>{0===a.g&&t();c.i&&c.l++;try{var b=h(a.g)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m();return b})(q(193)),pj:(null===f||"rive_paint_v1"===
f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(194)),sj:(null===f||"rive_paint_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(195)),lj:(null===f||"rive_paint_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(196)),tj:(null===f||"rive_paint_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=
g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(197)),nj:(null===f||"rive_paint_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(198)),kj:(null===f||"rive_paint_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(199)),jj:(null===f||"rive_paint_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(200)),mj:(null===
f||"rive_paint_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(201)),qj:(null===f||"rive_paint_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(202)),rj:(null===f||"rive_paint_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(203)),Re:(null===f||"rive_canvas_v1"===f)&&(h=>(b,d)=>{0===a.g&&
t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(204)),Se:(null===f||"rive_canvas_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(205)),Ue:(null===f||"rive_canvas_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(206)),Pe:(null===f||"rive_canvas_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=
h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(207)),Te:(null===f||"rive_canvas_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(208)),Qe:(null===f||"rive_canvas_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(209)),Ne:(null===f||"rive_canvas_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=
h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(210)),Oe:(null===f||"rive_canvas_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(211)),Jh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(212)),Bh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=
l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(213)),Ch:(null===f||"rive_gpu_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(214)),zh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(215)),Ah:(null===f||"rive_gpu_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==
a.j&&m();return d})(q(216)),Dh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;let H;try{H=h(a.g,b,d,g,l,v)}catch(O){throw b=O,a.h=!0,b;}a.h&&p();null!==a.j&&m();return H})(q(217)),ii:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(218)),Lh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,
b;}a.h&&p();null!==a.j&&m();return v})(q(219)),Uh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(220)),Xh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(221)),Th:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(222)),
Rh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l,v)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(223)),Yh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l,v,H,O)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l,v,H,O)}catch(z){throw b=z,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(224)),Vh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l,v)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(225)),Wh:(null===
f||"rive_gpu_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(226)),Sh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l,v)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(227)),Mh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l,v)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(228)),Nh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,
d,g,l,v,H)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l,v,H)}catch(O){throw b=O,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(229)),Ph:(null===f||"rive_gpu_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(230)),Qh:(null===f||"rive_gpu_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(231)),Kh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,
d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(232)),th:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;let H;try{H=h(a.g,b,d,g,l,v)}catch(O){throw b=O,a.h=!0,b;}a.h&&p();null!==a.j&&m();return H})(q(233)),xh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(234)),yh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,
d,g,l,v)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(235)),uh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;let H;try{H=h(a.g,b,d,g,l,v)}catch(O){throw b=O,a.h=!0,b;}a.h&&p();null!==a.j&&m();return H})(q(236)),wh:(null===f||"rive_gpu_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(237)),mi:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=
l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(238)),oi:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l,v)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(239)),ni:(null===f||"rive_gpu_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(240)),ai:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&
m();return g})(q(241)),bi:(null===f||"rive_gpu_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(242)),pi:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(243)),ri:(null===f||"rive_gpu_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(244)),hi:(null===f||"rive_gpu_v1"===
f)&&(h=>()=>{0===a.g&&t();c.i&&c.l++;try{var b=h(a.g)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m();return b})(q(245)),ci:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;let H;try{H=h(a.g,b,d,g,l,v)}catch(O){throw b=O,a.h=!0,b;}a.h&&p();null!==a.j&&m();return H})(q(246)),di:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(247)),ei:(null===f||"rive_gpu_v1"===
f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(248)),fi:(null===f||"rive_gpu_v1"===f)&&(h=>void 0===h?n("rive_gpu_v1","shader_module_from_rstb"):(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(249)),gi:(null===f||"rive_gpu_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&
m()})(q(250)),nh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(251)),oh:(null===f||"rive_gpu_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(252)),lh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(253)),
mh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;let H;try{H=h(a.g,b,d,g,l,v)}catch(O){throw b=O,a.h=!0,b;}a.h&&p();null!==a.j&&m();return H})(q(254)),kh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l,v,H,O)=>{0===a.g&&t();c.i&&c.l++;let z;try{z=h(a.g,b,d,g,l,v,H,O)}catch(x){throw b=x,a.h=!0,b;}a.h&&p();null!==a.j&&m();return z})(q(255)),ph:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l,v,H,O)=>{0===a.g&&t();c.i&&c.l++;let z;try{z=h(a.g,b,d,g,l,v,H,O)}catch(x){throw b=x,a.h=!0,
b;}a.h&&p();null!==a.j&&m();return z})(q(256)),rh:(null===f||"rive_gpu_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(257)),Zh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(258)),$h:(null===f||"rive_gpu_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(259)),
jh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(260)),qh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(261)),Ih:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l,v,H,O)=>{0===a.g&&t();c.i&&c.l++;let z;try{z=h(a.g,b,d,g,l,v,H,O)}catch(x){throw b=x,a.h=!0,b;}a.h&&p();null!==
a.j&&m();return z})(q(262)),Eh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(263)),Hh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(264)),Fh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(265)),Oh:(null===
f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(266)),Gh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(267)),ki:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(268)),li:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,
l)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(269)),sh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l,v)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(270)),vh:(null===f||"rive_gpu_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(271)),Oi:(null===f||"rive_mat4_v1"===f)&&(h=>(b,d,g,l,v,H)=>{0===
a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l,v,H)}catch(O){throw b=O,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(272)),Ni:(null===f||"rive_mat4_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(273)),Ke:(null===f||"rive_buffer_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(274)),Me:(null===f||"rive_buffer_v1"===f)&&(h=>(b,d,
g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(275)),Le:(null===f||"rive_buffer_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(276)),Zi:(null===f||"rive_mesh_instances_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(277)),aj:(null===f||"rive_mesh_instances_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&
c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(278)),bj:(null===f||"rive_mesh_instances_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(279)),$i:(null===f||"rive_mesh_instances_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(280)),Ie:(null===f||"rive_blob_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;let H;try{H=h(a.g,
b,d,g,l,v)}catch(O){throw b=O,a.h=!0,b;}a.h&&p();null!==a.j&&m();return H})(q(281)),Je:(null===f||"rive_blob_v1"===f)&&(h=>(b,d,g,l,v,H)=>{0===a.g&&t();c.i&&c.l++;let O;try{O=h(a.g,b,d,g,l,v,H)}catch(z){throw b=z,a.h=!0,b;}a.h&&p();null!==a.j&&m();return O})(q(282)),ui:(null===f||"rive_image_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(283)),zi:(null===f||"rive_image_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&
c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(284)),wi:(null===f||"rive_image_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(285)),yi:(null===f||"rive_image_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(286)),si:(null===f||"rive_image_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,
d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(287)),ti:(null===f||"rive_image_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(288)),xi:(null===f||"rive_image_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(289)),vi:(null===f||"rive_image_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=
H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(290)),$g:(null===f||"rive_font_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(291)),Yg:(null===f||"rive_font_v1"===f)&&(h=>void 0===h?n("rive_font_v1","decode"):(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(292)),gh:(null===f||"rive_font_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,
b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(293)),fh:(null===f||"rive_font_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(294)),hh:(null===f||"rive_font_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(295)),eh:(null===f||"rive_font_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&
p();null!==a.j&&m();return d})(q(296)),Wg:(null===f||"rive_font_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(297)),Vg:(null===f||"rive_font_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(298)),Xg:(null===f||"rive_font_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&
m();return g})(q(299)),Zg:(null===f||"rive_font_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(300)),dh:(null===f||"rive_font_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(301)),ih:(null===f||"rive_font_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;let H;try{H=h(a.g,b,d,g,l,v)}catch(O){throw b=O,a.h=!0,b;}a.h&&
p();null!==a.j&&m();return H})(q(302)),bh:(null===f||"rive_font_v1"===f)&&(h=>void 0===h?n("rive_font_v1","glyph_verbs"):(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(303)),ah:(null===f||"rive_font_v1"===f)&&(h=>void 0===h?n("rive_font_v1","glyph_points"):(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(304)),Rk:(null===f||"rive_text_v1"===
f)&&(h=>void 0===h?n("rive_text_v1","new"):()=>{0===a.g&&t();c.i&&c.l++;try{var b=h(a.g)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m();return b})(q(305)),Sk:(null===f||"rive_text_v1"===f)&&(h=>void 0===h?n("rive_text_v1","release"):b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(306)),Gk:(null===f||"rive_text_v1"===f)&&(h=>void 0===h?n("rive_text_v1","append"):(b,d,g,l,v,H,O,z,x)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l,v,H,O,z,x)}catch(r){throw b=
r,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(307)),Vk:(null===f||"rive_text_v1"===f)&&(h=>void 0===h?n("rive_text_v1","set_marks"):(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(308)),Jk:(null===f||"rive_text_v1"===f)&&(h=>void 0===h?n("rive_text_v1","clear"):b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(309)),Ok:(null===f||"rive_text_v1"===f)&&(h=>void 0===h?n("rive_text_v1","layout"):
(b,d,g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(310)),Kk:(null===f||"rive_text_v1"===f)&&(h=>void 0===h?n("rive_text_v1","draw"):(b,d,g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(311)),Lk:(null===f||"rive_text_v1"===f)&&(h=>void 0===h?n("rive_text_v1","draw_lines"):(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l,v)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(312)),
Hk:(null===f||"rive_text_v1"===f)&&(h=>void 0===h?n("rive_text_v1","bounds"):(b,d,g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(313)),Pk:(null===f||"rive_text_v1"===f)&&(h=>void 0===h?n("rive_text_v1","length"):b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(314)),Qk:(null===f||"rive_text_v1"===f)&&(h=>void 0===h?n("rive_text_v1","lines"):(b,d,g)=>{0===a.g&&t();c.i&&c.l++;
let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(315)),Tk:(null===f||"rive_text_v1"===f)&&(h=>void 0===h?n("rive_text_v1","runs"):(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(316)),Mk:(null===f||"rive_text_v1"===f)&&(h=>void 0===h?n("rive_text_v1","glyphs"):(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(317)),
Nk:(null===f||"rive_text_v1"===f)&&(h=>void 0===h?n("rive_text_v1","hit_test"):(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(318)),Ik:(null===f||"rive_text_v1"===f)&&(h=>void 0===h?n("rive_text_v1","caret"):(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(319)),Uk:(null===f||"rive_text_v1"===f)&&(h=>void 0===h?n("rive_text_v1","selection_rects"):
(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;let H;try{H=h(a.g,b,d,g,l,v)}catch(O){throw b=O,a.h=!0,b;}a.h&&p();null!==a.j&&m();return H})(q(320)),Yj:(null===f||"rive_shader_v1"===f)&&(h=>(b,d,g,l,v,H,O)=>{0===a.g&&t();c.i&&c.l++;let z;try{z=h(a.g,b,d,g,l,v,H,O)}catch(x){throw b=x,a.h=!0,b;}a.h&&p();null!==a.j&&m();return z})(q(321)),Zj:(null===f||"rive_shader_v1"===f)&&(h=>(b,d,g,l,v,H)=>{0===a.g&&t();c.i&&c.l++;let O;try{O=h(a.g,b,d,g,l,v,H)}catch(z){throw b=z,a.h=!0,b;}a.h&&p();null!==a.j&&m();return O})(q(322)),
$j:(null===f||"rive_shader_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(323)),Fk:(null===f||"rive_test_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(324)),Yk:(null===f||"rive_transition_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(325)),$k:(null===f||"rive_transition_v1"===
f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(326)),Zk:(null===f||"rive_transition_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(327)),Xk:(null===f||"rive_transition_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(328)),Lj:(null===f||"rive_renderer_v1"===f)&&
(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(329)),Kj:(null===f||"rive_renderer_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(330)),Mj:(null===f||"rive_renderer_v1"===f)&&(h=>(b,d,g,l,v,H,O)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l,v,H,O)}catch(z){throw b=z,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(331)),Hj:(null===f||"rive_renderer_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&
c.l++;try{h(a.g,b,d,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(332)),Dj:(null===f||"rive_renderer_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(333)),Jj:(null===f||"rive_renderer_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(334)),Ij:(null===f||"rive_renderer_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=
l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(335)),Ej:(null===f||"rive_renderer_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l,v)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(336)),Fj:(null===f||"rive_renderer_v1"===f)&&(h=>(b,d,g,l,v,H,O,z)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l,v,H,O,z)}catch(x){throw b=x,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(337)),Gj:(null===f||"rive_renderer_v1"===f)&&(h=>(b,d,g,l,v,H,O)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l,v,H,O)}catch(z){throw b=
z,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(338)),hj:(null===f||"rive_net_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(339)),ij:(null===f||"rive_net_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(340)),ej:(null===f||"rive_net_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();
return d})(q(341)),fj:(null===f||"rive_net_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(342)),cj:(null===f||"rive_net_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(343)),gj:(null===f||"rive_net_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(344)),dj:(null===
f||"rive_net_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(345)),Eg:(null===f||"rive_file_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(346)),Gg:(null===f||"rive_file_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(347)),Ug:(null===f||"rive_file_v1"===
f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(348)),wg:(null===f||"rive_file_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(349)),xg:(null===f||"rive_file_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(350)),yg:(null===f||"rive_file_v1"===f)&&(h=>(b,d,g,l)=>{0===
a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(351)),Dg:(null===f||"rive_file_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(352)),Cg:(null===f||"rive_file_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(353)),zg:(null===f||"rive_file_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;
let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(354)),Ig:(null===f||"rive_file_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(355)),Ag:(null===f||"rive_file_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(356)),Bg:(null===f||"rive_file_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;
let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(357)),vg:(null===f||"rive_file_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(358)),Fg:(null===f||"rive_file_v1"===f)&&(h=>(b,d,g,l,v,H)=>{0===a.g&&t();c.i&&c.l++;let O;try{O=h(a.g,b,d,g,l,v,H)}catch(z){throw b=z,a.h=!0,b;}a.h&&p();null!==a.j&&m();return O})(q(359)),Hg:(null===f||"rive_file_v1"===f)&&(h=>(b,d,g,l,v)=>
{0===a.g&&t();c.i&&c.l++;let H;try{H=h(a.g,b,d,g,l,v)}catch(O){throw b=O,a.h=!0,b;}a.h&&p();null!==a.j&&m();return H})(q(360)),Tg:(null===f||"rive_file_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(361)),Jg:(null===f||"rive_file_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(362)),Kg:(null===f||"rive_file_v1"===f)&&(h=>b=>{0===a.g&&
t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(363)),Ng:(null===f||"rive_file_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(364)),Sg:(null===f||"rive_file_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(365)),Lg:(null===f||"rive_file_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;
try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(366)),Mg:(null===f||"rive_file_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(367)),Rg:(null===f||"rive_file_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(368)),Qg:(null===f||"rive_file_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=
g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(369)),Og:(null===f||"rive_file_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(370)),Pg:(null===f||"rive_file_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(371)),Hi:(null===f||"rive_lanes_v1"===f)&&(h=>(b,d,g,l,v,H)=>{0===a.g&&t();c.i&&c.l++;let O;try{O=h(a.g,b,d,g,l,v,H)}catch(z){throw b=z,a.h=!0,b;}a.h&&
p();null!==a.j&&m();return O})(q(372)),Ii:(null===f||"rive_lanes_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(373)),Ei:(null===f||"rive_lanes_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(374)),Ji:(null===f||"rive_lanes_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&
m()})(q(375)),Fi:(null===f||"rive_lanes_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(376)),Gi:(null===f||"rive_lanes_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(377)),Mi:(null===f||"rive_lanes_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(378)),Ki:(null===
f||"rive_lanes_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(379)),Di:(null===f||"rive_lanes_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(380)),Li:(null===f||"rive_lanes_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(381)),Ci:(null===f||"rive_jobs_v1"===
f)&&(h=>()=>{0===a.g&&t();c.i&&c.l++;try{var b=h(a.g)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m();return b})(q(382)),Ai:(null===f||"rive_jobs_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(383)),Bi:(null===f||"rive_jobs_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(384)),vj:(null===f||"rive_parallel_v1"===f)&&
(h=>()=>{0===a.g&&t();c.i&&c.l++;try{var b=h(a.g)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m();return b})(q(385)),uj:(null===f||"rive_parallel_v1"===f)&&(h=>void 0===h?n("rive_parallel_v1","run"):b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(386)),ik:(null===f||"rive_shared_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(387)),mk:(null===
f||"rive_shared_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(388)),jk:(null===f||"rive_shared_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(389)),nk:(null===f||"rive_shared_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(390)),lk:(null===f||"rive_shared_v1"===f)&&
(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(391)),pk:(null===f||"rive_shared_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(392)),kk:(null===f||"rive_shared_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(393)),ck:(null===f||"rive_shared_v1"===
f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(394)),dk:(null===f||"rive_shared_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(395)),ak:(null===f||"rive_shared_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(396)),bk:(null===f||"rive_shared_v1"===
f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(397)),sk:(null===f||"rive_shared_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(398)),xk:(null===f||"rive_shared_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;let H;try{H=h(a.g,b,d,g,l,v)}catch(O){throw b=O,a.h=!0,b;}a.h&&p();null!==a.j&&m();return H})(q(399)),uk:(null===f||
"rive_shared_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(400)),tk:(null===f||"rive_shared_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(401)),wk:(null===f||"rive_shared_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(402)),vk:(null===
f||"rive_shared_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(403)),Bk:(null===f||"rive_shared_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(404)),Ck:(null===f||"rive_shared_v1"===f)&&(h=>(b,d,g,l,v)=>{0===a.g&&t();c.i&&c.l++;let H;try{H=h(a.g,b,d,g,l,v)}catch(O){throw b=O,a.h=!0,b;}a.h&&p();null!==a.j&&m();return H})(q(405)),
Dk:(null===f||"rive_shared_v1"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;let l;try{l=h(a.g,b,d,g)}catch(v){throw b=v,a.h=!0,b;}a.h&&p();null!==a.j&&m();return l})(q(406)),Ek:(null===f||"rive_shared_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(407)),hk:(null===f||"rive_shared_v1"===f)&&(h=>()=>{0===a.g&&t();c.i&&c.l++;try{h(a.g)}catch(d){var b=d;a.h=!0;throw b;}a.h&&p();null!==a.j&&m()})(q(408)),yk:(null===f||"rive_shared_v1"===
f)&&(h=>()=>{0===a.g&&t();c.i&&c.l++;try{var b=h(a.g)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m();return b})(q(409)),zk:(null===f||"rive_shared_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(410)),Ak:(null===f||"rive_shared_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(411)),ek:(null===f||"rive_shared_v1"===f)&&(h=>(b,d)=>{0===a.g&&t();c.i&&
c.l++;let g;try{g=h(a.g,b,d)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m();return g})(q(412)),gk:(null===f||"rive_shared_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(413)),fk:(null===f||"rive_shared_v1"===f)&&(h=>(b,d,g,l)=>{0===a.g&&t();c.i&&c.l++;let v;try{v=h(a.g,b,d,g,l)}catch(H){throw b=H,a.h=!0,b;}a.h&&p();null!==a.j&&m();return v})(q(414)),rk:(null===f||"rive_shared_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&
c.l++;let d;try{d=h(a.g,b)}catch(g){throw b=g,a.h=!0,b;}a.h&&p();null!==a.j&&m();return d})(q(415)),qk:(null===f||"rive_shared_v1"===f)&&(h=>b=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b)}catch(d){throw b=d,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(416)),Ve:(null===f||"env"===f)&&(h=>(b,d,g)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g)}catch(l){throw b=l,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(417)),Wk:(null===f||"env"===f)&&(h=>(b,d,g,l,v,H,O,z)=>{0===a.g&&t();c.i&&c.l++;try{h(a.g,b,d,g,l,v,H,O,z)}catch(x){throw b=
x,a.h=!0,b;}a.h&&p();null!==a.j&&m()})(q(418))}}function n(q,a){return()=>{throw Error("failed to call unlinked import function "+q+"."+a);}}function w(q,a,f){if(a+f>q.byteLength)throw Error("out of bounds memory access");}function B(q,a){a>>>=0;if(4>a)return 0;w(q,a,0);const f=(new DataView(q)).getUint32(a-4,!0);w(q,a,f);return f}function D(q,a,f){a>>>=0;f>>>=0;w(q,a,f);if("undefined"!==typeof TextDecoder)return(new TextDecoder("utf-16le",{ignoreBOM:!0})).decode(new Uint8Array(q,a,f));q=0===a%2?
new Uint16Array(q,a,f>>1):new Uint16Array(q.slice(a,a+f-f%2));a="";for(f=0;f<q.length;f+=4096)a+=String.fromCharCode.apply(null,q.subarray(f,f+4096));return a}function G(q,a,f){let c=hd.get(f);void 0===c&&(c=new Map,hd.set(f,c));f=c.get(a);if(void 0===f){for(let m=0;32>m&&void 0===f;m++){const p=a+16+4*m>>>2;0===Atomics.compareExchange(q,p,0,1)&&(f={ja:p,ib:2+m})}f??={ja:-1,ib:34+Atomics.add(q,a+144>>>2,1)};c.set(a,f)}return f}function E(q,a,f,c,m=null,p=()=>{},t=0){a>>>=0;const h=f%4294967296,b=
Math.floor(f/4294967296);let d=null,g=null,l=null,v=null,H=null,O=null;const z=()=>{const L=q();L!==d&&(d=L,g=new Uint8Array(d),l=new Int32Array(d),v=new Uint32Array(d))};z();const x=G(l,a,t);null!==m&&Atomics.store(m,2,x.ib);const r=(L,Z)=>{const X=c().buffer;X!==H&&(H=X,O=new Uint8Array(X));return L+Z<=O.length?O:null},y=(L,Z,X,fa,sa)=>{for(let ka=0;ka<sa;ka++)L[Z+ka]=X[fa+ka]},u=L=>{for(null!==m&&Atomics.store(m,3,L);0!==Atomics.compareExchange(l,L>>>2,0,x.ib);)if(null!==m&&0!==Atomics.load(m,
5))throw Atomics.store(m,3,0),W(),Error("processor output ended");},C=L=>{Atomics.store(l,L>>>2,0);null!==m&&Atomics.store(m,3,0)};let I=0;const R=(L,Z)=>{z();L>>>=0;if(0===(L&2147483648))return 0;var X=(L&2147483647)>>>12,fa=Atomics.load(v,a+148+4*(X>>>10)>>>2);if(0===fa)return 0;X=fa+24*(X&1023);fa=X>>>2;if(0<=x.ja){if(Atomics.store(v,x.ja,X),fa=Atomics.load(v,fa),0===(fa&4096)||0!==((fa^L)&4095))return Atomics.store(v,x.ja,1),0}else for(;;){const sa=Atomics.load(v,fa);if(0===(sa&4096)||0!==((sa^
L)&4095))return 0;if(Atomics.compareExchange(v,fa,sa,sa+8192)===sa)break}I=X;L=Atomics.load(v,X+4>>>2);return v[L>>>2]!==Z||v[X+16>>>2]!==h||v[X+20>>>2]!==b?(W(),0):L},W=()=>{0!==I&&(0<=x.ja?Atomics.store(v,x.ja,1):Atomics.sub(v,I+0>>>2,8192),I=0)},oa=L=>{L=R(L,3);if(0!==L){4294967295===Atomics.add(v,L+24>>>2,1)&&Atomics.add(v,L+28>>>2,1);u(L+4);try{const Z=v[L+16>>>2],X=v[L+32>>>2]>>>2;for(let fa=0;fa<Z;fa++){const sa=v[X+fa]+0>>>2;Atomics.add(l,sa,1);Atomics.notify(l,sa)}}finally{C(L+4),W()}}},
Ca=(L,Z,X,fa,sa)=>{const ka=Math.min(sa,v[L+8>>>2]-Z);y(g,L+32+Z,X,fa,ka);y(g,L+32,X,fa+ka,sa-ka)},Cb=(L,Z,X,fa,sa)=>{var ka=v[L+8>>>2];Z%=ka;ka=Math.min(sa,ka-Z);y(X,fa,g,L+32+Z,ka);y(X,fa+ka,g,L+32,sa-ka)},ub=new Uint8Array(4),vb=new Uint32Array(ub.buffer),hb=()=>{p("a processor cannot pass shared objects through rings or snapshots, as the audio thread may not hold or give them back; pass them in Audio.start's argument");return 0},Xb=(L,Z,X,fa)=>{L=R(L,1);if(0===L)return 0;let sa=0,ka=0;u(L+4);
try{const Na=v[L+20>>>2];if(0===Na)return 0;const Ka=v[L+16>>>2];Cb(L,Ka,ub,0,4);ka=vb[0];if(0!==(ka&2147483648))return hb();if(null===Z){if(ka<=fa)return 0}else{if(0===X||ka>fa)return ka+1;Cb(L,Ka+4,Z,X,ka)}v[L+16>>>2]=(Ka+4+ka)%v[L+8>>>2];v[L+20>>>2]=Na-4-ka;sa=v[L+28>>>2]}finally{C(L+4),W()}oa(sa);return ka+1},ob=(L,Z,X)=>{L=R(L,0);if(0===L)return-1;try{Z>>>=0;var fa=0!==(Z&3)||Z+4>v[L+8>>>2]?-1:L+32+Z>>>2;return 0>fa?-1:X(fa)>>>0}finally{W()}};return{region_create:()=>0,region_size:L=>{L=R(L,
0);if(0===L)return 0;L=v[L+8>>>2];W();return L},region_lock:()=>0,region_unlock:()=>{},region_read:()=>0,region_write:()=>0,region_poisoned:L=>{L=R(L,0);if(0===L)return 0;L=0!==v[L+16>>>2]?1:0;W();return L},atomic_load:(L,Z)=>ob(L,Z,X=>Atomics.load(l,X)),atomic_store:(L,Z,X)=>ob(L,Z,fa=>{Atomics.store(l,fa,X|0);return 0}),atomic_add:(L,Z,X)=>ob(L,Z,fa=>Atomics.add(l,fa,X|0)),atomic_cas:(L,Z,X,fa)=>ob(L,Z,sa=>Atomics.compareExchange(l,sa,X|0,fa|0)),ring_create:()=>0,ring_write:(L,Z,X,fa,sa)=>{Z>>>=
0;X>>>=0;fa=r(Z,X);L=null!==fa?R(L,1):0;if(0===L)return 0;if(0!==sa)return W(),hb();sa=0;u(L+4);try{const ka=v[L+8>>>2];if(4+X>ka)return 2;const Na=v[L+20>>>2];if(Na+4+X>ka)return 0;const Ka=v[L+16>>>2];vb[0]=X;Ca(L,(Ka+Na)%ka,ub,0,4);Ca(L,(Ka+Na+4)%ka,fa,Z,X);v[L+20>>>2]=Na+4+X;sa=v[L+24>>>2]}finally{C(L+4),W()}oa(sa);return 1},ring_read:(L,Z,X)=>{Z>>>=0;X>>>=0;const fa=r(Z,X);return null!==fa?Xb(L,fa,Z,X):0},ring_drop:(L,Z)=>Xb(L,null,0,Z>>>0),ring_used:L=>{L=R(L,1);if(0===L)return 0;u(L+4);const Z=
v[L+20>>>2];C(L+4);W();return Z},ring_signal:(L,Z)=>{L=R(L,1);if(0===L)return 0;Z=v[L+(0!==Z?28:24)>>>2];W();return Z},snapshot_create:()=>0,snapshot_publish:(L,Z,X,fa,sa)=>{Z>>>=0;X>>>=0;fa=r(Z,X);L=null!==fa?R(L,2):0;if(0===L)return 0;try{const Na=v[L+8>>>2];if(0!==sa)return hb();if(X>Na)return 0;u(L+4);try{sa=L+16>>>2;var ka=Atomics.load(v,sa);const Ka=L+40>>>2;if(0!==((0!==ka?Atomics.load(v,Ka+ka-1):0)&2147483648))return hb();ka%=2;const db=(L+32>>>2)+ka,ib=Atomics.load(v,db)|1;Atomics.store(v,
db,ib);Atomics.load(v,db);y(g,L+48+ka*Na,fa,Z,X);Atomics.store(v,Ka+ka,X);Atomics.store(v,db,ib+1);Atomics.store(v,sa,ka+1);4294967295===Atomics.add(v,L+24>>>2,1)&&Atomics.add(v,L+28>>>2,1)}finally{C(L+4)}return 1}finally{W()}},snapshot_read:(L,Z,X)=>{Z>>>=0;X>>>=0;const fa=r(Z,X);L=null!==fa?R(L,2):0;if(0===L)return 0;try{for(;;){const ka=Atomics.load(v,L+16>>>2);if(0===ka)return 0;var sa=ka-1;const Na=(L+32>>>2)+sa,Ka=Atomics.load(v,Na);if(0!==(Ka&1))continue;const db=Atomics.load(v,(L+40>>>2)+
sa),ib=v[L+8>>>2];sa=L+48+sa*ib;const Yb=0!==(db&2147483648),Db=Math.min(db,ib);!Yb&&0!==Z&&Db<=X&&y(fa,Z,g,sa,Db);if(Atomics.compareExchange(v,Na,Ka,Ka)===Ka)return Yb?hb():Db+1}}finally{W()}},snapshot_seq:L=>{L=R(L,2);if(0===L)return 0;L=4294967296*Atomics.load(v,L+28>>>2)+Atomics.load(v,L+24>>>2);W();return L},signal_create:()=>0,signal_notify:L=>oa(L),signal_seq:L=>{L=R(L,3);if(0===L)return 0;L=4294967296*Atomics.load(v,L+28>>>2)+Atomics.load(v,L+24>>>2);W();return L},blob_create:()=>0,blob_size:L=>
{L=R(L,4);if(0===L)return 0;L=v[L+8>>>2];W();return L},blob_read:(L,Z,X,fa)=>{Z>>>=0;X>>>=0;fa>>>=0;const sa=r(X,fa);L=null!==sa?R(L,4):0;if(0===L)return 0;const ka=v[L+8>>>2];fa=Z<ka?Math.min(fa,ka-Z):0;y(sa,X,g,L+16+Z,fa);W();return fa},retain:()=>0,release:()=>{}}}function J(q,a,f){const c=Atomics.load(f,2);2>c||(q=new Int32Array(q()),f=Atomics.load(f,3),0!==f&&Atomics.compareExchange(q,f>>>2,c,0),34>c&&Atomics.store(q,((a>>>0)+16>>>2)+c-2,0))}function P(q){return String(q?.message??q)}function S(q,
a,f=new Map){const c=t=>{const h=q().buffer;return D(h,t,B(h,t))},m={};for(var p of Ee)m[p]=t=>a(c(t));p=t=>h=>{h=c(h);const b=f.get(h);void 0===b?a(`Timer '${h}' does not exist`):(t&&f.delete(h),a(`${h}: ${(eb()-b).toFixed(3)}ms`))};m["console.caller"]=()=>{};m["console.time"]=t=>f.set(c(t),eb());m["console.timeLog"]=p(!1);m["console.timeEnd"]=p(!0);return m}function U(q){let a=null,f=null;const c=p=>f??P(p),m={env:S(()=>a,q.log,q.Qa),rive_shared_v1:q.hb(()=>a),rive_rt_v1:{now:q.now??eb},rive_lane_v1:{error:(p,
t)=>{f=D(a.buffer,p,t);q.Nc?.(f)},fuel_check:q.Xa??Fe}};void 0!==q.eb&&(m[q.eb]=q.Ab(()=>a));try{const p=(new WebAssembly.Instance(q.module,m)).exports;a=p.memory;return{exports:p,memory:a,Wa:c}}catch(p){return{error:f??P(p)}}}function V(q,a,f=!1){try{const c=q.exports;c[f?"__riveLaneReset":"__riveLiftedStart"]?.();const m=a.input,p=c.__rive_lane_alloc(m.length)>>>0;(new Uint8Array(q.memory.buffer,p,m.length)).set(m);const t=c[a.prefix+a.Va](p,m.length,...(a.$b??[]));a.fa&&c.__rive_lane_free(p);return{result:t}}catch(c){return{error:q.Wa(c)}}}
function la(q){const a=U(q);q=void 0===a.error?V(a,q):a;return void 0===q.error?{...a,result:q.result}:q}function ra(q,a,f,c,m,p){let t=null;const h=O=>{t??=O};var b=eb()+1E3,d="processor init overran its budget";const g=la({module:q,hb:O=>m(O,h),log:p,Xa:()=>{if(eb()>b)throw d;},prefix:qc.processor,Va:a,input:f,$b:[c.sampleRate,c.Lc,c.channels],fa:!0});if(void 0!==g.error||null!==t)return{error:g.error??t};b=Infinity;d="processor overran its block budget";const l=g.exports,v=g.memory;let H=null;
return{qa:{Yc(O,z,x,r=0){0<r&&(b=eb()+r);try{const y=l.__rive_processor_process(O,z)>>>0;if(null!==t)return t;const u=O*c.channels;if(null===H||H.buffer!==v.buffer||H.byteOffset!==y||H.length!==u)H=new Float32Array(v.buffer,y,u);x(H);l.__riveFrameMinor?.();return null}catch(y){return g.Wa(y)}finally{b=Infinity}}}}}function ya(q,a){a=performance.now()+a;for(let f=1;;f++){if(q())return!0;if(0===(f&63)&&performance.now()>=a)return!1}}function ca(){const q=new MessageChannel;return new Promise(a=>{q.port1.onmessage=
()=>{q.port1.close();a()};q.port2.postMessage(0)})}function da(q,a,f,c){const m={},p={rive_rt_v1:{now:()=>{if(null!==f.view&&0!==Atomics.load(f.view,f.stop))throw Error("stopped by another part");return performance.now()+c},budget_exceeded:t=>{f.Aa=t;throw Error("execution exceeded timeout");},error:(t,h)=>{f.ca=[t,h]},debug_enter:()=>{},debug_line:()=>0,debug_leave:()=>{}},rive_parallel_v1:{waiting:()=>{}}};for(const t of WebAssembly.Module.imports(q)){let h,b;q=(h=m)[b=t.module]??(h[b]={});"memory"===
t.kind?q[t.name]=a:"function"===t.kind&&(q[t.name]=p[t.module]?.[t.name]??(()=>{throw Error(`parallel code called the host through ${t.module}.${t.name}`);}))}return m}function ia(){function q(t,h,b){-1===Atomics.compareExchange(m,48,-1,t)&&(t=h.state,null!==t.ca?(m[49]=2,m[50]=t.ca[0],m[51]=t.ca[1]):0<=t.Aa?(m[49]=3,m[52]=t.Aa):(m[49]=1,b=(new TextEncoder).encode(String(b?.message??b)).subarray(0,512),(new Uint8Array(m.buffer,4544,b.length)).set(b),m[53]=b.length),Atomics.store(h.view,h.state.stop,
1))}function a(t){var h=128+16*p;if(Atomics.compareExchange(m,h+1,t,0)!==t)return!1;t=m[h+2];h=m[32];const b=c.get(m[33]);if(void 0===b)return!0;var d=b.memory.buffer;b.buffer!==d&&(b.buffer=d,b.view=new Int32Array(d));d=b.view;var g=m[34]>>>0;const l=b.state;l.ca=null;l.Aa=-1;l.view=d;l.stop=g+640>>>2;var v=b.exports;0!==b.Kb&&(v.__riveCallSpill.value=b.Kb+65520);try{v.__riveLoadGlobals(m[35])}catch(x){return q(t,b,x),!0}const H=d[g+12>>>2],O=d[g>>>2],z=d[g+4>>>2];g=d[g+8>>>2]>>>2;v=v.__riveParallelCall;
for(let x=t;x<H&&0===Atomics.load(d,l.stop);x+=h)try{v(O,d[g+x],z)}catch(r){q(t,b,r);break}return!0}async function f(){if(String(p)!==globalThis.process?.env?.RIVE_PARALLEL_DEAF_THREAD){var t=Atomics.load(m,0),h=()=>Atomics.load(m,0)!==t,b=globalThis.navigator?.userAgent??"";b="function"===typeof Atomics.waitAsync&&!(b.includes("AppleWebKit/")&&!b.includes("Chrome/"))&&void 0===globalThis.process?.env?.RIVE_PARALLEL_TIMED_WAITS;Atomics.store(m,54,b?1:2);for(var d=performance.now();;)if(ya(h,.05))t=
Atomics.load(m,0),Atomics.store(m,16*p+131,t),a(t)&&Atomics.store(m,128+16*p,t);else{Atomics.add(m,16,1);if(b){const g=Atomics.waitAsync(m,0,t);g.async&&await g.value}else 2<=performance.now()-d?(await ca(),d=performance.now()):Atomics.wait(m,0,t,2);Atomics.sub(m,16,1)}}}const c=new Map;let m=null,p=-1;return{message(t){var h=t?.riveParallelTeam;if(void 0!==h)return m=new Int32Array(h.words),p=h.index,f(),!0;h=t?.riveParallelVm;if(void 0!==h){t=new Int32Array(h.ready);const d={ca:null,Aa:-1,view:null,
stop:0};try{var b=new WebAssembly.Module(h.bytes);const g=h.memory,l=(new WebAssembly.Instance(b,da(b,g,d,performance.timeOrigin-h.origin))).exports,v=void 0===l.__riveSpillFloor?0:h.spill;0!==v&&(l.__riveSpillFloor.value=v);c.set(h.key,{exports:l,memory:g,state:d,Kb:v,buffer:null,view:null});Atomics.store(t,p,1)}catch(g){Atomics.store(t,p,2)}Atomics.notify(t,p);return!0}b=t?.riveParallelDrop;return void 0!==b?(c.delete(b),!0):!1}}}function ja(q){function a(b){for(p??={R:new Int32Array(new SharedArrayBuffer(5056)),
ka:[],bb:[]};p.ka.length+1<Math.min(b,64);){const d=p.ka.length,g=q.start();if(null===g)break;g.postMessage({riveParallelTeam:{words:p.R.buffer,index:d}});p.ka.push(g)}return p}function f(b){const d=p.bb[b];if(void 0===d)return!0;if(Atomics.load(p.R,16*b+131)===d)return!1;p.bb[b]=void 0;return!0}function c(b,d,g){const l=p.R,v=128+16*d;Atomics.load(l,v+1)===b.Ga&&(0===Atomics.load(b.view,b.stop)&&1E3<=g-b.cc&&b.na(Error("a thread of the page's team did not start its part of a parallel call within 1000 ms")),
0!==Atomics.load(b.view,b.stop)?Atomics.compareExchange(l,v+1,b.Ga,0)===b.Ga&&(p.bb[d]=Atomics.load(l,v+3),b.Lb.add(d)):1<=g-b.Rb&&(b.Rb=g,Atomics.notify(l,0)))}function m(b,d){const g=p.R;for(const l of b.xb){const v=128+16*l;for(let H=1;Atomics.load(g,v)!==b.Ga;H++)if(0===(H&1023)){if(b.Lb.has(l))break;if(0===Atomics.load(b.view,b.stop)&&void 0!==d)try{d()}catch(O){b.na(O)}c(b,l,performance.now())}}}let p=null,t=1,h=null;return{bl:function(b,d,g){const l=b.instance.exports;if(1>=g||!q.jc()||void 0===
l.__riveParallelCall||void 0===l.__riveSaveGlobals||void 0===l.__riveRawAlloc)return null;({ka:g}=a(g));if(0===g.length)return null;const v=z=>{try{return l.__riveRawAlloc(z)>>>0}catch{return 0}},H=v(Math.max(l.__riveGlobalBytes.value,4));if(0===H)return null;const O={key:t++,ub:H,ready:new Int32Array(new SharedArrayBuffer(4*g.length)),gb:!1};g.forEach((z,x)=>{const r=v(65520);0===r?Atomics.store(O.ready,x,2):z.postMessage({riveParallelVm:{key:O.key,bytes:d,memory:b.memory,spill:r,ready:O.ready.buffer,
origin:performance.timeOrigin}})});return O},ready:async function(b){const d=performance.now()+1E4;for(;b.ready.some(g=>0===g)&&performance.now()<d;)await new Promise(g=>setTimeout(g,1))},release:function(b){for(const d of p?.ka??[])d.postMessage({riveParallelDrop:b.key})},al:function(b,d,g,l){if(d?.gb)throw Error("parallel calls cannot nest");if(0!==(g&3))throw Error("parallel call control block is not aligned");var v=b.memory.buffer;b.Qb?.buffer!==v&&(b.Qb=new Int32Array(v));const H=b.Qb;v=H[g+
12>>>2];const O=[];for(var z=0;z<(d?.ready.length??0)&&O.length+1<v;z++)1===Atomics.load(d.ready,z)&&f(z)&&O.push(z);z=O.length+1;0!==H[g+16>>>2]&&(v=z,H[g+12>>>2]=v);H[g+16>>>2]=z>=v?1:0;for(var x of[128,256,384,512,516,640,20])Atomics.store(H,g+x>>>2,0);const r=b.instance.exports;b=r.__riveParallelCall;x=H[g+0>>>2];const y=H[g+4>>>2],u=H[g+8>>>2]>>>2;if(1===z){for(d=0;d<v;d++)b(x,H[u+d],y);return 1}const C=p.R;d.gb=!0;try{r.__riveSaveGlobals(d.ub);C[32]=z;C[33]=d.key;C[34]=g;C[35]=d.ub;Atomics.store(C,
48,-1);const R=Atomics.load(C,0)+1|0||1;O.forEach((oa,Ca)=>{oa=128+16*oa;C[oa+2]=Ca+1;Atomics.store(C,oa+1,R)});Atomics.store(C,0,R);0!==Atomics.load(C,16)&&Atomics.notify(C,0);let W=null;var I=performance.now();h={xb:O,Ga:R,view:H,stop:g+640>>>2,cc:I,Rb:I,Lb:new Set,na(oa){W??=oa;-1===Atomics.compareExchange(C,48,-1,0)&&Atomics.store(H,g+640>>>2,1)}};for(I=0;I<v&&0===Atomics.load(H,g+640>>>2);I+=z)try{b(x,H[u+I],y)}catch(oa){h.na(oa);break}m(h,r.__riveFuelCheck);if(0<Atomics.load(C,48)){const oa=
C[49];if(2===oa)l.ca(C[50],C[51]);else if(3===oa&&(l.ec(C[52]),null!==W))throw W;const Ca=new Uint8Array(C[53]);Ca.set(new Uint8Array(C.buffer,4544,Ca.length));throw Error(1===oa?(new TextDecoder).decode(Ca):"parallel part trapped");}if(null!==W)throw W;return z}finally{d.gb=!1,h=null}},waiting:function(){const b=h;if(null!==b){var d=performance.now();for(const g of b.xb)c(b,g,d)}},message:ia().message,Rc(b){b=Math.trunc(b??NaN);return Number.isFinite(b)?Math.min(Math.max(b,1),64):Math.min(globalThis.navigator?.hardwareConcurrency??
1,8)},state(){const b=null===p?0:Atomics.load(p.R,54);return{team:p?.ka.length??0,waits:1===b?"async":2===b?"timed":"none"}}}}function ua(q){q=[0,...q,11];return new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,q.length+2,1,q.length,...q])}function Ga(q){let a=0,f=8;const c=()=>{const [d,g]=ma(q,f);f=g;return d},m=()=>{const d=q[f++];123===d&&(a=Math.max(a,1));return 99!==d&&100!==d},p=()=>{var d=q[f++];if(253===d)d=c(),a=Math.max(a,256<=d&&275>=d?2:1),11>=d||92===d||93===d?(c()&64&&
c(),c()):12===d||13===d?f+=16:21<=d&&34>=d?f+=1:84<=d&&91>=d&&(c()&64&&c(),c(),f+=1);else if(252===d){d=c();if(d>=jd.length)return!1;for(let g=0;g<jd[d];g++)c()}else if(254===d)3===c()?f+=1:(c()&64&&c(),c());else if(40<=d&&62>=d)c()&64&&c(),c();else if(2<=d&&4>=d)123===q[f]&&(a=Math.max(a,1)),c();else if(14===d)for(d=c();0<=d&&f<q.length;d--)c();else if(28===d)for(d=c();0<d&&f<q.length;d--){if(!m())return!1}else if(17===d||19===d)c(),c();else if(67===d||68===d)f+=67===d?4:8;else if(32<=d&&38>=d||
Ge.includes(d))c();else if(!(1>=d||5===d||11===d||15===d||26===d||27===d||209===d||69<=d&&196>=d))return!1;return!0};for(;f<q.length;){var t=q[f];const [d,g]=ma(q,f+1);f=g;if(1===t)for(t=c();0<t&&f<q.length;t--){if(96!==q[f++])return-1;for(var h=0;2>h;h++)for(var b=c();0<b&&f<q.length;b--)if(!m())return-1}else if(10===t)for(t=c();0<t&&f<q.length;t--){h=Math.min(c()+f,q.length);for(b=c();0<b&&f<h;b--)if(c(),!m())return-1;for(;f<h;)if(!p())return-1}f=g+d}return a}function ma(q,a){let f=0,c=0,m;do m=
q[a++],f|=(m&127)<<c,c+=7;while(m&128);return[f>>>0,a]}function Ha(q){const a=[];do{const f=q&127;q>>>=7;a.push(q?f|128:f)}while(q);return a}function Da(q){const a=[];for(let f=8;f<q.length;){const [c,m]=ma(q,f+1);a.push({id:q[f],at:f,body:m,end:m+c});f=m+c}return a}function Aa(q){const a=[];for(const f of Da(q)){if(0!==f.id)continue;const [c,m]=ma(q,f.body);He.some(p=>p.length===c&&p.every((t,h)=>q[m+h]===t))&&a.push(q.subarray(m+c,f.end))}return a}function pb(q){var a=Da(q);const f=a.find(t=>8===
t.id);var c=a.filter(t=>t!==f);if(void 0===f||!c.some(t=>7===t.id))return q;const m=ma(q,f.body)[0];a=[q.subarray(0,8)];for(var p of c){c=q.subarray(p.body,p.end);if(7===p.id){const [t,h]=ma(q,p.body);c=Array.from("__riveLiftedStart",b=>b.charCodeAt(0));c=Uint8Array.from([...Ha(t+1),...q.subarray(h,p.end),...Ha(c.length),...c,0,...Ha(m)])}a.push(Uint8Array.from([p.id,...Ha(c.length)]),c)}q=new Uint8Array(a.reduce((t,h)=>t+h.length,0));p=0;for(const t of a)q.set(t,p),p+=t.length;return q}function rc(q){var a=
Da(q),f=a.find(O=>5===O.id);const c=a.find(O=>2===O.id);if(void 0===f||void 0===c)return{N:q,memory:null};let [m,p]=ma(q,f.body);var t=q[p++];if(1!==m||0===(t&2))return{N:q,memory:null};const [h,b]=ma(q,p);var d=t&1?ma(q,b)[0]:65536,g="function"===typeof SharedArrayBuffer&&!1!==globalThis.crossOriginIsolated,l=d;t=null;if(g)for(l=Math.min(d,32768);;)try{t=new WebAssembly.Memory({initial:h,maximum:l,shared:g});break}catch(O){if(!(O instanceof RangeError)||l<=h)throw O;l=Math.max(h,l>>>1)}else t=new WebAssembly.Memory({initial:h,
maximum:l});d=O=>[...Ha(O.length),...Array.from(O,z=>z.charCodeAt(0))];l=[...d(Zb[0]),...d(Zb[1]),2,g?3:1,...Ha(h),...Ha(l)];const [v,H]=ma(q,c.body);g=[q.subarray(0,8)];for(const O of a)O!==f&&(a=q.subarray(O.body,O.end),O===c&&(a=Uint8Array.from([...Ha(v+1),...q.subarray(H,O.end),...l])),g.push(Uint8Array.from([O.id,...Ha(a.length)]),a));q=new Uint8Array(g.reduce((O,z)=>O+z.length,0));f=0;for(const O of g)q.set(O,f),f+=O.length;return{N:q,memory:t}}function kd(q){var a=Da(q);const f=a.find(b=>11===
b.id);if(void 0===f)return q;let [c,m]=ma(q,f.body);const p=[Uint8Array.from(Ha(c))];for(var t=0;t<c;t++){var h=void 0;[h,m]=ma(q,m);2===h&&(m=ma(q,m)[1]);if(1!==h)for(h=q[m++];11!==h;h=q[m++])m=ma(q,m)[1];const [b,d]=ma(q,m);p.push(Uint8Array.from([1,...Ha(b)]),q.subarray(d,d+b));m=d+b}t=[q.subarray(0,8)];for(const b of a)a=b===f?ld(p):q.subarray(b.body,b.end),t.push(Uint8Array.from([b.id,...Ha(a.length)]),a);return ld(t)}function ld(q){const a=new Uint8Array(q.reduce((c,m)=>c+m.length,0));let f=
0;for(const c of q)a.set(c,f),f+=c.length;return a}function Ie(q,a,f,c){switch(c){case 0:return q();case 1:return q(a[f]);case 2:return q(a[f],a[f+1]);case 3:return q(a[f],a[f+1],a[f+2]);case 4:return q(a[f],a[f+1],a[f+2],a[f+3]);case 5:return q(a[f],a[f+1],a[f+2],a[f+3],a[f+4]);case 6:return q(a[f],a[f+1],a[f+2],a[f+3],a[f+4],a[f+5]);case 7:return q(a[f],a[f+1],a[f+2],a[f+3],a[f+4],a[f+5],a[f+6]);case 8:return q(a[f],a[f+1],a[f+2],a[f+3],a[f+4],a[f+5],a[f+6],a[f+7]);default:return q(...a.subarray(f,
f+c))}}const Ee="console.caller console.log console.debug console.info console.warn console.error".split(" "),Je=[["rive_rt_v1","now",["job","worker"],null],["rive_lanes_v1","wait_within",[],"blocks on a signal, which only the main lane may; a worker awaits Signal.next or Port.receive instead"],["rive_shared_v1","region_lock",["job","worker"],"locks a shared region, which the audio thread may not wait on; share through atomics, rings and snapshots instead"],["rive_shared_v1","read_done",[],null],
["rive_shared_v1",null,["job","worker","processor"],null],["rive_lane_v1",null,["job","worker","processor"],null],["rive_job_v1",null,["job"],null],["rive_worker_v1",null,["worker"],null],["env","console.caller",["job","worker","processor"],null],["env","console.log",["job","worker","processor"],null],["env","console.debug",["job","worker","processor"],null],["env","console.info",["job","worker","processor"],null],["env","console.warn",["job","worker","processor"],null],["env","console.error",["job",
"worker","processor"],null],["env","console.time",["job","worker"],null],["env","console.timeLog",["job","worker"],null],["env","console.timeEnd",["job","worker"],null]],sc=[["rive.jobs","job"],["rive.workers","worker"],["rive.audio","processor"]],qc={job:"__rive_job_",worker:"__rive_worker_",processor:"__rive_processor_"},md={starting:0,running:1,done:2,failed:3,stopped:4},hd=new Map,eb=void 0!==globalThis.performance?()=>globalThis.performance.now():Date.now,Fe=()=>{},tc=[253,12,...Array(16).fill(0)],
Ke=ua([...tc]),Le=ua([...tc,...tc,253,128,2]),jd=[0,0,0,0,0,0,0,0,2,1,2,1,2,1,2,1,1,1],Ge=[12,13,16,18,63,64,65,66,208,210],He=sc.map(([q])=>Array.from(q,a=>a.charCodeAt(0))),Zb=["rive_parallel_v1","memory"];(function(q){function a(A,F=null){return{ic:k(na.Ec,A,F),Z:na.Z,ta:na.ta,Oa:na.Oa,sa:na.sa,cb:na.cb,fa:na.fa,Fa:Ja}}function f(A){Eb??={Jb:uc(Ke),Gb:uc(Le)};A=[A,...Aa(A)];if(Eb.Jb&&Eb.Gb||A.every(F=>uc(F)))return null;A=Math.max(...A.map(Ga));return!Eb.Jb&&0<A?"this browser lacks WebAssembly SIMD, so this file's scripts are off; bake with wasmSimd: off to support it":
Eb.Gb||2!==A?null:"this browser lacks WebAssembly relaxed SIMD, so this file's scripts are off; bake with wasmSimd: on to support it"}function c(A){const {N:F,memory:N}=rc(A.N);A.Ma=N;return F}function m(A,F){null!==F&&null!==A.instance&&(A.ga=jb.bl(A,F,A.Cb()))}function p(A,F){const N=e(a(A.I),()=>{if(null===A.memory)throw Error("script passed memory to the host while its module was still starting");return A.memory});if(null!==A.Ma){let Q;const T=N[Q=Zb[0]]??(N[Q]={});T[Zb[1]]=A.Ma;const aa=T.size,
ba=vc(A);T.size=()=>ba&&1<aa()?jb.Rc(Ba.parallelParts):1;const ea=N.rive_rt_v1,ha=ea.budget_exceeded;ea.budget_exceeded=va=>{A.pb=!0;return ha(va)};const ta={ca:(va,La)=>ea.error(va,La),ec:va=>A.pb?void 0:ha(va)};T.run=va=>{A.pb=!1;return jb.al(A,A.ga,va>>>0,ta)};T.waiting=jb.waiting;A.Cb=T.size}for(const Q of WebAssembly.Module.imports(F))if("function"===Q.kind){let T,aa,ba,ea;(ba=(T=N)[aa=Q.module]??(T[aa]={}))[ea=Q.name]??(ba[ea]=n(Q.module,Q.name))}return N}function t(A,F){const N=na.ta();for(const {name:Q}of WebAssembly.Module.exports(F)){if(!Q.startsWith("__rive"))continue;
F=3*Q.length+1;const T=na.Oa(F);na.Sb(Q,T,F);na.exports._rive_web_vm_module_export(A.I.g,T)}na.sa(N);A=na.exports._rive_web_vm_start_refusal(A.I.g);if(0!==A)throw Error(na.wa(A));}function h(A,F){A.memory=F.exports.memory;A.N=null;A.hc=Object.keys(F.exports).filter(ha=>ha.startsWith("__riveCall")).map(ha=>F.exports[ha]).filter(ha=>{if(!(ha instanceof WebAssembly.Global))return!1;try{return ha.value=ha.value,!0}catch{return!1}});A.fc=[];const N=na.exports._rive_web_vm_start_fuel(A.I.g),Q=F.exports.__riveFuelArm,
T=F.exports.__riveFuelEnd,aa=0<N&&void 0!==Q&&void 0!==T,ba=na.exports._rive_web_vm_booting;ba(A.I.g);const ea=na.ta();A.instance=F;try{aa&&Q(N),F.exports.__riveLiftedStart?.(),aa&&T()}catch(ha){throw A.instance=null,na.sa(ea),A.I.j=null,ha;}finally{ba(0)}}async function b(A){try{const Q=pb(c(A)),T=await WebAssembly.compile(Q),aa=vc(A)&&null!==Fb?kd(Q):null;if(0!==A.I.g){t(A,T);var F=H(T);nd(T);var N=await WebAssembly.instantiate(T,p(A,T));await F;0!==A.I.g&&(h(A,N),m(A,aa),null!==A.ga&&await jb.ready(A.ga))}}catch(Q){A.error=
P(Q)}}function d(A,F){if(A.length!==F.length)return!1;for(let N=0;N<A.length;N++)if(A[N]!==F[N])return!1;return!0}function g(A,F,N){A={N:A,module:F,error:N,oa:new Set,Za:null};wb.push(A);8<wb.length&&wb.shift();return A}function l(A,F){if(!od(A)){g(A,F,null);for(const N of pd())N.postMessage({riveLane:{bytes:A,module:F}})}}function v(A,F){for(const T of WebAssembly.Module.imports(A)){a:{A=F;var N=T.module,Q=T.name;for(const [aa,ba,ea,ha]of Je)if(N===aa&&(null===ba||Q===ba)){A=ea.includes(A)?null:
ha??"";break a}A=""}if(null!==A)throw Error("lane module imports "+T.module+"."+T.name+", which it cannot reach");}}function H(A,F=!1){const N=[];for(const [Q,T]of sc)for(const aa of WebAssembly.Module.customSections(A,Q)){const ba=pb(new Uint8Array(aa));if(od(ba))continue;const ea=ha=>{v(ha,T);l(ba,ha)};if(F)try{ea(new WebAssembly.Module(ba))}catch(ha){}else N.push(WebAssembly.compile(ba).then(ea).catch(()=>{}))}return Promise.all(N)}function O(A,F,N){let Q=wb.find(T=>T.oa.has(A));if(void 0===Q){const T=
F();Q=wb.find(aa=>d(aa.N,T));if(void 0===Q){Q=g(T,null,null);try{const aa=new WebAssembly.Module(T);v(aa,N);Q.module=aa}catch(aa){Q.error=P(aa)}}Q.oa.add(A);8<Q.oa.size&&Q.oa.delete(Q.oa.values().next().value)}return Q}function z(A=!1,F=0){return(N,Q)=>A?E(()=>na.Z().buffer,na.exports._rive_shared_table(),F,N,null,Q):e(a({g:1,j:null,h:!1,Fa:Ja},"rive_shared_v1"),N,"rive_shared_v1").rive_shared_v1}function x(A){A=na.Kc(A);if(null!==A)throw A;}function r(A){const F=A.Za;A.Za=null;if(null!==F)return F.Qa.clear(),
F;const N={qa:0,qb:null,Hb:0,Qa:new Map,reset:!1};return Object.assign(N,U({module:A.module,eb:"rive_job_v1",Ab:()=>({cancelled:()=>N.qb(),reuse_pages:()=>N.Hb}),hb:z(),log:Q=>na.ab(N.qa,Q),Qa:N.Qa,now:wc,Xa:()=>x(N.qa)}))}function y(){var A=Ba.audioWorkletUrl;if("string"===typeof A)return A;A=q.riveAudioWorkletSource;if($b()||"string"!==typeof A)return null;qd??=URL.createObjectURL(new Blob([A],{type:"text/javascript"}));return qd}function u(){return $b()||!0===globalThis.crossOriginIsolated?"undefined"!==
typeof SharedArrayBuffer&&(na?.memory()??pa.memory)?.buffer instanceof SharedArrayBuffer?void 0!==q.riveScenePage?sa():C():"real time audio needs librive built with threads":"real time audio needs cross origin isolation"}function C(){if(null===y())return"real time audio needs riveScripting.audioWorkletUrl";if("undefined"===typeof AudioContext)return"real time audio needs Web Audio";const A=Ba.audioContext;return"closed"===A?.state?"real time audio cannot start on a closed AudioContext":xc.get(A)?.ia?
"real time audio stalled the host's AudioContext; hand riveScripting a new one":null}function I(){let A=[],F=null;return{aa(N){null!==F?F(N):A.push(N)},open(N){F=N;for(const Q of A)F(Q);A=[]},na(N){for(const Q of A)Gb({id:Q.id,kind:"failed",text:N});A=[]}}}function R(A){for(const F of[...pa.$.keys()])Gb({id:F,kind:"failed",text:A})}function W(A,F,N,Q,T,aa=T){let ba=!1,ea=-1,ha=0;const ta=setInterval(()=>{if("closed"===A.state)clearInterval(ta),aa("script audio context closed");else{var va=Atomics.load(F,
0),La=(0<pa.$.size||null!==pa.U||0<ha)&&"running"===A.state;ha=va===ea&&La?ha+1:0;ea=va;va=ba?0!==Atomics.load(F,1)?30:Q:N;ha>=va&&(clearInterval(ta),T(ba?"processor stalled the audio thread":"script audio worklet never answered"))}},50);return{ready(){ba=!0;ha=0},stop:()=>clearInterval(ta)}}function oa(A,F){return{context:A,aa:F.aa,ra:new Set,Vc:F,M:null,ia:null}}function Ca(A,F,N=!0){A.Vc.na(F);pa.output===A&&(pa.output=null);N&&void 0===Ba.audioContext&&A.context.close?.()}function Cb(A){let F=
xc.get(A);void 0===F&&(F={R:new Int32Array(new SharedArrayBuffer(24)),ia:!1},xc.set(A,F),A.addEventListener("statechange",()=>{"closed"!==A.state||F.ia||yc(F.R)}));return F}function ub(){const A=globalThis.navigator?.audioSession;"auto"===A?.type&&(A.type="playback")}function vb(A,F=()=>A.resume()){if(!zc.has(A)){zc.add(A);var N=["pointerdown","pointerup","keydown","touchend"],Q=()=>F(),T=setTimeout(()=>console.warn("script audio waits for a click, tap or key press on the page"),1E3),aa=()=>{if("running"===
A.state||"closed"===A.state){zc.delete(A);clearTimeout(T);A.removeEventListener("statechange",aa);for(const ba of N)globalThis.removeEventListener(ba,Q,{capture:!0})}};for(const ba of N)globalThis.addEventListener(ba,Q,{capture:!0});A.addEventListener("statechange",aa);aa()}}function hb(){ub();const A=new AudioContext;vb(A);return A}function Xb(A,F){let N=!0,Q=!1;const T=()=>{N&&"running"===A.state&&(Q=!0,A.suspend())};A.addEventListener("statechange",T);T();return()=>{N=!1;A.removeEventListener("statechange",
T);ub();const aa=globalThis.navigator?.userActivation;var ba=globalThis.document?.permissionsPolicy??globalThis.document?.featurePolicy;ba=(globalThis.top??globalThis)!==globalThis&&!1!==ba?.allowsFeature?.("autoplay");(Q||ba||!1!==aa?.hasBeenActive)&&A.resume();"running"!==A.state&&vb(A);F()}}function ob(A){A.port.onmessage=null;A.port.postMessage({kind:"end"});A.disconnect()}function L(A=!1){const F=Ba.audioContext??(A?new AudioContext:hb()),N=I(),Q=oa(F,N),T=Cb(F);let aa=null,ba=null;const ea=
ta=>{pa.output===Q&&(ba?.stop(),R(ta),Ca(Q,ta,!1))};Q.ia=ta=>{ba?.stop();null!==aa&&ob(aa);R(ta);Ca(Q,ta,!1)};const ha=()=>{ba=W(F,T.R,Infinity,20,ta=>ib(F,ta),ea);null!==aa&&ba.ready()};F.addEventListener("statechange",()=>{"closed"===F.state&&ea("script audio context closed")});F.audioWorklet.addModule(y()).then(()=>{aa=new AudioWorkletNode(F,"rive-processors",Ac(Bc(T.R),Cc));aa.port.onmessage=ta=>Gb(ta.data);aa.connect(F.destination);ba?.ready();N.open(ta=>aa.port.postMessage(ta))}).catch(ta=>
{ba?.stop();Ca(Q,Hb(ta))});A?Q.M=Xb(F,ha):ha();return Q}function Z(){const A=Dc;Dc=Math.min(1E4,2*A);return A}function X(A){A.port.postMessage({kind:"end"});A.port.close();Sa===A&&(Sa=null)}function fa(){null!==Sa&&(0===Atomics.load(Sa.state,0)||0!==Atomics.load(Sa.state,3))&&Date.now()-Sa.ob>Sa.nb&&X(Sa);if(null===Sa){const A=new Int32Array(new SharedArrayBuffer(256)),F=new Int32Array(new SharedArrayBuffer(24)),N=new MessageChannel;Sa={state:A,Dc:F,port:N.port1,ob:0,nb:1E4};q.riveScenePage.post({riveAudio:{...Bc(F),
state:A.buffer,port:N.port2}},[N.port2]);Atomics.wait(A,0,0,2E3);Sa.ob=Date.now();0!==Atomics.load(A,3)&&(Sa.nb=Z())}return Sa}function sa(){if(Date.now()<Ec.Ob)return Ec.text;const {state:A}=fa();if(0===Atomics.load(A,0))return"real time audio got no answer from its page";const F=Atomics.load(A,3);return 0===F?null:(new TextDecoder).decode((new Uint8Array(A.buffer,16,F)).slice())}function ka(){const A=fa(),F=A.state,N=A.Dc,Q=A.port,T={get state(){return rd[Atomics.load(F,2)]},get sampleRate(){return Atomics.load(F,
1)}},aa=I(),ba=oa(T,aa);let ea=null,ha=!1,ta=4;const va=()=>{"closed"===T.state?yc(N):0<ta--&&setTimeout(va,1500)},La=(za,Qa=0)=>{ea.stop();X(A);va();ha||(Ec={text:za,Ob:Date.now()+Z()});R(za);Ca(ba,za,!1);Ka(Qa)};ea=W(T,N,Infinity,20,za=>La(za,3E3),La);Q.onmessage=za=>{const Qa=za.data.kind;"ready"===Qa?(ha=!0,Dc=1E3,ea.ready(),aa.open(Ea=>Q.postMessage(Ea))):"unavailable"===Qa?La(za.data.text):Gb(za.data)};null!==pa.U&&Na(ba);return ba}function Na(A){const F=pa.U;if(null===F)A.aa({kind:"ring",at:0});
else{var N=F.rate/A.context.sampleRate,Q=new Int32Array(pa.memory.buffer,pa.U.at,3);Atomics.store(Q,0,Atomics.load(Q,1));Atomics.store(Q,2,Math.ceil(1024*Math.max(1,N)));Atomics.notify(Q,0);A.aa({...F,step:N})}}function Ka(A){clearTimeout(sd);if(null===pa.output&&null!==pa.U){var F=new Int32Array(pa.memory.buffer,pa.U.at,3);Atomics.store(F,2,0);Atomics.notify(F,0);sd=setTimeout(db,A)}}function db(){null===pa.output&&null!==pa.U&&(null===u()?ac():Ka(1050))}function ib(A,F){Cb(A).ia=!0;for(const N of Fc.get(A)??
[])N(F);pa.output?.context===A&&pa.output.ia?.(F)}function Yb(A,F,N,Q){const T=0===Atomics.load(N,0)&&0===Atomics.load(N,1);0!==Atomics.load(N,4)||T?F&&A.close():"running"===A.state&&(F?td.add(Q):ib(A,"processor stalled the audio thread"))}function Db(){const A=Ba.audioWorkletUrl;let F=Ba.audioContext;void 0===F&&(globalThis.nrdp.audio.output.open(),F=new AudioContext);F.forceStart?.();const N=I(),Q=oa(F,N),T=new Int32Array(new SharedArrayBuffer(24));let aa=null,ba=!1,ea=!1;const ha=za=>{if(!ea){ea=
!0;ta.stop();aa?.terminate();if(ba){for(const Qa=eb()+200;eb()<Qa;);yc(T);R(za)}Ca(Q,za)}},ta=W(F,T,40,2,ha),va=za=>(...Qa)=>{try{za(...Qa)}catch(Ea){ha(Hb(Ea))}},La=va(()=>{(new AudioWorkletNode(F,"rive-processors",Ac(Bc(T),Cc))).connect(F.destination);ba=!0;ta.ready();N.open(za=>aa.send(za))});fetch(A).then(za=>{if(!za.ok)throw Error(A+" answered HTTP "+za.status);return za.text()}).then(za=>{if(!ea){var Qa=F.audioWorklet;Qa.active=!0;Qa.init(va(()=>{ea||(aa=globalThis.nrdp.thread.start({url:A,
source:za,audio:F}),aa.addEventListener("raw-message",Ea=>"ready"===Ea.kind?La():Gb(Ea)))}))}}).catch(za=>ha(Hb(za)));return Q}function ac(){pa.output?.M&&void 0!==Ba.audioContext&&(pa.output.context.close(),pa.output=null);let A;(A=pa).output??(A.output=void 0!==q.riveScenePage?ka():$b()?Db():L());return pa.output}function nd(A){try{null===pa.output&&!1!==Ba.audioEarly&&void 0===Ba.audioContext&&!$b()&&sc.some(([F,N])=>"processor"===N&&0<WebAssembly.Module.customSections(A,F).length)&&!0===globalThis.matchMedia?.("(hover: hover) and (pointer: fine)").matches&&
0===globalThis.navigator?.maxTouchPoints&&"disallowed"!==globalThis.navigator?.getAutoplayPolicy?.("audiocontext")&&null===u()&&(pa.output=L(!0))}catch{}}function ud(A){const F=new Set([...pa.$.values()].map(N=>N.yb));for(const N of A.ra){if(8>=A.ra.size)break;F.has(N)||(A.ra.delete(N),A.aa({kind:"forget",moduleId:N}))}}function vd(A,F,N){const Q=F.lc;A.ra.add(F.yb);A.aa({...F.start,bytes:N?Q.N:null})}function Gb(A){const F=pa.$.get(A.id);void 0!==F&&("resend"===A.kind?null!==pa.output&&vd(pa.output,
F,!0):na.Uc(F.Oc,Me[A.kind],A.text??""))}let na=null,wc=eb;const Ra=new Map,Ja={i:!1,l:0,Da:0,Ba:0,Ca:0,Ea:0},uc=q.riveScriptingValidate??(A=>WebAssembly.validate(A)),Ne=!0===q.riveScriptingLaneTwin;let Eb=null;const vc=A=>"function"===typeof SharedArrayBuffer&&A.Ma?.buffer instanceof SharedArrayBuffer,wb=[];let pd=()=>[],Fb=null;const jb=ja({jc:()=>null!==Fb,start(){const A=na.exports._rive_web_parallel_team_thread();return 0===A?null:Fb(A)??null}}),od=A=>wb.some(F=>d(F.N,A)),wd=A=>{jb.message(A)||
(A=A?.riveLane,void 0!==A&&l(A.bytes,A.module))},xd=globalThis.process?.ll?.("worker_threads");!1===xd?.ml?xd.ql.i("message",wd):void 0!==globalThis.WorkerGlobalScope&&globalThis.addEventListener("message",A=>wd(A.data));const bc=new Map;let Oe=1;const Gc=new Map;let Pe=1;const pa={output:null,$:new Map,next:1,U:null,memory:null},$b=()=>void 0!==globalThis.nrdp?.audio?.output;let qd=null;const Cc=Math.random().toString(36).slice(2),Bc=A=>({memory:na?.memory()??pa.memory,table:na?.exports._rive_shared_table()??
0,counter:A.buffer}),Ac=(A,F)=>({numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2],processorOptions:{memory:A.memory,table:A.table,counter:A.counter,heap:F}}),yc=A=>J(()=>(na?.memory()??pa.memory).buffer,na?.exports._rive_shared_table()??0,A),Hb=A=>"script audio has no worklet: "+P(A),xc=new WeakMap,zc=new WeakSet,rd=["suspended","running","closed"];let Sa=null,Dc=1E3,Ec={text:"",Ob:0},sd=0;const Fc=new WeakMap,td=new Set,Me={running:md.running,failed:md.failed,log:4294967295},Ba={bc(A){if(null===
na){na=A;var F=performance.timeOrigin-na.Pc||0;wc=()=>performance.now()+F}},jl(A,F){pd=A;Fb=F},register(A,F){F=F.slice();Ra.set(A,{I:{g:A,j:null,h:!1,Fa:Ja},N:F,instance:null,memory:null,Ma:null,Cb:null,ga:null,ba:null,error:f(F),names:new Map})},release(A){const F=Ra.get(A);F&&(F.I.g=0,Ra.delete(A),null!==F.ga&&jb.release(F.ga))},pl(){return jb.state()},Tc(){const A=[];for(const F of Ra.values())if(null===F.instance&&null===F.error){let N;(N=F).ba??(N.ba=b(F));A.push(F.ba)}return Promise.all(A)},
start(A){A=Ra.get(A);if(!A)return"script module was never registered";if(null===A.instance&&null===A.error){if(null!==A.ba)return"script module is still being prepared";try{const F=pb(c(A)),N=new WebAssembly.Module(F);t(A,N);H(N,!0);nd(N);h(A,new WebAssembly.Instance(N,p(A,N)));m(A,vc(A)&&null!==Fb?kd(F):null)}catch(F){A.error=P(F)}}return A.error},ba(A){A=Ra.get(A);return null===A?.instance&&null===A.error&&null!==A.ba?1:0},Cc(A,F){return"function"===typeof Ra.get(A)?.instance?.exports[na.wa(F)]?
1:0},call(A,F,N,Q,T,aa,ba){A=Ra.get(A);if(!A||null===A.instance)return 1;let ea=A.names.get(F);void 0===ea&&(ea=A.instance.exports[na.wa(F)]??null,A.names.set(F,ea));if("function"!==typeof ea)return 1;F=A.hc;const ha=A.fc,ta=ha.length;for(let va=0;va<F.length;va++)ha.push(F[va].value);try{const va=Ie(ea,na.vb(),Q>>3,N);na.vb()[T>>3]="number"===typeof va?va:0;return 0}catch(va){return A.I.j=null,na.Sb(P(va),aa,ba),A.I.h?3:2}finally{for(N=0;N<F.length;N++)F[N].value=ha[ta+N];ha.length=ta}},Wc(A,F){if(A=
Ra.get(A))A.I.j=na.wa(F)},read(A,F,N,Q){A=Ra.get(A)?.memory;if(!A||F+Q>A.buffer.byteLength)return 0;na.Z().set(new Uint8Array(A.buffer,F,Q),N);Ja.i&&(Ja.Ca+=Q);return 1},write(A,F,N,Q){A=Ra.get(A)?.memory;if(!A||F+Q>A.buffer.byteLength)return 0;(new Uint8Array(A.buffer,F,Q)).set(na.Z().subarray(N,N+Q));Ja.i&&(Ja.Ea+=Q);return 1},hl(A,F){A=Ra.get(A)?.memory;if(!A||F>=A.buffer.byteLength)return-1;A=(new Uint8Array(A.buffer)).indexOf(0,F);return 0>A?-1:A-F},Qc(A){return(A=Ra.get(A)?.memory)?A.buffer.byteLength/
65536:0},vc(){const A=[];for(const F of Ra.keys()){const N=na.exports._rive_web_vm_frame_boundary(F);0!==N&&A.push(na.wa(N))}return A},nc(A){Ja.i=!!A;Ja.l=0;Ja.Da=0;Ja.Ba=0;Ja.Ca=0;Ja.Ea=0},Fc(){return{hostCalls:Ja.l,bytesStaged:Ja.Da,bytesCopiedOut:Ja.Ba,bytesRead:Ja.Ca,bytesWritten:Ja.Ea}},runJob:function(A,F,N,Q,T,aa,ba){F=O(F,N,"job");if(null!==F.error)return{ok:!1,error:F.error};N=r(F);if(void 0!==N.error)return{ok:!1,error:N.error};N.qa=A;N.qb=aa;N.Hb=ba;A=V(N,{prefix:qc.job,Va:Q,input:T},N.reset);
if(void 0!==A.error)return{ok:!1,error:A.error};try{const ea=N.memory.buffer,ha=new Uint32Array(ea,A.result>>>0,2),ta=0===ha[1]?new Uint8Array(0):new Uint8Array(ea,ha[0],ha[1]);void 0!==N.exports.__riveLaneReset&&ea.byteLength<=65536*ba&&!aa()&&(N.reset=!0,F.Za=N);return{ok:!0,output:ta}}catch(ea){return{ok:!1,error:N.Wa(ea)}}},workerStart:function(A,F,N,Q,T,aa){F=O(F,N,"worker");if(null!==F.error)return{ok:!1,error:F.error};Q=la({module:F.module,eb:"rive_worker_v1",Ab:ba=>({finished:(ea,ha,ta)=>
aa.finished(ea,new Uint8Array(ba().buffer,ha>>>0,ta>>>0)),wait:aa.wait,stopping:aa.gl}),Nc:ba=>na.Jc(A,ba),hb:z(),log:ba=>na.ab(A,ba),now:wc,Xa:()=>x(A),prefix:qc.worker,Va:Q,input:T,fa:!0});if(void 0!==Q.error)return{ok:!1,error:Q.error};T=Oe++;bc.set(T,{wake:Q.exports.__rive_worker_wake,kc:Q.exports.__riveFrameMinor});return{ok:!0,id:T}},workerWake:function(A,F,N){try{return bc.get(A).wake(F,N),null}catch(Q){return P(Q)}},workerCollect:function(A){try{return bc.get(A)?.kc?.(),null}catch(F){return P(F)}},
workerEnd:function(A){bc.delete(A)},processorStart:function(A,F,N,Q,T,aa,ba){F=O(F,N,"processor");if(null!==F.error)return{ok:!1,error:F.error};Q=ra(F.module,Q,T,aa,z(Ne,ba),ea=>na.ab(A,ea));if(void 0!==Q.error)return{ok:!1,error:Q.error};T=Pe++;Gc.set(T,Q.qa);return{ok:!0,id:T}},processorRender:function(A,F,N,Q){return Gc.get(A).Yc(F,N,Q)},processorEnd:function(A){Gc.delete(A)}};Ba.audioRefusal=u;Ba.audioSampleRate=()=>{const A=ac();!0===globalThis.navigator?.userActivation?.isActive?(A.M?.(),A.M=
null):A.M&&vb(A.context,()=>{if(A.M){A.M?.();A.M=null;var F=void 0}else F=A.context.resume();return F});return A.context.sampleRate};Ba.audioStart=function(A,F,N,Q,T,aa,ba,ea){const ha=O(F,N,"processor");if(null!==ha.error)return{ok:!1,error:ha.error};N=ac();N.M?.();N.M=null;const ta=pa.next++;A={Oc:A,yb:F,lc:ha,start:{kind:"start",id:ta,moduleId:F,entry:Q,input:T,format:{sampleRate:aa.sampleRate,maxFrames:aa.Lc,channels:aa.channels},hardBlocks:ba,sharedOwner:ea}};pa.$.set(ta,A);vd(N,A,!N.ra.has(F));
ud(N);return{ok:!0,id:ta}};Ba.audioStop=function(A){pa.$.delete(A);null!==pa.output&&(pa.output.aa({kind:"stop",id:A}),ud(pa.output))};Ba.audioForChild=function(A,F){const N=new Int32Array(A.state),Q=new Int32Array(A.counter),T=A.port,aa=Ea=>{null!==Ea&&(Ea=(new TextEncoder).encode(Ea).subarray(0,240),(new Uint8Array(N.buffer,16)).set(Ea),Atomics.store(N,3,Ea.length));Atomics.store(N,0,1);Atomics.notify(N,0)},ba=Ba.audioContext;let ea=null;try{const Ea=td.has(F)?"real time audio is off for a file that stalled its audio thread":
C();if(null!==Ea)return aa(Ea),()=>{};ea=ba??hb()}catch(Ea){return aa(Hb(Ea)),()=>{}}const ha=()=>Atomics.store(N,2,rd.indexOf(ea.state));Atomics.store(N,1,ea.sampleRate);ha();ea.addEventListener("statechange",ha);aa(null);const ta=Ea=>T.postMessage({kind:"unavailable",text:Ea});let va=Fc.get(ea);void 0===va&&(va=new Set,Fc.set(ea,va));va.add(ta);let La=null,za=!1;const Qa=()=>{za||(za=!0,Atomics.store(Q,5,1),va.delete(ta),ha(),void 0!==ba&&ea.removeEventListener("statechange",ha),T.close(),null!==
La&&(ob(La),La=null),setTimeout(Yb,1500,ea,void 0===ba,Q,F))};T.onmessage=Ea=>{"end"===Ea.data.kind?Qa():La?.port.postMessage(Ea.data)};ea.audioWorklet.addModule(y()).then(()=>{za||(La=new AudioWorkletNode(ea,"rive-processors",Ac(A,`${Cc}:${F}`)),La.port.onmessage=Ea=>T.postMessage(Ea.data),La.connect(ea.destination),T.postMessage({kind:"ready"}))}).catch(Ea=>{za||ta(Hb(Ea))});return Qa};Ba.audioEngineRate=A=>{if(void 0===q.riveScenePage)return 0;pa.memory=A;return null===u()?ac().context.sampleRate:
-1};Ba.audioEngineRing=(A,F,N)=>{pa.U=0===A?null:{kind:"ring",at:A>>>0,frames:F,rate:N};null!==pa.output&&Na(pa.output);Ka(0)};Ba.audioState=()=>({context:pa.output?.context.state??"none",processors:pa.$.size});Ba.prepare=Ba.Tc;Ba.frameBoundary=Ba.vc;Ba.countHostCalls=Ba.nc;Ba.hostCallCounts=Ba.Fc;return q.riveScripting=Ba})(K)})();
function Oa(e,k){return{alpha:!0,depth:e||k,stencil:e||k,antialias:e&&!k,premultipliedAlpha:!0,preserveDrawingBuffer:0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:0,enableExtensionsByDefault:!1,explicitSwapControl:0,renderViaOffscreenBackBuffer:0}}function Pa(e){const k=e.getExtension("WEBGL_debug_renderer_info");return k&&String(e.getParameter(k.UNMASKED_RENDERER_WEBGL)).includes("Mali")?!1:!!e.getExtension("WEBGL_shader_pixel_local_storage")}const Ta=K.onRuntimeInitialized;
K.onRuntimeInitialized=function(){function e(ca){this.G=ca;this.Vb=ca.getContext("2d");this.lb=w;this.S=[];this.la=0;this.clear=function(){console.assert(0==this.la);this.S=[];B.delete(this)};this.save=function(){++this.la;this.S.push(w.save.bind(w))};this.restore=function(){0<this.la&&(this.S.push(w.restore.bind(w)),--this.la)};this.transform=function(da){this.S.push(w.transform.bind(w,da))};this.align=function(da,ia,ja,ua,Ga=1){this.S.push(w.align.bind(w,da,ia,ja,ua,Ga))};this.flush=function(){console.assert(0==
this.la);B.add(this);w.Wb||n()};this.bindContext=function(){const da=this.lb;da&&da.W&&Ua(da.W)};this["delete"]=function(){}}function k(ca,da=!1,ia=!1){var ja=Oa(da,ia);da=ca.getContext("webgl2",ja);if(!da)return null;ja=Va(da,ja);Ua(ja);const ua=G(ca.width,ca.height);ua.W=ja;ua.G=ca;ua.Ta=ca.width;ua.Sa=ca.height;ua.kb=da;ua.dc=function(){this.W&&Ua(this.W)};var Ga=ua.delete;ua.delete=function(){this.dc();Ga.call(this);var ma=this.W;Wa===Xa[ma]&&(Wa=null);"object"==typeof JSEvents&&JSEvents.rl(Xa[ma].F.canvas);
Xa[ma]?.F.canvas&&(Xa[ma].F.canvas.Tb=void 0);this.W=this.G=this.Ta=this.Sa=this.kb=Xa[ma]=null};ia&&ua.setInkbleed(!0);return ua}function n(){if(w){var ca=w.Yb,da=0,ia=0,ja=0,ua=Array(B.size),Ga=0;for(var ma of B)ma.ea=Math.min(ma.G.width,ca),ma.da=Math.min(ma.G.height,ca),ma.Ra=ma.da*ma.ea,da=Math.max(da,ma.ea),ia=Math.max(ia,ma.da),ja+=ma.Ra,ua[Ga++]=ma;B.clear();if(!(0>=ja)){da=1<<(0>=da?0:32-Math.clz32(da-1));for(ia=1<<(0>=ia?0:32-Math.clz32(ia-1));ia*da<ja;)da<=ia?da*=2:ia*=2;da=Math.min(da,
ca);ia=Math.min(ia,ca);ua.sort((pb,rc)=>rc.Ra-pb.Ra);w.mb||(w.mb=new K.DynamicRectanizer(ca),w.Ub=new K.Mat2D);ja=w.mb;Ga=w.Ub;for(var Ha=0;Ha<ua.length;){ja.reset(da,ia);for(ma=Ha;ma<ua.length;++ma){var Da=ua[ma],Aa=ja.addRect(Da.ea,Da.da);if(0>Aa){console.assert(ma>Ha);break}Da.ya=Aa&65535;Da.za=Aa>>16}Da=P.push(ja.drawWidth());Aa=S.push(ja.drawHeight());console.assert(Da>=ja.drawWidth());console.assert(Aa>=ja.drawHeight());console.assert(Da<=ca);console.assert(Aa<=ca);w.G.width!=Da&&(w.G.width=
Da);w.G.height!=Aa&&(w.G.height=Aa);w.clear();for(Da=Ha;Da<ma;++Da){Aa=ua[Da];w.saveClipRect(Aa.ya,Aa.za,Aa.ya+Aa.ea,Aa.za+Aa.da);Ga.xx=Aa.ea/Aa.G.width;Ga.yy=Aa.da/Aa.G.height;Ga.xy=Ga.yx=0;Ga.tx=Aa.ya;Ga.ty=Aa.za;w.transform(Ga);for(const pb of Aa.S)pb();w.restoreClipRect();Aa.S=[]}for(w.flush();Ha<ma;++Ha)Da=ua[Ha],Aa=Da.Vb,Aa.globalCompositeOperation="copy",Aa.drawImage(w.G,Da.ya,Da.za,Da.ea,Da.da,0,0,Da.G.width,Da.G.height);Ha=ma}}}}Ta&&Ta();let w=null;const B=new Set;let D=null;const G=K.makeRenderer;
K.makeRenderer=function(ca,da,ia){ia=!(!ia||!ia.inkbleed);if(null===D){var ja=document.createElement("canvas");ja.width=1;ja.height=1;ja=ja.getContext("webgl2",Oa(!0,!1));if(!ja)throw"Unable to create WebGL context, your environment may not support WebGL. Try out @rive-app/canvas as an alternative.";a:if(Pa(ja))var ua=!1;else{if(ua=ja.getExtension("WEBGL_debug_renderer_info")){const Ga=ja.getParameter(ua.UNMASKED_RENDERER_WEBGL);if(ja.getParameter(ua.UNMASKED_VENDOR_WEBGL).includes("Google")&&Ga.includes("ANGLE Metal Renderer")){ua=
!1;break a}}ua=!0}(ja=ja.getExtension("WEBGL_lose_context"))&&ja.loseContext();D=ua}if(da){if(!w){da=document.createElement("canvas");da.width=1;da.height=1;da=k(da,D);if(!da)throw"Unable to create WebGL context, your environment may not support WebGL. Try out @rive-app/canvas as an alternative.";ia=da.kb;da.Wb=Pa(ia);da.Yb=Math.min(ia.getParameter(ia.MAX_RENDERBUFFER_SIZE),ia.getParameter(ia.MAX_TEXTURE_SIZE));w=da}return new e(ca)}return k(ca,D,ia)};const E=K.Artboard.prototype["delete"];K.Artboard.prototype["delete"]=
function(){this.ac=!0;E.call(this)};const J=K.Artboard.prototype.draw;K.Artboard.prototype.draw=function(ca){ca.S?ca.S.push(()=>{this.ac||J.call(this,ca.lb)}):J.call(this,ca)};const P=new Fa,S=new Fa,U=new xa;K.requestAnimationFrame=U.requestAnimationFrame.bind(U);K.cancelAnimationFrame=U.cancelAnimationFrame.bind(U);K.enableFPSCounter=U.rc.bind(U);const V=Ia(n);U.zb=V;K.resolveAnimationFrame=V;let la=K.load;K.load=function(ca,da,ia=!0,ja=null,ua=!1,Ga=0){const ma=new K.FallbackFileAssetLoader;void 0!==
da&&ma.addLoader(da);ia&&(da=new K.CDNFileAssetLoader(ja),ma.addLoader(da));return K.startFileScripts(la(ca,ma,ja??null,!!ua,Ga>>>0))};const ra=K.WebGL2Renderer.prototype.clear;K.WebGL2Renderer.prototype.clear=function(){Ua(this.W);const ca=this.G;if(this.Ta!=ca.width||this.Sa!=ca.height)this.resize(ca.width,ca.height),this.Ta=ca.width,this.Sa=ca.height;ra.call(this)};K.decodeImage=function(ca,da,ia=null){ca=K.decodeWebGL2Image(ca,ia??null);da(ca)};let ya=K.Renderer.prototype.align;K.Renderer.prototype.align=
function(ca,da,ia,ja,ua=1){ya.call(this,ca,da,ia,ja,ua)}};var Ya="./this.program";wa&&(_scriptName=self.location.href);var Za="",$a,ab;
if(qa||wa){try{Za=(new URL(".",_scriptName)).href}catch{}wa&&(ab=e=>{var k=new XMLHttpRequest;k.open("GET",e,!1);k.responseType="arraybuffer";k.send(null);return new Uint8Array(k.response)});$a=async e=>{if(bb(e))return new Promise((n,w)=>{var B=new XMLHttpRequest;B.open("GET",e,!0);B.responseType="arraybuffer";B.onload=()=>{200==B.status||0==B.status&&B.response?n(B.response):w(B.status)};B.onerror=w;B.send(null)});var k=await fetch(e,{credentials:"same-origin"});if(k.ok)return k.arrayBuffer();throw Error(k.status+
" : "+k.url);}}var cb=console.log.bind(console),fb=console.error.bind(console),gb,kb=!1,bb=e=>e.startsWith("file://"),lb,mb,nb,qb,rb,sb,M,tb,xb,yb,zb=!1;function Ab(){var e=Bb.buffer;K.HEAP8=nb=new Int8Array(e);rb=new Int16Array(e);K.HEAPU8=qb=new Uint8Array(e);K.HEAPU16=sb=new Uint16Array(e);K.HEAP32=M=new Int32Array(e);K.HEAPU32=tb=new Uint32Array(e);K.HEAPF32=xb=new Float32Array(e);yb=new Float64Array(e)}
function Ib(e){K.onAbort?.(e);e="Aborted("+e+")";fb(e);kb=!0;e=new WebAssembly.RuntimeError(e+". Build with -sASSERTIONS for more info.");mb?.(e);throw e;}var Jb;async function Kb(e){if(!gb)try{var k=await $a(e);return new Uint8Array(k)}catch{}if(e==Jb&&gb)e=new Uint8Array(gb);else if(ab)e=ab(e);else throw"both async and sync fetching of the wasm failed";return e}
async function Lb(e,k){try{var n=await Kb(e);return await WebAssembly.instantiate(n,k)}catch(w){fb(`failed to asynchronously prepare wasm: ${w}`),Ib(w)}}async function Mb(e){var k=Jb;if(!gb&&!bb(k))try{var n=fetch(k,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(n,e)}catch(w){fb(`wasm streaming compile failed: ${w}`),fb("falling back to ArrayBuffer instantiation")}return Lb(k,e)}
var Nb,Ob,Pb=e=>{for(;0<e.length;)e.shift()(K)},Qb=[],Rb=[],Sb=()=>{var e=K.preRun.shift();Rb.push(e)},Ub=e=>Tb(e),Wb=()=>Vb(),cc=globalThis.TextDecoder&&new TextDecoder,dc=(e,k,n,w)=>{n=k+n;if(w)return n;for(;e[k]&&!(k>=n);)++k;return k},ec=(e,k=0,n,w)=>{n=dc(e,k,n,w);if(16<n-k&&e.buffer&&cc)return cc.decode(e.subarray(k,n));for(w="";k<n;){var B=e[k++];if(B&128){var D=e[k++]&63;if(192==(B&224))w+=String.fromCharCode((B&31)<<6|D);else{var G=e[k++]&63;B=224==(B&240)?(B&15)<<12|D<<6|G:(B&7)<<18|D<<
12|G<<6|e[k++]&63;65536>B?w+=String.fromCharCode(B):(B-=65536,w+=String.fromCharCode(55296|B>>10,56320|B&1023))}}else w+=String.fromCharCode(B)}return w},fc=(e,k)=>Object.defineProperty(k,"name",{value:e}),gc=[],hc=[0,1,,1,null,1,!0,1,!1,1],ic=class extends Error{constructor(e){super(e);this.name="BindingError"}},jc=e=>{if(!e)throw new ic(`Cannot use deleted val. handle = ${e}`);return hc[e]},kc=e=>{switch(e){case void 0:return 2;case null:return 4;case !0:return 6;case !1:return 8;default:const k=
gc.pop()||hc.length;hc[k]=e;hc[k+1]=1;return k}};class lc extends Error{}
var mc=e=>{for(var k="";;){var n=qb[e++];if(!n)return k;k+=String.fromCharCode(n)}},nc={},oc=(e,k)=>{if(void 0===k)throw new ic("ptr should not be undefined");for(;e.C;)k=e.va(k),e=e.C;return k},pc={},Jc=e=>{e=Hc(e);var k=mc(e);Ic(e);return k},Kc=(e,k)=>{var n=pc[e];if(void 0===n)throw e=`${k} has unknown type ${Jc(e)}`,new ic(e);return n},Lc=()=>{},Mc=!1,Nc=e=>{if(!globalThis.FinalizationRegistry)return Nc=k=>k,e;Mc=new FinalizationRegistry(k=>{k=k.m;--k.count.value;0===k.count.value&&(k.D?k.K.P(k.D):
k.v.o.P(k.u))});Nc=k=>{var n=k.m;n.D&&Mc.register(k,{m:n},k);return k};Lc=k=>{Mc.unregister(k)};return Nc(e)},Oc={},Pc=e=>{for(;e.length;){var k=e.pop();e.pop()(k)}};function Qc(e){return this.s(tb[e>>2])}
var Rc={},Sc={},Tc=class extends Error{constructor(e){super(e);this.name="InternalError"}},Vc=(e,k,n)=>{function w(E){E=n(E);if(E.length!==e.length)throw new Tc("Mismatched type converter count");for(var J=0;J<e.length;++J)Uc(e[J],E[J])}e.forEach(E=>Sc[E]=k);var B=Array(k.length),D=[],G=0;for(let [E,J]of k.entries())pc.hasOwnProperty(J)?B[E]=pc[J]:(D.push(J),Rc.hasOwnProperty(J)||(Rc[J]=[]),Rc[J].push(()=>{B[E]=pc[J];++G;G===D.length&&w(B)}));0===D.length&&w(B)};
function Wc(e,k,n={}){var w=k.name;if(!e)throw new ic(`type "${w}" must have a positive integer typeid pointer`);if(pc.hasOwnProperty(e)){if(n.Gc)return;throw new ic(`Cannot register type '${w}' twice`);}pc[e]=k;delete Sc[e];Rc.hasOwnProperty(e)&&(k=Rc[e],delete Rc[e],k.forEach(B=>B()))}function Uc(e,k,n={}){return Wc(e,k,n)}var Xc=e=>{throw new ic(e.m.v.o.name+" instance already deleted");},Yc=[];function Zc(){}
var $c={},ad=(e,k,n)=>{if(void 0===e[k].A){var w=e[k];e[k]=function(...B){if(!e[k].A.hasOwnProperty(B.length))throw new ic(`Function '${n}' called with an invalid number of arguments (${B.length}) - expects one of (${e[k].A})!`);return e[k].A[B.length].apply(this,B)};e[k].A=[];e[k].A[w.T]=w}},bd=(e,k,n)=>{if(K.hasOwnProperty(e)){if(void 0===n||void 0!==K[e].A&&void 0!==K[e].A[n])throw new ic(`Cannot register public name '${e}' twice`);ad(K,e,e);if(K[e].A.hasOwnProperty(n))throw new ic(`Cannot register multiple overloads of a function with the same number of arguments (${n})!`);
K[e].A[n]=k}else K[e]=k,K[e].T=n},cd=e=>{e=e.replace(/[^a-zA-Z0-9_]/g,"$");var k=e.charCodeAt(0);return 48<=k&&57>=k?`_${e}`:e};function dd(e,k,n,w,B,D,G,E){this.name=e;this.constructor=k;this.O=n;this.P=w;this.C=B;this.xc=D;this.va=G;this.pc=E;this.Db=[]}
var ed=(e,k,n)=>{for(;k!==n;){if(!k.va)throw new ic(`Expected null or instance of ${n.name}, got an instance of ${k.name}`);e=k.va(e);k=k.C}return e},fd=e=>{if(null===e)return"null";var k=typeof e;return"object"===k||"array"===k||"function"===k?e.toString():""+e};
function gd(e,k){if(null===k){if(this.Ya)throw new ic(`null is not a valid ${this.name}`);return 0}if(!k.m)throw new ic(`Cannot pass "${fd(k)}" as a ${this.name}`);if(!k.m.u)throw new ic(`Cannot pass deleted object as a pointer of type ${this.name}`);return ed(k.m.u,k.m.v.o,this.o)}
function yd(e,k){if(null===k){if(this.Ya)throw new ic(`null is not a valid ${this.name}`);if(this.Ia){var n=this.fb();null!==e&&e.push(this.P,n);return n}return 0}if(!k||!k.m)throw new ic(`Cannot pass "${fd(k)}" as a ${this.name}`);if(!k.m.u)throw new ic(`Cannot pass deleted object as a pointer of type ${this.name}`);if(!this.Ha&&k.m.v.Ha)throw new ic(`Cannot convert argument of type ${k.m.K?k.m.K.name:k.m.v.name} to parameter type ${this.name}`);n=ed(k.m.u,k.m.v.o,this.o);if(this.Ia){if(void 0===
k.m.D)throw new ic("Passing raw pointer to smart pointer is illegal");switch(this.fl){case 0:if(k.m.K===this)n=k.m.D;else throw new ic(`Cannot convert argument of type ${k.m.K?k.m.K.name:k.m.v.name} to parameter type ${this.name}`);break;case 1:n=k.m.D;break;case 2:if(k.m.K===this)n=k.m.D;else{var w=k.clone();n=this.Xc(n,kc(()=>w["delete"]()));null!==e&&e.push(this.P,n)}break;default:throw new ic("Unsupported sharing policy");}}return n}
function zd(e,k){if(null===k){if(this.Ya)throw new ic(`null is not a valid ${this.name}`);return 0}if(!k.m)throw new ic(`Cannot pass "${fd(k)}" as a ${this.name}`);if(!k.m.u)throw new ic(`Cannot pass deleted object as a pointer of type ${this.name}`);if(k.m.v.Ha)throw new ic(`Cannot convert argument of type ${k.m.v.name} to parameter type ${this.name}`);return ed(k.m.u,k.m.v.o,this.o)}
var Ad=(e,k,n)=>{if(k===n)return e;if(void 0===n.C)return null;e=Ad(e,k,n.C);return null===e?null:n.pc(e)},Bd=(e,k)=>{k=oc(e,k);return nc[k]},Cd=(e,k)=>{if(!k.v||!k.u)throw new Tc("makeClassHandle requires ptr and ptrType");if(!!k.K!==!!k.D)throw new Tc("Both smartPtrType and smartPtr must be specified");k.count={value:1};return Nc(Object.create(e,{m:{value:k,writable:!0}}))};
function Dd(e,k,n,w,B,D,G,E,J,P,S){this.name=e;this.o=k;this.Ya=n;this.Ha=w;this.Ia=B;this.Sc=D;this.fl=G;this.Fb=E;this.fb=J;this.Xc=P;this.P=S;B||void 0!==k.C?this.B=yd:(this.B=w?gd:zd,this.H=null)}
var Ed=(e,k,n)=>{if(!K.hasOwnProperty(e))throw new Tc("Replacing nonexistent public symbol");void 0!==K[e].A&&void 0!==n?K[e].A[n]=k:(K[e]=k,K[e].T=n)},Fd={},Hd=(e,k,n=[])=>{e.includes("j")?(e=e.replace(/p/g,"i"),k=(0,Fd[e])(k,...n)):k=Gd.get(k)(...n);return k},Id=(e,k)=>(...n)=>Hd(e,k,n),Jd=(e,k)=>{e=mc(e);var n=e.includes("j")?Id(e,k):Gd.get(k);if("function"!=typeof n)throw new ic(`unknown function pointer with signature ${e}: ${k}`);return n};class Kd extends Error{}
var Ld=(e,k)=>{function n(D){B[D]||pc[D]||(Sc[D]?Sc[D].forEach(n):(w.push(D),B[D]=!0))}var w=[],B={};k.forEach(n);throw new Kd(`${e}: `+w.map(Jc).join([", "]));};function Md(e){for(var k=1;k<e.length;++k)if(null!==e[k]&&void 0===e[k].H)return!0;return!1}
function Nd(e,k,n,w,B){var D=k.length;if(2>D)throw new ic("argTypes array size mismatch! Must at least get return value and 'this' types!");var G=null!==k[1]&&null!==n,E=Md(k),J=!k[0].Ic,P=D-2,S=Array(P),U=[],V=[];return fc(e,function(...la){V.length=0;U.length=G?2:1;U[0]=B;if(G){var ra=k[1].B(V,this);U[1]=ra}for(var ya=0;ya<P;++ya)S[ya]=k[ya+2].B(V,la[ya]),U.push(S[ya]);la=w(...U);if(E)Pc(V);else for(ya=G?1:2;ya<k.length;ya++){var ca=1===ya?ra:S[ya-2];null!==k[ya].H&&k[ya].H(ca)}ra=J?k[0].s(la):
void 0;return ra})}
var Od=(e,k)=>{for(var n=[],w=0;w<e;w++)n.push(tb[k+4*w>>2]);return n},Pd=e=>{e=e.trim();const k=e.indexOf("(");return-1===k?e:e.slice(0,k)},Qd=(e,k,n)=>{if(!(e instanceof Object))throw new ic(`${n} with invalid "this": ${e}`);if(!(e instanceof k.o.constructor))throw new ic(`${n} incompatible with "this" of type ${e.constructor.name}`);if(!e.m.u)throw new ic(`cannot call emscripten binding method ${n} on deleted object`);return ed(e.m.u,e.m.v.o,k.o)},Rd=e=>{9<e&&0===--hc[e+1]&&(hc[e]=void 0,gc.push(e))},
Sd={name:"emscripten::val",s:e=>{var k=jc(e);Rd(e);return k},B:(e,k)=>kc(k),J:Qc,H:null},Td=(e,k,n)=>{switch(k){case 1:return n?function(w){return this.s(nb[w])}:function(w){return this.s(qb[w])};case 2:return n?function(w){return this.s(rb[w>>1])}:function(w){return this.s(sb[w>>1])};case 4:return n?function(w){return this.s(M[w>>2])}:function(w){return this.s(tb[w>>2])};default:throw new TypeError(`invalid integer width (${k}): ${e}`);}},Ud=(e,k)=>{switch(k){case 4:return function(n){return this.s(xb[n>>
2])};case 8:return function(n){return this.s(yb[n>>3])};default:throw new TypeError(`invalid float width (${k}): ${e}`);}},Vd=(e,k,n)=>{switch(k){case 1:return n?w=>nb[w]:w=>qb[w];case 2:return n?w=>rb[w>>1]:w=>sb[w>>1];case 4:return n?w=>M[w>>2]:w=>tb[w>>2];default:throw new TypeError(`invalid integer width (${k}): ${e}`);}},Wd=(e,k,n)=>{var w=qb;if(!(0<n))return 0;var B=k;n=k+n-1;for(var D=0;D<e.length;++D){var G=e.codePointAt(D);if(127>=G){if(k>=n)break;w[k++]=G}else if(2047>=G){if(k+1>=n)break;
w[k++]=192|G>>6;w[k++]=128|G&63}else if(65535>=G){if(k+2>=n)break;w[k++]=224|G>>12;w[k++]=128|G>>6&63;w[k++]=128|G&63}else{if(k+3>=n)break;w[k++]=240|G>>18;w[k++]=128|G>>12&63;w[k++]=128|G>>6&63;w[k++]=128|G&63;D++}}w[k]=0;return k-B},Xd=e=>{for(var k=0,n=0;n<e.length;++n){var w=e.charCodeAt(n);127>=w?k++:2047>=w?k+=2:55296<=w&&57343>=w?(k+=4,++n):k+=3}return k},Yd=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,Zd=(e,k,n)=>{e>>=1;k=dc(sb,e,k/2,n);if(16<k-e&&Yd)return Yd.decode(sb.subarray(e,
k));for(n="";e<k;++e)n+=String.fromCharCode(sb[e]);return n},$d=(e,k,n)=>{n??=2147483647;if(2>n)return 0;n-=2;var w=k;n=n<2*e.length?n/2:e.length;for(var B=0;B<n;++B)rb[k>>1]=e.charCodeAt(B),k+=2;rb[k>>1]=0;return k-w},ae=e=>2*e.length,be=(e,k,n)=>{var w="";e>>=2;for(var B=0;!(B>=k/4);B++){var D=tb[e+B];if(!D&&!n)break;w+=String.fromCodePoint(D)}return w},ce=(e,k,n)=>{n??=2147483647;if(4>n)return 0;var w=k;n=w+n-4;for(var B=0;B<e.length;++B){var D=e.codePointAt(B);65535<D&&B++;M[k>>2]=D;k+=4;if(k+
4>n)break}M[k>>2]=0;return k-w},de=e=>{for(var k=0,n=0;n<e.length;++n)65535<e.codePointAt(n)&&n++,k+=4;return k},ee=[],fe=e=>{var k=ee.length;ee.push(e);return k},ge=(e,k)=>{for(var n=Array(e),w=0;w<e;++w)n[w]=Kc(tb[k+4*w>>2],`parameter ${w}`);return n},he={},ie=e=>{var k=he[e];return void 0===k?mc(e):k},je=[0,31,60,91,121,152,182,213,244,274,305,335],ke=[0,31,59,90,120,151,181,212,243,273,304,334],le=[],me=e=>{e.kl=e.getExtension("WEBGL_draw_instanced_base_vertex_base_instance")},ne=e=>{e.ol=e.getExtension("WEBGL_multi_draw_instanced_base_vertex_base_instance")},
Y,oe=e=>{var k="EXT_color_buffer_float EXT_conservative_depth EXT_disjoint_timer_query_webgl2 EXT_texture_norm16 NV_shader_noperspective_interpolation WEBGL_clip_cull_distance EXT_clip_control EXT_color_buffer_half_float EXT_depth_clamp EXT_float_blend EXT_polygon_offset_clamp EXT_texture_compression_bptc EXT_texture_compression_rgtc EXT_texture_filter_anisotropic KHR_parallel_shader_compile OES_texture_float_linear WEBGL_blend_func_extended WEBGL_compressed_texture_astc WEBGL_compressed_texture_etc WEBGL_compressed_texture_etc1 WEBGL_compressed_texture_s3tc WEBGL_compressed_texture_s3tc_srgb WEBGL_debug_renderer_info WEBGL_debug_shaders WEBGL_lose_context WEBGL_multi_draw WEBGL_polygon_mode".split(" ");
return(e.getSupportedExtensions()||[]).filter(n=>k.includes(n))},pe=1,qe=[],re=[],se=[],te=[],ue=[],ve=[],we=[],Xa=[],xe=[],ye=[],ze={},Ae={},Be=4,Ce=0,De=e=>{for(var k=pe++,n=e.length;n<k;n++)e[n]=null;return k},Re=(e,k,n,w)=>{for(var B=0;B<e;B++){var D=Y[n](),G=D&&De(w);D?(D.name=G,w[G]=D):Qe||=1282;M[k+4*B>>2]=G}},Va=(e,k)=>{var n=De(Xa),w={handle:n,attributes:k,version:k.nl,F:e};e.canvas&&(e.canvas.Tb=w);Xa[n]=w;if("undefined"==typeof k.qc||k.qc)if((e=w)||(e=Wa),!e.Hc){e.Hc=!0;k=e.F;k.Mc=k.getExtension("WEBGL_multi_draw");
k.tc=k.getExtension("EXT_polygon_offset_clamp");k.sc=k.getExtension("EXT_clip_control");k.il=k.getExtension("WEBGL_polygon_mode");me(k);ne(k);2<=e.version&&(k.sb=k.getExtension("EXT_disjoint_timer_query_webgl2"));if(2>e.version||!k.sb)k.sb=k.getExtension("EXT_disjoint_timer_query");for(var B of oe(k))B.includes("lose_context")||B.includes("debug")||k.getExtension(B)}return n},Ua=e=>{Wa=Xa[e];K.ctx=Y=Wa?.F;return!(e&&!Y)},Qe,Wa,Se={},Ue=()=>{if(!Te){var e={USER:"web_user",LOGNAME:"web_user",PATH:"/",
PWD:"/",HOME:"/home/web_user",LANG:(globalThis.navigator?.language??"C").replace("-","_")+".UTF-8",_:Ya||"./this.program"},k;for(k in Se)void 0===Se[k]?delete e[k]:e[k]=Se[k];var n=[];for(k in e)n.push(`${k}=${e[k]}`);Te=n}return Te},Te,Ve=[null,[],[]],We=[],Xe=()=>{var e=oe(Y);return e=e.concat(e.map(k=>"GL_"+k))},Ye=(e,k,n)=>{if(k){var w=void 0;switch(e){case 36346:w=1;break;case 36344:0!=n&&1!=n&&(Qe||=1280);return;case 34814:case 36345:w=0;break;case 34466:var B=Y.getParameter(34467);w=B?B.length:
0;break;case 33309:if(2>Wa.version){Qe||=1282;return}w=Xe().length;break;case 33307:case 33308:if(2>Wa.version){Qe||=1280;return}w=33307==e?3:0}if(void 0===w)switch(B=Y.getParameter(e),typeof B){case "number":w=B;break;case "boolean":w=B?1:0;break;case "string":Qe||=1280;return;case "object":if(null===B)switch(e){case 34964:case 35725:case 34965:case 36006:case 36007:case 32873:case 34229:case 36662:case 36663:case 35053:case 35055:case 36010:case 35097:case 35869:case 32874:case 36389:case 35983:case 35368:case 34068:w=
0;break;default:Qe||=1280;return}else{if(B instanceof Float32Array||B instanceof Uint32Array||B instanceof Int32Array||B instanceof Array){for(e=0;e<B.length;++e)switch(n){case 0:M[k+4*e>>2]=B[e];break;case 2:xb[k+4*e>>2]=B[e];break;case 4:nb[k+e]=B[e]?1:0}return}try{w=B.name|0}catch(D){Qe||=1280;fb(`GL_INVALID_ENUM in glGet${n}v: Unknown object returned from WebGL getParameter(${e})! (error: ${D})`);return}}break;default:Qe||=1280;fb(`GL_INVALID_ENUM in glGet${n}v: Native code calling glGet${n}v(${e}) and it returns ${B} of type ${typeof B}!`);
return}switch(n){case 1:n=w;tb[k>>2]=n;tb[k+4>>2]=(n-tb[k>>2])/4294967296;break;case 0:M[k>>2]=w;break;case 2:xb[k>>2]=w;break;case 4:nb[k]=w?1:0}}else Qe||=1281},$e=e=>{var k=Xd(e)+1,n=Ze(k);n&&Wd(e,n,k);return n},af=e=>"]"==e.slice(-1)&&e.lastIndexOf("["),bf=e=>{var k=e.ua,n=e.Nb,w;if(!k){e.ua=k={};e.Mb={};var B=Y.getProgramParameter(e,35718);for(w=0;w<B;++w){var D=Y.getActiveUniform(e,w);var G=D.name;D=D.size;var E=af(G);E=0<E?G.slice(0,E):G;var J=e.jb;e.jb+=D;n[E]=[D,J];for(G=0;G<D;++G)k[J]=G,
e.Mb[J++]=E}}},cf=e=>{var k=Y.oc;if(k){var n=k.ua[e];"number"==typeof n&&(k.ua[e]=n=Y.getUniformLocation(k,k.Mb[e]+(0<n?`[${n}]`:"")));return n}Qe||=1282},df=e=>{e-=5120;return 0==e?nb:1==e?qb:2==e?rb:4==e?M:6==e?xb:5==e||28922==e||28520==e||30779==e||30782==e?tb:sb},ef=(e,k,n,w,B)=>{e=df(e);k=w*((Ce||n)*({5:3,6:4,8:2,29502:3,29504:4,26917:2,26918:2,29846:3,29847:4}[k-6402]||1)*e.BYTES_PER_ELEMENT+Be-1&-Be);return e.subarray(B>>>31-Math.clz32(e.BYTES_PER_ELEMENT),B+k>>>31-Math.clz32(e.BYTES_PER_ELEMENT))},
gf=e=>ff(e);
(()=>{let e=Zc.prototype;Object.assign(e,{isAliasOf:function(n){if(!(this instanceof Zc&&n instanceof Zc))return!1;var w=this.m.v.o,B=this.m.u;n.m=n.m;var D=n.m.v.o;for(n=n.m.u;w.C;)B=w.va(B),w=w.C;for(;D.C;)n=D.va(n),D=D.C;return w===D&&B===n},clone:function(){this.m.u||Xc(this);if(this.m.ha)return this.m.count.value+=1,this;var n=Nc,w=Object,B=w.create,D=Object.getPrototypeOf(this),G=this.m;n=n(B.call(w,D,{m:{value:{count:G.count,ma:G.ma,ha:G.ha,u:G.u,v:G.v,D:G.D,K:G.K}}}));n.m.count.value+=1;n.m.ma=
!1;return n},["delete"](){this.m.u||Xc(this);if(this.m.ma&&!this.m.ha)throw new ic("Object already scheduled for deletion");Lc(this);var n=this.m;--n.count.value;0===n.count.value&&(n.D?n.K.P(n.D):n.v.o.P(n.u));this.m.ha||(this.m.D=void 0,this.m.u=void 0)},isDeleted:function(){return!this.m.u},deleteLater:function(){this.m.u||Xc(this);if(this.m.ma&&!this.m.ha)throw new ic("Object already scheduled for deletion");Yc.push(this);this.m.ma=!0;return this}});const k=Symbol.dispose;k&&(e[k]=e["delete"])})();
Object.assign(Dd.prototype,{yc(e){this.Fb&&(e=this.Fb(e));return e},rb(e){this.P?.(e)},J:Qc,s:function(e){function k(){return this.Ia?Cd(this.o.O,{v:this.Sc,u:n,K:this,D:e}):Cd(this.o.O,{v:this,u:e})}var n=this.yc(e);if(!n)return this.rb(e),null;var w=Bd(this.o,n);if(void 0!==w){if(0===w.m.count.value)return w.m.u=n,w.m.D=e,w.clone();w=w.clone();this.rb(e);return w}w=this.o.xc(n);w=$c[w];if(!w)return k.call(this);w=this.Ha?w.mc:w.pointerType;var B=Ad(n,this.o,w.o);return null===B?k.call(this):this.Ia?
Cd(w.o.O,{v:w,u:B,K:this,D:e}):Cd(w.o.O,{v:w,u:B})}});for(let e=0;32>e;++e)We.push(Array(e));K.print&&(cb=K.print);K.printErr&&(fb=K.printErr);K.wasmBinary&&(gb=K.wasmBinary);K.thisProgram&&(Ya=K.thisProgram);if(K.preInit)for("function"==typeof K.preInit&&(K.preInit=[K.preInit]);0<K.preInit.length;)K.preInit.shift()();
var lf={427353:()=>{K.onAssetChange&&K.onAssetChange()},427411:(e,k,n,w,B)=>{if("undefined"===typeof window||void 0===(window.AudioContext||window.webkitAudioContext))return 0;if("undefined"===typeof window.miniaudio){window.miniaudio={referenceCount:0};window.miniaudio.device_type={};window.miniaudio.device_type.playback=e;window.miniaudio.device_type.capture=k;window.miniaudio.device_type.duplex=n;window.miniaudio.device_state={};window.miniaudio.device_state.stopped=w;window.miniaudio.device_state.started=
B;let D=window.miniaudio;D.devices=[];D.track_device=function(G){for(var E=0;E<D.devices.length;++E)if(null==D.devices[E])return D.devices[E]=G,E;D.devices.push(G);return D.devices.length-1};D.untrack_device_by_index=function(G){for(D.devices[G]=null;0<D.devices.length;)if(null==D.devices[D.devices.length-1])D.devices.pop();else break};D.untrack_device=function(G){for(var E=0;E<D.devices.length;++E)if(D.devices[E]==G)return D.untrack_device_by_index(E)};D.get_device_by_index=function(G){return D.devices[G]};
D.unlock_event_types=["touchend","click"];D.unlock=function(){for(var G=0;G<D.devices.length;++G){var E=D.devices[G];null!=E&&null!=E.L&&E.state===D.device_state.started&&E.L.resume().then(()=>{hf(E.Bb)},J=>{console.error("Failed to resume audiocontext",J)})}D.unlock_event_types.map(function(J){document.removeEventListener(J,D.unlock,!0)})};D.unlock_event_types.map(function(G){document.addEventListener(G,D.unlock,!0)})}window.miniaudio.referenceCount+=1;return 1},429589:()=>{"undefined"!==typeof window.miniaudio&&
(window.miniaudio.unlock_event_types.map(function(e){document.removeEventListener(e,window.miniaudio.unlock,!0)}),--window.miniaudio.referenceCount,0===window.miniaudio.referenceCount&&delete window.miniaudio)},429893:()=>void 0!==navigator.mediaDevices&&void 0!==navigator.mediaDevices.getUserMedia,429997:()=>{try{var e=new (window.AudioContext||window.webkitAudioContext),k=e.sampleRate;e.close();return k}catch(n){return 0}},430168:(e,k,n,w,B,D)=>{if("undefined"===typeof window.miniaudio)return-1;
var G={},E={};e==window.miniaudio.device_type.playback&&0!=n&&(E.sampleRate=n);G.L=new (window.AudioContext||window.webkitAudioContext)(E);G.L.suspend();G.state=window.miniaudio.device_state.stopped;n=0;e!=window.miniaudio.device_type.playback&&(n=k);G.V=G.L.createScriptProcessor(w,n,k);G.V.onaudioprocess=function(J){if(null==G.pa||0==G.pa.length||G.pa.buffer!==xb.buffer)G.pa=new Float32Array(xb.buffer,Number(B),w*k);if(e==window.miniaudio.device_type.capture||e==window.miniaudio.device_type.duplex){for(var P=
0;P<k;P+=1)for(var S=J.inputBuffer.getChannelData(P),U=G.pa,V=0;V<w;V+=1)U[V*k+P]=S[V];jf(D,w,B)}if(e==window.miniaudio.device_type.playback||e==window.miniaudio.device_type.duplex)for(kf(D,w,B),P=0;P<J.outputBuffer.numberOfChannels;++P)for(S=J.outputBuffer.getChannelData(P),U=G.pa,V=0;V<w;V+=1)S[V]=U[V*k+P];else for(P=0;P<J.outputBuffer.numberOfChannels;++P)J.outputBuffer.getChannelData(P).fill(0)};e!=window.miniaudio.device_type.capture&&e!=window.miniaudio.device_type.duplex||navigator.mediaDevices.getUserMedia({audio:!0,
video:!1}).then(function(J){G.Pa=G.L.createMediaStreamSource(J);G.Pa.connect(G.V);G.V.connect(G.L.destination)}).catch(function(J){console.log("Failed to get user media: "+J)});e==window.miniaudio.device_type.playback&&G.V.connect(G.L.destination);G.Bb=D;return window.miniaudio.track_device(G)},433112:e=>window.miniaudio.get_device_by_index(e).L.sampleRate,433185:e=>{e=window.miniaudio.get_device_by_index(e);void 0!==e.V&&(e.V.onaudioprocess=function(){},e.V.disconnect(),e.V=void 0);void 0!==e.Pa&&
(e.Pa.disconnect(),e.Pa=void 0);e.L.close();e.L=void 0;e.Bb=void 0},433585:e=>{window.miniaudio.untrack_device_by_index(e)},433635:e=>{e=window.miniaudio.get_device_by_index(e);e.L.resume();e.state=window.miniaudio.device_state.started},433774:e=>{e=window.miniaudio.get_device_by_index(e);e.L.suspend();e.state=window.miniaudio.device_state.stopped}},Ic,Ze,Hc,mf,nf,of,pf,qf,rf,sf,tf,uf,vf,wf,hf,jf,kf,xf,yf,Tb,ff,Vb,Bb,Gd,Af={__syscall_fcntl64:function(){return 0},__syscall_ioctl:function(){return 0},
__syscall_openat:function(){},_abort_js:()=>Ib(""),_embind_create_inheriting_constructor:(e,k,n)=>{e=mc(e);k=Kc(k,"wrapper");n=jc(n);var w=k.o,B=w.O,D=w.C.O,G=w.C.constructor;e=fc(e,function(...E){for(var J of w.C.Db)if(this[J]===D[J])throw new lc(`Pure virtual function ${J} must be implemented in JavaScript`);Object.defineProperty(this,"__parent",{value:B});this.__construct(...E)});B.__construct=function(...E){if(this===B)throw new ic("Pass correct 'this' to __construct");E=G.implement(this,...E);
Lc(E);var J=E.m;E.notifyOnDestruction();J.ha=!0;Object.defineProperties(this,{m:{value:J}});Nc(this);E=J.u;E=oc(w,E);if(nc.hasOwnProperty(E))throw new ic(`Tried to register registered instance: ${E}`);nc[E]=this};B.__destruct=function(){if(this===B)throw new ic("Pass correct 'this' to __destruct");Lc(this);var E=this.m.u;E=oc(w,E);if(nc.hasOwnProperty(E))delete nc[E];else throw new ic(`Tried to unregister unregistered instance: ${E}`);};e.prototype=Object.create(B);Object.assign(e.prototype,n);return kc(e)},
_embind_finalize_value_object:e=>{var k=Oc[e];delete Oc[e];var n=k.fb,w=k.P,B=k.tb,D=B.map(G=>G.Bc).concat(B.map(G=>G.dl));Vc([e],D,G=>{var E={},J,P;for([J,P]of B.entries()){const S=G[J],U=P.zc,V=P.Ac,la=G[J+B.length],ra=P.cl,ya=P.el;E[P.uc]={read:ca=>S.s(U(V,ca)),write:(ca,da)=>{var ia=[];ra(ya,ca,la.B(ia,da));Pc(ia)},optional:S.optional}}return[{name:k.name,s:S=>{var U={},V;for(V in E)U[V]=E[V].read(S);w(S);return U},B:(S,U)=>{for(var V in E)if(!(V in U||E[V].optional))throw new TypeError(`Missing field: "${V}"`);
var la=n();for(V in E)E[V].write(la,U[V]);null!==S&&S.push(w,la);return la},J:Qc,H:w}]})},_embind_register_bigint:()=>{},_embind_register_bool:(e,k,n,w)=>{k=mc(k);Uc(e,{name:k,s:function(B){return!!B},B:function(B,D){return D?n:w},J:function(B){return this.s(qb[B])},H:null})},_embind_register_class:(e,k,n,w,B,D,G,E,J,P,S,U,V)=>{S=mc(S);D=Jd(B,D);E&&=Jd(G,E);P&&=Jd(J,P);V=Jd(U,V);var la=cd(S);bd(la,function(){Ld(`Cannot construct ${S} due to unbound types`,[w])});Vc([e,k,n],w?[w]:[],ra=>{ra=ra[0];
if(w){var ya=ra.o;var ca=ya.O}else ca=Zc.prototype;ra=fc(S,function(...ua){if(Object.getPrototypeOf(this)!==da)throw new ic(`Use 'new' to construct ${S}`);if(void 0===ia.X)throw new ic(`${S} has no accessible constructor`);var Ga=ia.X[ua.length];if(void 0===Ga)throw new ic(`Tried to invoke ctor of ${S} with invalid number of parameters (${ua.length}) - expected (${Object.keys(ia.X).toString()}) parameters instead!`);return Ga.apply(this,ua)});var da=Object.create(ca,{constructor:{value:ra}});ra.prototype=
da;var ia=new dd(S,ra,da,V,ya,D,E,P);if(ia.C){var ja;(ja=ia.C).xa??(ja.xa=[]);ia.C.xa.push(ia)}ya=new Dd(S,ia,!0,!1,!1);ja=new Dd(S+"*",ia,!1,!1,!1);ca=new Dd(S+" const*",ia,!1,!0,!1);$c[e]={pointerType:ja,mc:ca};Ed(la,ra);return[ya,ja,ca]})},_embind_register_class_class_function:(e,k,n,w,B,D,G)=>{var E=Od(n,w);k=mc(k);k=Pd(k);D=Jd(B,D);Vc([],[e],J=>{function P(){Ld(`Cannot call ${S} due to unbound types`,E)}J=J[0];var S=`${J.name}.${k}`;k.startsWith("@@")&&(k=Symbol[k.substring(2)]);var U=J.o.constructor;
void 0===U[k]?(P.T=n-1,U[k]=P):(ad(U,k,S),U[k].A[n-1]=P);Vc([],E,V=>{V=Nd(S,[V[0],null].concat(V.slice(1)),null,D,G);void 0===U[k].A?(V.T=n-1,U[k]=V):U[k].A[n-1]=V;if(J.o.xa)for(const la of J.o.xa)la.constructor.hasOwnProperty(k)||(la.constructor[k]=V);return[]});return[]})},_embind_register_class_class_property:(e,k,n,w,B,D,G,E)=>{k=mc(k);D=Jd(B,D);Vc([],[e],J=>{J=J[0];var P=`${J.name}.${k}`,S={get(){Ld(`Cannot access ${P} due to unbound types`,[n])},enumerable:!0,configurable:!0};S.set=E?()=>{Ld(`Cannot access ${P} due to unbound types`,
[n])}:()=>{throw new ic(`${P} is a read-only property`);};Object.defineProperty(J.o.constructor,k,S);Vc([],[n],U=>{U=U[0];var V={get(){return U.s(D(w))},enumerable:!0};E&&(E=Jd(G,E),V.set=la=>{var ra=[];E(w,U.B(ra,la));Pc(ra)});Object.defineProperty(J.o.constructor,k,V);return[]});return[]})},_embind_register_class_constructor:(e,k,n,w,B,D)=>{var G=Od(k,n);B=Jd(w,B);Vc([],[e],E=>{E=E[0];var J=`constructor ${E.name}`;void 0===E.o.X&&(E.o.X=[]);if(void 0!==E.o.X[k-1])throw new ic(`Cannot register multiple constructors with identical number of parameters (${k-
1}) for class '${E.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);E.o.X[k-1]=()=>{Ld(`Cannot construct ${E.name} due to unbound types`,G)};Vc([],G,P=>{P.splice(1,0,null);E.o.X[k-1]=Nd(J,P,null,B,D);return[]});return[]})},_embind_register_class_function:(e,k,n,w,B,D,G,E)=>{var J=Od(n,w);k=mc(k);k=Pd(k);D=Jd(B,D);Vc([],[e],P=>{function S(){Ld(`Cannot call ${U} due to unbound types`,J)}P=P[0];var U=`${P.name}.${k}`;k.startsWith("@@")&&(k=Symbol[k.substring(2)]);
E&&P.o.Db.push(k);var V=P.o.O,la=V[k];void 0===la||void 0===la.A&&la.className!==P.name&&la.T===n-2?(S.T=n-2,S.className=P.name,V[k]=S):(ad(V,k,U),V[k].A[n-2]=S);Vc([],J,ra=>{ra=Nd(U,ra,P,D,G);void 0===V[k].A?(ra.T=n-2,V[k]=ra):V[k].A[n-2]=ra;return[]});return[]})},_embind_register_class_property:(e,k,n,w,B,D,G,E,J,P)=>{k=mc(k);B=Jd(w,B);Vc([],[e],S=>{S=S[0];var U=`${S.name}.${k}`,V={get(){Ld(`Cannot access ${U} due to unbound types`,[n,G])},enumerable:!0,configurable:!0};V.set=J?()=>Ld(`Cannot access ${U} due to unbound types`,
[n,G]):()=>{throw new ic(U+" is a read-only property");};Object.defineProperty(S.o.O,k,V);Vc([],J?[n,G]:[n],la=>{var ra=la[0],ya={get(){var da=Qd(this,S,U+" getter");return ra.s(B(D,da))},enumerable:!0};if(J){J=Jd(E,J);var ca=la[1];ya.set=function(da){var ia=Qd(this,S,U+" setter"),ja=[];J(P,ia,ca.B(ja,da));Pc(ja)}}Object.defineProperty(S.o.O,k,ya);return[]});return[]})},_embind_register_emval:e=>Uc(e,Sd),_embind_register_enum:(e,k,n,w,B)=>{k=mc(k);B=0===B?"object":1===B?"number":"string";switch(B){case "object":function G(){}G.values=
{};Uc(e,{name:k,constructor:G,valueType:B,s:function(E){return this.constructor.values[E]},B:(E,J)=>J.value,J:Td(k,n,w),H:null});bd(k,G);break;case "number":var D={};Uc(e,{name:k,$a:D,valueType:B,s:E=>E,B:(E,J)=>J,J:Td(k,n,w),H:null});bd(k,D);delete K[k].T;break;case "string":D={},Uc(e,{name:k,Pb:{},Ib:{},$a:D,valueType:B,s:function(E){return this.Ib[E]},B:function(E,J){return this.Pb[J]},J:Td(k,n,w),H:null}),bd(k,D),delete K[k].T}},_embind_register_enum_value:(e,k,n)=>{var w=Kc(e,"enum");k=mc(k);
switch(w.valueType){case "object":e=w.constructor;w=Object.create(w.constructor.prototype,{value:{value:n},constructor:{value:fc(`${w.name}_${k}`,function(){})}});e.values[n]=w;e[k]=w;break;case "number":w.$a[k]=n;break;case "string":w.Pb[k]=n,w.Ib[n]=k,w.$a[k]=k}},_embind_register_float:(e,k,n)=>{k=mc(k);Uc(e,{name:k,s:w=>w,B:(w,B)=>B,J:Ud(k,n),H:null})},_embind_register_function:(e,k,n,w,B,D)=>{var G=Od(k,n);e=mc(e);e=Pd(e);B=Jd(w,B);bd(e,function(){Ld(`Cannot call ${e} due to unbound types`,G)},
k-1);Vc([],G,E=>{Ed(e,Nd(e,[E[0],null].concat(E.slice(1)),null,B,D),k-1);return[]})},_embind_register_integer:(e,k,n,w,B)=>{k=mc(k);let D=E=>E;if(0===w){var G=32-8*n;D=E=>E<<G>>>G;B=D(B)}Uc(e,{name:k,s:D,B:(E,J)=>J,J:Vd(k,n,0!==w),H:null})},_embind_register_memory_view:(e,k,n)=>{function w(D){return new B(nb.buffer,tb[D+4>>2],tb[D>>2])}var B=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array][k];n=mc(n);Uc(e,{name:n,s:w,J:w},{Gc:!0})},_embind_register_std_string:(e,
k)=>{k=mc(k);Uc(e,{name:k,s(n){var w=(w=n+4)?ec(qb,w,tb[n>>2],!0):"";Ic(n);return w},B(n,w){w instanceof ArrayBuffer&&(w=new Uint8Array(w));var B="string"==typeof w;if(!(B||ArrayBuffer.isView(w)&&1==w.BYTES_PER_ELEMENT))throw new ic("Cannot pass non-string to std::string");var D=B?Xd(w):w.length;var G=Ze(4+D+1),E=G+4;tb[G>>2]=D;B?Wd(w,E,D+1):qb.set(w,E);null!==n&&n.push(Ic,G);return G},J:Qc,H(n){Ic(n)}})},_embind_register_std_wstring:(e,k,n)=>{n=mc(n);if(2===k){var w=Zd;var B=$d;var D=ae}else w=be,
B=ce,D=de;Uc(e,{name:n,s:G=>{var E=w(G+4,tb[G>>2]*k,!0);Ic(G);return E},B:(G,E)=>{if("string"!=typeof E)throw new ic(`Cannot pass non-string to C++ string type ${n}`);var J=D(E),P=Ze(4+J+k);tb[P>>2]=J/k;B(E,P+4,J+k);null!==G&&G.push(Ic,P);return P},J:Qc,H(G){Ic(G)}})},_embind_register_value_object:(e,k,n,w,B,D)=>{Oc[e]={name:mc(k),fb:Jd(n,w),P:Jd(B,D),tb:[]}},_embind_register_value_object_field:(e,k,n,w,B,D,G,E,J,P)=>{Oc[e].tb.push({uc:mc(k),Bc:n,zc:Jd(w,B),Ac:D,dl:G,cl:Jd(E,J),el:P})},_embind_register_void:(e,
k)=>{k=mc(k);Uc(e,{Ic:!0,name:k,s:()=>{},B:()=>{}})},_emscripten_throw_longjmp:()=>{throw Infinity;},_emval_create_invoker:(e,k,n)=>{var [w,...B]=ge(e,k),D=w.B.bind(w),G=B.map(J=>J.J.bind(J));e--;var E=Array(e);k=`methodCaller<(${B.map(J=>J.name)}) => ${w.name}>`;return fe(fc(k,(J,P,S,U)=>{for(var V=0,la=0;la<e;++la)E[la]=G[la](U+V),V+=8;switch(n){case 0:var ra=jc(J).apply(null,E);break;case 2:ra=Reflect.construct(jc(J),E);break;case 3:ra=E[0];break;case 1:ra=jc(J)[ie(P)](...E)}J=[];ra=D(J,ra);J.length&&
(tb[S>>2]=kc(J));return ra}))},_emval_decref:Rd,_emval_get_property:(e,k)=>{e=jc(e);k=jc(k);return kc(e[k])},_emval_incref:e=>{9<e&&(hc[e+1]+=1)},_emval_invoke:(e,k,n,w,B)=>ee[e](k,n,w,B),_emval_new_array:()=>kc([]),_emval_new_cstring:e=>kc(ie(e)),_emval_new_object:()=>kc({}),_emval_run_destructors:e=>{var k=jc(e);Pc(k);Rd(e)},_emval_set_property:(e,k,n)=>{e=jc(e);k=jc(k);n=jc(n);e[k]=n},_gmtime_js:function(e,k,n){e=new Date(1E3*(k+2097152>>>0<4194305-!!e?(e>>>0)+4294967296*k:NaN));M[n>>2]=e.getUTCSeconds();
M[n+4>>2]=e.getUTCMinutes();M[n+8>>2]=e.getUTCHours();M[n+12>>2]=e.getUTCDate();M[n+16>>2]=e.getUTCMonth();M[n+20>>2]=e.getUTCFullYear()-1900;M[n+24>>2]=e.getUTCDay();M[n+28>>2]=(e.getTime()-Date.UTC(e.getUTCFullYear(),0,1,0,0,0,0))/864E5|0},_localtime_js:function(e,k,n){e=new Date(1E3*(k+2097152>>>0<4194305-!!e?(e>>>0)+4294967296*k:NaN));M[n>>2]=e.getSeconds();M[n+4>>2]=e.getMinutes();M[n+8>>2]=e.getHours();M[n+12>>2]=e.getDate();M[n+16>>2]=e.getMonth();M[n+20>>2]=e.getFullYear()-1900;M[n+24>>2]=
e.getDay();k=e.getFullYear();M[n+28>>2]=(0!==k%4||0===k%100&&0!==k%400?ke:je)[e.getMonth()]+e.getDate()-1|0;M[n+36>>2]=-(60*e.getTimezoneOffset());k=(new Date(e.getFullYear(),6,1)).getTimezoneOffset();var w=(new Date(e.getFullYear(),0,1)).getTimezoneOffset();M[n+32>>2]=(k!=w&&e.getTimezoneOffset()==Math.min(w,k))|0},_timegm_js:function(e){var k=new Date(Date.UTC(M[e+20>>2]+1900,M[e+16>>2],M[e+12>>2],M[e+8>>2],M[e+4>>2],M[e>>2],0));M[e+24>>2]=k.getUTCDay();M[e+28>>2]=(k.getTime()-Date.UTC(k.getUTCFullYear(),
0,1,0,0,0,0))/864E5|0;e=k.getTime()/1E3;yf((Nb=e,1<=+Math.abs(Nb)?0<Nb?+Math.floor(Nb/4294967296)>>>0:~~+Math.ceil((Nb-+(~~Nb>>>0))/4294967296)>>>0:0));return e>>>0},_tzset_js:(e,k,n,w)=>{var B=(new Date).getFullYear(),D=(new Date(B,0,1)).getTimezoneOffset();B=(new Date(B,6,1)).getTimezoneOffset();tb[e>>2]=60*Math.max(D,B);M[k>>2]=Number(D!=B);k=G=>{var E=Math.abs(G);return`UTC${0<=G?"-":"+"}${String(Math.floor(E/60)).padStart(2,"0")}${String(E%60).padStart(2,"0")}`};e=k(D);k=k(B);B<D?(Wd(e,n,17),
Wd(k,w,17)):(Wd(e,w,17),Wd(k,n,17))},beginPixelLocalStorageWEBGL:function(e,k,n){(e=Xa[e].F.Na)&&e.beginPixelLocalStorageWEBGL(new Uint32Array(Bb.buffer,4*n,k))},clock_time_get:function(e,k,n,w){if(!(0<=e&&3>=e))return 28;e=0===e?Date.now():performance.now();e=Math.round(1E6*e);Ob=[e>>>0,(Nb=e,1<=+Math.abs(Nb)?0<Nb?+Math.floor(Nb/4294967296)>>>0:~~+Math.ceil((Nb-+(~~Nb>>>0))/4294967296)>>>0:0)];M[w>>2]=Ob[0];M[w+4>>2]=Ob[1];return 0},decode_image:function(e,k,n,w,B){var D=K.images;D||(D=new Map,K.images=
D);n=new Uint8Array(Bb.buffer,n,w);w=new Uint8Array(w);w.set(n);w=new Blob([w],{type:"image/png"});if(B)B=K.imageBlobs,B||(B=new Map,K.imageBlobs=B),B.set(k,w),K.riveReplayWorkerDecodeImage(e,k,w);else{var G=new Image;D.set(k,G);G.src=URL.createObjectURL(w);G.onload=function(){K._setWebImage(e,G.width,G.height)};G.onerror=function(){K._riveWebImageUndecodable(e)}}},delete_image:function(e){var k=K.images,n=k&&k.get(e);n&&(n.close&&n.close(),k.delete(e));(k=K.imageBlobs)&&k.delete(e)},emscripten_asm_const_int:(e,
k,n)=>{le.length=0;for(var w;w=qb[k++];){var B=105!=w;B&=112!=w;n+=B&&n%8?4:0;le.push(112==w?tb[n>>2]:105==w?M[n>>2]:yb[n>>3]);n+=B?8:4}return lf[e](...le)},emscripten_date_now:()=>Date.now(),emscripten_get_now:()=>performance.now(),emscripten_is_main_browser_thread:()=>!wa,emscripten_resize_heap:e=>{var k=qb.length;e>>>=0;if(2147483648<e)return!1;for(var n=1;4>=n;n*=2){var w=k*(1+.2/n);w=Math.min(w,e+100663296);a:{w=(Math.min(2147483648,65536*Math.ceil(Math.max(e,w)/65536))-Bb.buffer.byteLength+
65535)/65536|0;try{Bb.grow(w);Ab();var B=1;break a}catch(D){}B=void 0}if(B)return!0}return!1},emscripten_webgl_enable_extension:(e,k)=>{e=Xa[e];k=k?ec(qb,k):"";k.startsWith("GL_")&&(k=k.slice(3));"WEBGL_draw_instanced_base_vertex_base_instance"==k&&me(Y);"WEBGL_multi_draw_instanced_base_vertex_base_instance"==k&&ne(Y);"WEBGL_multi_draw"==k&&(Y.Mc=Y.getExtension("WEBGL_multi_draw"));"EXT_polygon_offset_clamp"==k&&(Y.tc=Y.getExtension("EXT_polygon_offset_clamp"));"EXT_clip_control"==k&&(Y.sc=Y.getExtension("EXT_clip_control"));
"WEBGL_polygon_mode"==k&&(Y.il=Y.getExtension("WEBGL_polygon_mode"));return!!e.F.getExtension(k)},emscripten_webgl_get_current_context:()=>Wa?Wa.handle:0,emscripten_webgl_make_context_current:e=>Ua(e)?0:-5,enable_WEBGL_provoking_vertex:function(e){e=Xa[e].F;e.Eb=e.getExtension("WEBGL_provoking_vertex");return!!e.Eb},enable_WEBGL_shader_pixel_local_storage_coherent:function(e){e=Xa[e].F;const k=e.getExtension("WEBGL_shader_pixel_local_storage");if(k&&k.isCoherent()){if(5==k.framebufferTexturePixelLocalStorageWEBGL.length)return e.Na=
k,!0;console.warn("WEBGL_shader_pixel_local_storage is advertised, but a deprecated version has been detected. Disabling.")}return!1},endPixelLocalStorageWEBGL:function(e,k,n){(e=Xa[e].F.Na)&&e.endPixelLocalStorageWEBGL(new Uint32Array(Bb.buffer,4*n,k))},environ_get:(e,k)=>{var n=0,w=0,B;for(B of Ue()){var D=k+n;tb[e+w>>2]=D;n+=Wd(B,D,Infinity)+1;w+=4}return 0},environ_sizes_get:(e,k)=>{var n=Ue();tb[e>>2]=n.length;e=0;for(var w of n)e+=Xd(w)+1;tb[k>>2]=e;return 0},fd_close:()=>52,fd_read:()=>52,
fd_seek:function(){return 70},fd_write:(e,k,n,w)=>{for(var B=0,D=0;D<n;D++){var G=tb[k>>2],E=tb[k+4>>2];k+=8;for(var J=0;J<E;J++){var P=e,S=qb[G+J],U=Ve[P];0===S||10===S?((1===P?cb:fb)(ec(U)),U.length=0):U.push(S)}B+=E}tb[w>>2]=B;return 0},framebufferPixelLocalClearValuefvWEBGL:function(e,k,n,w,B,D){(e=Xa[e].F.Na)&&e.framebufferPixelLocalClearValuefvWEBGL(k,[n,w,B,D])},framebufferTexturePixelLocalStorageWEBGL:function(e,k,n,w,B,D){(e=Xa[e].F.Na)&&e.framebufferTexturePixelLocalStorageWEBGL(k,ue[n],
w,B,D)},glActiveTexture:e=>Y.activeTexture(e),glAttachShader:(e,k)=>{Y.attachShader(re[e],ve[k])},glBindAttribLocation:(e,k,n)=>{Y.bindAttribLocation(re[e],k,n?ec(qb,n):"")},glBindBuffer:(e,k)=>{35051==e?Y.Ua=k:35052==e&&(Y.Y=k);Y.bindBuffer(e,qe[k])},glBindBufferRange:(e,k,n,w,B)=>{Y.bindBufferRange(e,k,qe[n],w,B)},glBindFramebuffer:(e,k)=>{Y.bindFramebuffer(e,se[k])},glBindRenderbuffer:(e,k)=>{Y.bindRenderbuffer(e,te[k])},glBindSampler:(e,k)=>{Y.bindSampler(e,xe[k])},glBindTexture:(e,k)=>{Y.bindTexture(e,
ue[k])},glBindVertexArray:e=>{Y.bindVertexArray(we[e])},glBlendColor:(e,k,n,w)=>Y.blendColor(e,k,n,w),glBlendEquation:e=>Y.blendEquation(e),glBlendEquationSeparate:(e,k)=>Y.blendEquationSeparate(e,k),glBlendFunc:(e,k)=>Y.blendFunc(e,k),glBlendFuncSeparate:(e,k,n,w)=>Y.blendFuncSeparate(e,k,n,w),glBlitFramebuffer:(e,k,n,w,B,D,G,E,J,P)=>Y.blitFramebuffer(e,k,n,w,B,D,G,E,J,P),glBufferData:(e,k,n,w)=>{n&&k?Y.bufferData(e,qb,w,n,k):Y.bufferData(e,k,w)},glBufferSubData:(e,k,n,w)=>{n&&Y.bufferSubData(e,
k,qb,w,n)},glCheckFramebufferStatus:e=>Y.checkFramebufferStatus(e),glClear:e=>Y.clear(e),glClearBufferfi:(e,k,n,w)=>Y.clearBufferfi(e,k,n,w),glClearBufferfv:(e,k,n)=>{Y.clearBufferfv(e,k,xb,n>>2)},glClearBufferiv:(e,k,n)=>{Y.clearBufferiv(e,k,M,n>>2)},glClearBufferuiv:(e,k,n)=>{Y.clearBufferuiv(e,k,tb,n>>2)},glClearColor:(e,k,n,w)=>Y.clearColor(e,k,n,w),glClearDepthf:e=>Y.clearDepth(e),glClearStencil:e=>Y.clearStencil(e),glClientWaitSync:(e,k,n,w)=>Y.clientWaitSync(ye[e],k,(n>>>0)+4294967296*w),glColorMask:(e,
k,n,w)=>{Y.colorMask(!!e,!!k,!!n,!!w)},glCompileShader:e=>{Y.compileShader(ve[e])},glCompressedTexSubImage2D:(e,k,n,w,B,D,G,E,J)=>{Y.Y||!E?Y.compressedTexSubImage2D(e,k,n,w,B,D,G,E,J):Y.compressedTexSubImage2D(e,k,n,w,B,D,G,qb,J,E)},glCompressedTexSubImage3D:(e,k,n,w,B,D,G,E,J,P,S)=>{Y.Y?Y.compressedTexSubImage3D(e,k,n,w,B,D,G,E,J,P,S):Y.compressedTexSubImage3D(e,k,n,w,B,D,G,E,J,qb,S,P)},glCreateProgram:()=>{var e=De(re),k=Y.createProgram();k.name=e;k.La=k.Ja=k.Ka=0;k.jb=1;re[e]=k;return e},glCreateShader:e=>
{var k=De(ve);ve[k]=Y.createShader(e);return k},glCullFace:e=>Y.cullFace(e),glDeleteBuffers:(e,k)=>{for(var n=0;n<e;n++){var w=M[k+4*n>>2],B=qe[w];B&&(Y.deleteBuffer(B),B.name=0,qe[w]=null,w==Y.Ua&&(Y.Ua=0),w==Y.Y&&(Y.Y=0))}},glDeleteFramebuffers:(e,k)=>{for(var n=0;n<e;++n){var w=M[k+4*n>>2],B=se[w];B&&(Y.deleteFramebuffer(B),B.name=0,se[w]=null)}},glDeleteProgram:e=>{if(e){var k=re[e];k?(Y.deleteProgram(k),k.name=0,re[e]=null):Qe||=1281}},glDeleteRenderbuffers:(e,k)=>{for(var n=0;n<e;n++){var w=
M[k+4*n>>2],B=te[w];B&&(Y.deleteRenderbuffer(B),B.name=0,te[w]=null)}},glDeleteSamplers:(e,k)=>{for(var n=0;n<e;n++){var w=M[k+4*n>>2],B=xe[w];B&&(Y.deleteSampler(B),B.name=0,xe[w]=null)}},glDeleteShader:e=>{if(e){var k=ve[e];k?(Y.deleteShader(k),ve[e]=null):Qe||=1281}},glDeleteSync:e=>{if(e){var k=ye[e];k?(Y.deleteSync(k),k.name=0,ye[e]=null):Qe||=1281}},glDeleteTextures:(e,k)=>{for(var n=0;n<e;n++){var w=M[k+4*n>>2],B=ue[w];B&&(Y.deleteTexture(B),B.name=0,ue[w]=null)}},glDeleteVertexArrays:(e,k)=>
{for(var n=0;n<e;n++){var w=M[k+4*n>>2];Y.deleteVertexArray(we[w]);we[w]=null}},glDepthFunc:e=>Y.depthFunc(e),glDepthMask:e=>{Y.depthMask(!!e)},glDepthRangef:(e,k)=>Y.depthRange(e,k),glDisable:e=>Y.disable(e),glDisableVertexAttribArray:e=>{Y.disableVertexAttribArray(e)},glDrawArrays:(e,k,n)=>{Y.drawArrays(e,k,n)},glDrawArraysInstanced:(e,k,n,w)=>{Y.drawArraysInstanced(e,k,n,w)},glDrawBuffers:(e,k)=>{for(var n=We[e],w=0;w<e;w++)n[w]=M[k+4*w>>2];Y.drawBuffers(n)},glDrawElements:(e,k,n,w)=>{Y.drawElements(e,
k,n,w)},glDrawElementsInstanced:(e,k,n,w,B)=>{Y.drawElementsInstanced(e,k,n,w,B)},glEnable:e=>Y.enable(e),glEnableVertexAttribArray:e=>{Y.enableVertexAttribArray(e)},glFenceSync:(e,k)=>(e=Y.fenceSync(e,k))?(k=De(ye),e.name=k,ye[k]=e,k):0,glFlush:()=>Y.flush(),glFramebufferRenderbuffer:(e,k,n,w)=>{Y.framebufferRenderbuffer(e,k,n,te[w])},glFramebufferTexture2D:(e,k,n,w,B)=>{Y.framebufferTexture2D(e,k,n,ue[w],B)},glFramebufferTextureLayer:(e,k,n,w,B)=>{Y.framebufferTextureLayer(e,k,ue[n],w,B)},glFrontFace:e=>
Y.frontFace(e),glGenBuffers:(e,k)=>{Re(e,k,"createBuffer",qe)},glGenFramebuffers:(e,k)=>{Re(e,k,"createFramebuffer",se)},glGenRenderbuffers:(e,k)=>{Re(e,k,"createRenderbuffer",te)},glGenSamplers:(e,k)=>{Re(e,k,"createSampler",xe)},glGenTextures:(e,k)=>{Re(e,k,"createTexture",ue)},glGenVertexArrays:(e,k)=>{Re(e,k,"createVertexArray",we)},glGenerateMipmap:e=>Y.generateMipmap(e),glGetActiveUniform:(e,k,n,w,B,D,G)=>{e=re[e];if(k=Y.getActiveUniform(e,k))n=G&&Wd(k.name,G,n),w&&(M[w>>2]=n),B&&(M[B>>2]=k.size),
D&&(M[D>>2]=k.type)},glGetFloatv:(e,k)=>Ye(e,k,2),glGetFramebufferAttachmentParameteriv:(e,k,n,w)=>{e=Y.getFramebufferAttachmentParameter(e,k,n);if(e instanceof WebGLRenderbuffer||e instanceof WebGLTexture)e=e.name|0;M[w>>2]=e},glGetIntegerv:(e,k)=>Ye(e,k,0),glGetProgramInfoLog:(e,k,n,w)=>{e=Y.getProgramInfoLog(re[e]);null===e&&(e="(unknown error)");k=0<k&&w?Wd(e,w,k):0;n&&(M[n>>2]=k)},glGetProgramiv:(e,k,n)=>{if(n)if(e>=pe)Qe||=1281;else if(e=re[e],35716==k)e=Y.getProgramInfoLog(e),null===e&&(e=
"(unknown error)"),M[n>>2]=e.length+1;else if(35719==k){if(!e.La){var w=Y.getProgramParameter(e,35718);for(k=0;k<w;++k)e.La=Math.max(e.La,Y.getActiveUniform(e,k).name.length+1)}M[n>>2]=e.La}else if(35722==k){if(!e.Ja)for(w=Y.getProgramParameter(e,35721),k=0;k<w;++k)e.Ja=Math.max(e.Ja,Y.getActiveAttrib(e,k).name.length+1);M[n>>2]=e.Ja}else if(35381==k){if(!e.Ka)for(w=Y.getProgramParameter(e,35382),k=0;k<w;++k)e.Ka=Math.max(e.Ka,Y.getActiveUniformBlockName(e,k).length+1);M[n>>2]=e.Ka}else M[n>>2]=Y.getProgramParameter(e,
k);else Qe||=1281},glGetShaderInfoLog:(e,k,n,w)=>{e=Y.getShaderInfoLog(ve[e]);null===e&&(e="(unknown error)");k=0<k&&w?Wd(e,w,k):0;n&&(M[n>>2]=k)},glGetShaderiv:(e,k,n)=>{n?35716==k?(e=Y.getShaderInfoLog(ve[e]),null===e&&(e="(unknown error)"),M[n>>2]=e?e.length+1:0):35720==k?(e=Y.getShaderSource(ve[e]),M[n>>2]=e?e.length+1:0):M[n>>2]=Y.getShaderParameter(ve[e],k):Qe||=1281},glGetString:e=>{var k=ze[e];if(!k){switch(e){case 7939:k=$e(Xe().join(" "));break;case 7936:case 7937:case 37445:case 37446:(k=
Y.getParameter(e))||(Qe||=1280);k=k?$e(k):0;break;case 7938:k=$e(`OpenGL ES 3.0 (${Y.getParameter(7938)})`);break;case 35724:k=Y.getParameter(35724);var n=k.match(/^WebGL GLSL ES ([0-9]\.[0-9][0-9]?)(?:$| .*)/);null!==n&&(3==n[1].length&&(n[1]+="0"),k=`OpenGL ES GLSL ES ${n[1]} (${k})`);k=$e(k);break;default:Qe||=1280}ze[e]=k}return k},glGetStringi:(e,k)=>{if(2>Wa.version)return Qe||=1282,0;var n=Ae[e];if(n)return 0>k||k>=n.length?(Qe||=1281,0):n[k];switch(e){case 7939:return n=Xe().map($e),n=Ae[e]=
n,0>k||k>=n.length?(Qe||=1281,0):n[k];default:return Qe||=1280,0}},glGetUniformBlockIndex:(e,k)=>Y.getUniformBlockIndex(re[e],k?ec(qb,k):""),glGetUniformLocation:(e,k)=>{k=k?ec(qb,k):"";if(e=re[e]){bf(e);var n=e.ua,w=0,B=k,D=af(k);0<D&&(w=parseInt(k.slice(D+1))>>>0,B=k.slice(0,D));if((B=e.Nb[B])&&w<B[0]&&(w+=B[1],n[w]=n[w]||Y.getUniformLocation(e,k)))return w}else Qe||=1281;return-1},glGetUniformiv:(e,k,n)=>{if(n)if(e=re[e],bf(e),k=Y.getUniform(e,cf(k)),"number"==typeof k||"boolean"==typeof k)M[n>>
2]=k;else for(e=0;e<k.length;e++)M[n+4*e>>2]=k[e];else Qe||=1281},glInvalidateFramebuffer:(e,k,n)=>{for(var w=We[k],B=0;B<k;B++)w[B]=M[n+4*B>>2];Y.invalidateFramebuffer(e,w)},glIsEnabled:e=>Y.isEnabled(e),glLinkProgram:e=>{e=re[e];Y.linkProgram(e);e.ua=0;e.Nb={}},glPixelStorei:(e,k)=>{3317==e?Be=k:3314==e&&(Ce=k);Y.pixelStorei(e,k)},glPolygonOffset:(e,k)=>Y.polygonOffset(e,k),glReadBuffer:e=>Y.readBuffer(e),glReadPixels:(e,k,n,w,B,D,G)=>{if(Y.Ua)Y.readPixels(e,k,n,w,B,D,G);else{var E=df(D);G>>>=31-
Math.clz32(E.BYTES_PER_ELEMENT);Y.readPixels(e,k,n,w,B,D,E,G)}},glRenderbufferStorage:(e,k,n,w)=>Y.renderbufferStorage(e,k,n,w),glRenderbufferStorageMultisample:(e,k,n,w,B)=>Y.renderbufferStorageMultisample(e,k,n,w,B),glSamplerParameterf:(e,k,n)=>{Y.samplerParameterf(xe[e],k,n)},glSamplerParameteri:(e,k,n)=>{Y.samplerParameteri(xe[e],k,n)},glScissor:(e,k,n,w)=>Y.scissor(e,k,n,w),glShaderSource:(e,k,n,w)=>{for(var B="",D=0;D<k;++D){var G=(G=tb[n+4*D>>2])?ec(qb,G,w?tb[w+4*D>>2]:void 0):"";B+=G}Y.shaderSource(ve[e],
B)},glStencilFunc:(e,k,n)=>Y.stencilFunc(e,k,n),glStencilFuncSeparate:(e,k,n,w)=>Y.stencilFuncSeparate(e,k,n,w),glStencilMask:e=>Y.stencilMask(e),glStencilMaskSeparate:(e,k)=>Y.stencilMaskSeparate(e,k),glStencilOp:(e,k,n)=>Y.stencilOp(e,k,n),glStencilOpSeparate:(e,k,n,w)=>Y.stencilOpSeparate(e,k,n,w),glTexImage2D:(e,k,n,w,B,D,G,E,J)=>{if(Y.Y)Y.texImage2D(e,k,n,w,B,D,G,E,J);else if(J){var P=df(E);J>>>=31-Math.clz32(P.BYTES_PER_ELEMENT);Y.texImage2D(e,k,n,w,B,D,G,E,P,J)}else P=J?ef(E,G,w,B,J):null,
Y.texImage2D(e,k,n,w,B,D,G,E,P)},glTexParameteri:(e,k,n)=>Y.texParameteri(e,k,n),glTexStorage2D:(e,k,n,w,B)=>Y.texStorage2D(e,k,n,w,B),glTexStorage3D:(e,k,n,w,B,D)=>Y.texStorage3D(e,k,n,w,B,D),glTexSubImage2D:(e,k,n,w,B,D,G,E,J)=>{if(Y.Y)Y.texSubImage2D(e,k,n,w,B,D,G,E,J);else if(J){var P=df(E);Y.texSubImage2D(e,k,n,w,B,D,G,E,P,J>>>31-Math.clz32(P.BYTES_PER_ELEMENT))}else J=J?ef(E,G,B,D,J):null,Y.texSubImage2D(e,k,n,w,B,D,G,E,J)},glTexSubImage3D:(e,k,n,w,B,D,G,E,J,P,S)=>{if(Y.Y)Y.texSubImage3D(e,
k,n,w,B,D,G,E,J,P,S);else if(S){var U=df(P);Y.texSubImage3D(e,k,n,w,B,D,G,E,J,P,U,S>>>31-Math.clz32(U.BYTES_PER_ELEMENT))}else Y.texSubImage3D(e,k,n,w,B,D,G,E,J,P,null)},glUniform1i:(e,k)=>{Y.uniform1i(cf(e),k)},glUniformBlockBinding:(e,k,n)=>{e=re[e];Y.uniformBlockBinding(e,k,n)},glUseProgram:e=>{e=re[e];Y.useProgram(e);Y.oc=e},glVertexAttribDivisor:(e,k)=>{Y.vertexAttribDivisor(e,k)},glVertexAttribIPointer:(e,k,n,w,B)=>{Y.vertexAttribIPointer(e,k,n,w,B)},glVertexAttribPointer:(e,k,n,w,B,D)=>{Y.vertexAttribPointer(e,
k,n,!!w,B,D)},glViewport:(e,k,n,w)=>Y.viewport(e,k,n,w),invoke_vii:zf,isWindowsBrowser:function(){return-1<navigator.platform.indexOf("Win")},provokingVertexWEBGL:function(e,k){(e=Xa[e].F.Eb)&&e.provokingVertexWEBGL(k)},riveWebAttachRunner:function(e){const k=K.riveScripting;if(!k)return 0;const n=(w,B)=>{w=$e(w);B(w);Ic(w)};k.bc({exports:K,Ec:w=>{w=tb[(tf()>>2)+w];return 0===w?void 0:Gd.get(w)},Z:()=>qb,vb:()=>yb,ta:Wb,Oa:gf,sa:Ub,cb:Ze,fa:Ic,wa:w=>w?ec(qb,w):"",Sb:(w,B,D)=>Wd(w,B,D),memory:()=>
Bb,Uc:(w,B,D)=>n(D,G=>K._rive_web_processor_event(w,B,G)),ab:(w,B)=>n(B,D=>rf(w,D)),Jc:(w,B)=>n(B,D=>qf(w,D)),Kc:w=>{w=sf(w);return 0===w?null:w?ec(qb,w):""},Pc:e});return 1},riveWebAudioRefusal:function(){const e=K.riveScripting.audioRefusal();return null===e?0:$e(e)},riveWebCall:function(e,k,n,w,B,D,G){return K.riveScripting.call(e,k,n,w,B,D,G)},riveWebHasExport:function(e,k){return K.riveScripting.Cc(e,k)},riveWebJobRun:function(e,k,n,w,B,D,G,E,J,P){e=K.riveScripting.runJob(e,k,()=>qb.slice(n,
n+w),B,qb.slice(D,D+G),()=>Atomics.load(M,E>>2),J);if(!e.ok)return $e(e.error);P=pf(P,e.output.length);qb.set(e.output,P);return 0},riveWebMemoryPages:function(e){return K.riveScripting.Qc(e)},riveWebPreparing:function(e){return K.riveScripting.ba(e)},riveWebRaise:function(e,k){K.riveScripting.Wc(e,k)},riveWebReadMemory:function(e,k,n,w){return K.riveScripting.read(e,k>>>0,n,w>>>0)},riveWebRegister:function(e,k,n){K.riveScripting.register(e,qb.subarray(k,k+n))},riveWebRelease:function(e){K.riveScripting?.release(e)},
riveWebStart:function(e){e=K.riveScripting.start(e);return null===e?0:$e(e)},riveWebStringLength:function(e,k){return K.riveScripting.hl(e,k>>>0)},riveWebTimeOrigin:function(){return performance.timeOrigin},riveWebWorkerCollect:function(e){e=K.riveScripting.workerCollect(e);return null===e?0:$e(e)},riveWebWorkerEnd:function(e){K.riveScripting.workerEnd(e)},riveWebWorkerStart:function(e,k,n,w,B,D,G,E,J,P){let S=!1;k=K.riveScripting.workerStart(k,n,()=>qb.slice(w,w+B),D,qb.slice(G,G+E),{wait:(U,V,la)=>
uf(e,U,V,la),finished:(U,V)=>{if(!S){S=!0;if(U){const la=pf(J,V.length);qb.set(V,la)}vf(e,U)}},gl:()=>wf(e)});if(!k.ok)return $e(k.error);tb[P>>2]=k.id;return 0},riveWebWorkerWake:function(e,k,n){e=K.riveScripting.workerWake(e,k,n);return null===e?0:$e(e)},riveWebWriteMemory:function(e,k,n,w){return K.riveScripting.write(e,k>>>0,n,w>>>0)},upload_image:function(e,k){var n=K.images;n&&(k=n.get(k))&&(e=Xa[e].F,e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,
e.UNSIGNED_BYTE,k),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1))},wasm_start_image_decode:function(e,k,n){k=new Uint8Array(Bb.buffer,k,n);var w=new Uint8Array(n);w.set(k);Promise.resolve().then(function(){return createImageBitmap(new Blob([w]))}).then(function(B){var D=(new OffscreenCanvas(B.width,B.height)).getContext("2d");D.drawImage(B,0,0);D=D.getImageData(0,0,B.width,B.height);var G=D.data.length,E=mf(G);E?((new Uint8Array(Bb.buffer,E,G)).set(D.data),nf(e,B.width,B.height,E,G)):of(e)}).catch(function(){of(e)})}};
function zf(e,k,n){var w=Vb();try{Gd.get(e)(k,n)}catch(B){Tb(w);if(B!==B+0)throw B;xf(1,0)}}var Bf;
Bf=await (async function(){function e(n){n=Bf=n.exports;Ic=n.free;Ze=n.malloc;K._setWebImage=n.setWebImage;K._riveWebImageUndecodable=n.riveWebImageUndecodable;Hc=n.__getTypeName;mf=K._wasm_image_decode_alloc=n.wasm_image_decode_alloc;nf=K._wasm_image_decode_complete=n.wasm_image_decode_complete;of=K._wasm_image_decode_error=n.wasm_image_decode_error;K._rive_web_vm_module_export=n.rive_web_vm_module_export;K._rive_web_vm_frame_boundary=n.rive_web_vm_frame_boundary;pf=K._rive_web_job_output=
n.rive_web_job_output;qf=K._rive_web_lane_fail=n.rive_web_lane_fail;rf=K._rive_web_lane_log=n.rive_web_lane_log;sf=K._rive_web_lane_fuel=n.rive_web_lane_fuel;K._rive_web_vm_booting=n.rive_web_vm_booting;K._rive_web_vm_start_fuel=n.rive_web_vm_start_fuel;K._rive_web_vm_start_refusal=n.rive_web_vm_start_refusal;tf=K._rive_web_calls=n.rive_web_calls;uf=K._rive_web_worker_wait=n.rive_web_worker_wait;vf=K._rive_web_worker_finished=n.rive_web_worker_finished;wf=K._rive_web_worker_stopping=n.rive_web_worker_stopping;
hf=K._ma_device__on_notification_unlocked=n.ma_device__on_notification_unlocked;K._ma_malloc_emscripten=n.ma_malloc_emscripten;K._ma_free_emscripten=n.ma_free_emscripten;jf=K._ma_device_process_pcm_frames_capture__webaudio=n.ma_device_process_pcm_frames_capture__webaudio;kf=K._ma_device_process_pcm_frames_playback__webaudio=n.ma_device_process_pcm_frames_playback__webaudio;xf=n.setThrew;yf=n._emscripten_tempret_set;Tb=n._emscripten_stack_restore;ff=n._emscripten_stack_alloc;Vb=n.emscripten_stack_get_current;
Fd.vij=n.dynCall_vij;Fd.iij=n.dynCall_iij;Fd.ji=n.dynCall_ji;Fd.iijii=n.dynCall_iijii;Fd.iiiji=n.dynCall_iiiji;Fd.iiji=n.dynCall_iiji;Fd.jii=n.dynCall_jii;Fd.vijj=n.dynCall_vijj;Fd.jiji=n.dynCall_jiji;Bb=n.memory;Gd=n.__indirect_function_table;Ab();return Bf}var k={env:Af,wasi_snapshot_preview1:Af};if(K.instantiateWasm)return new Promise(n=>{K.instantiateWasm(k,(w,B)=>{n(e(w,B))})});Jb??=K.locateFile?K.locateFile("webgl2_advanced.wasm",Za):Za+"webgl2_advanced.wasm";return e((await Mb(k)).instance)}());
(function(){function e(){K.calledRun=!0;if(!kb){zb=!0;Bf.__wasm_call_ctors();lb?.(K);K.onRuntimeInitialized?.();if(K.postRun)for("function"==typeof K.postRun&&(K.postRun=[K.postRun]);K.postRun.length;){var k=K.postRun.shift();Qb.push(k)}Pb(Qb)}}if(K.preRun)for("function"==typeof K.preRun&&(K.preRun=[K.preRun]);K.preRun.length;)Sb();Pb(Rb);K.setStatus?(K.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>K.setStatus(""),1);e()},1)):e()})();zb?moduleRtn=K:moduleRtn=new Promise((e,k)=>{lb=e;mb=k});
;return moduleRtn}})();
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Rive);


/***/ }),
/* 5 */
/***/ (() => {

/* (ignored) */

/***/ }),
/* 6 */
/***/ ((module) => {

"use strict";
module.exports = /*#__PURE__*/JSON.parse('{"name":"@rive-app/webgl2","version":"2.58.0","description":"Rive web runtime with the WebGL2 renderer. Rive is an agent-native 2D and 3D engine for games, apps, and interactive UI.","main":"rive.js","homepage":"https://rive.app","repository":{"type":"git","url":"https://github.com/rive-app/rive-wasm/tree/master/js"},"keywords":["rive","animation","interactive","ui","game-engine","graphics"],"author":"Rive","contributors":["Luigi Rosso <luigi@rive.app> (https://rive.app)","Maxwell Talbot <max@rive.app> (https://rive.app)","Arthur Vivian <arthur@rive.app> (https://rive.app)","Umberto Sonnino <umberto@rive.app> (https://rive.app)","Matthew Sullivan <matt.j.sullivan@gmail.com> (mailto:matt.j.sullivan@gmail.com)","Chris Dalton <chris@rive.app> (https://rive.app)"],"license":"MIT","files":["rive.js","rive.wasm","rive_fallback.wasm","rive.js.map","rive.d.ts","rive_advanced.mjs.d.ts","runtimeLoader.d.ts","utils","semantics"],"typings":"rive.d.ts","dependencies":{},"browser":{"fs":false,"path":false}}');

/***/ }),
/* 7 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AccessibilityOverlay: () => (/* reexport safe */ _accessibilityOverlay__WEBPACK_IMPORTED_MODULE_1__.AccessibilityOverlay),
/* harmony export */   CHECK_STATE_MASK: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.CHECK_STATE_MASK),
/* harmony export */   CHECK_STATE_OFFSET: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.CHECK_STATE_OFFSET),
/* harmony export */   SemanticActionType: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.SemanticActionType),
/* harmony export */   SemanticCheckState: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.SemanticCheckState),
/* harmony export */   SemanticMode: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.SemanticMode),
/* harmony export */   SemanticRole: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole),
/* harmony export */   SemanticState: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState),
/* harmony export */   SemanticTrait: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait),
/* harmony export */   SemanticTreeModel: () => (/* reexport safe */ _semanticTreeModel__WEBPACK_IMPORTED_MODULE_0__.SemanticTreeModel),
/* harmony export */   checkStateOf: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.checkStateOf),
/* harmony export */   hasState: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.hasState),
/* harmony export */   hasTrait: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.hasTrait),
/* harmony export */   roleName: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.roleName),
/* harmony export */   stateNames: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.stateNames),
/* harmony export */   traitNames: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.traitNames)
/* harmony export */ });
/* harmony import */ var _semanticTreeModel__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8);
/* harmony import */ var _accessibilityOverlay__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(10);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(9);





/***/ }),
/* 8 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SemanticTreeModel: () => (/* binding */ SemanticTreeModel)
/* harmony export */ });
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(9);
var __spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};

/**
 * Maintains an in-memory semantic tree built from incremental
 * {@link SemanticsDiff} updates received each frame from the WASM runtime.
 *
 * Processing order within {@link applyDiff} follows the contract defined in
 * `semantic_snapshot.hpp`: removed → added → moved → childrenUpdated →
 * updatedSemantic → updatedGeometry.
 */
var SemanticTreeModel = /** @class */ (function () {
    function SemanticTreeModel() {
        this._nodesById = new Map();
        this._roots = [];
        this._semanticVersion = 0;
        this._geometryVersion = 0;
        this._geometryChangedIds = new Set();
        this._semanticChangedIds = new Set();
        this._debug = false;
    }
    Object.defineProperty(SemanticTreeModel.prototype, "nodeCount", {
        get: function () {
            return this._nodesById.size;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(SemanticTreeModel.prototype, "semanticVersion", {
        /** Bumped when semantic content or tree structure changes. */
        get: function () {
            return this._semanticVersion;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(SemanticTreeModel.prototype, "geometryVersion", {
        /** Bumped when node bounds change without a semantic/structural change. */
        get: function () {
            return this._geometryVersion;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(SemanticTreeModel.prototype, "geometryChangedIds", {
        /** Node IDs whose bounds changed in the most recent {@link applyDiff}. */
        get: function () {
            return this._geometryChangedIds;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(SemanticTreeModel.prototype, "semanticChangedIds", {
        /**
         * Node IDs whose semantic fields (role/label/value/hint/flags/headingLevel)
         * changed in the most recent {@link applyDiff}. Structural changes (moves,
         * child reorders, removals) bump {@link semanticVersion} but don't mark
         * nodes here — element attributes don't depend on tree position.
         */
        get: function () {
            return this._semanticChangedIds;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(SemanticTreeModel.prototype, "roots", {
        /** Root node IDs in sibling order. */
        get: function () {
            return this._roots;
        },
        enumerable: false,
        configurable: true
    });
    /** Look up a node by its ID, or undefined if not in the tree. */
    SemanticTreeModel.prototype.nodeById = function (id) {
        return this._nodesById.get(id);
    };
    /** The node with SemanticState.Focused, or undefined. */
    SemanticTreeModel.prototype.focusedNode = function () {
        // Manual iteration: runs every frame and must stop at the first hit (the
        // TS target forbids for-of over Map iterators).
        var it = this._nodesById.values();
        for (var r = it.next(); !r.done; r = it.next()) {
            if ((0,_types__WEBPACK_IMPORTED_MODULE_0__.hasState)(r.value.stateFlags, _types__WEBPACK_IMPORTED_MODULE_0__.SemanticState.Focused))
                return r.value;
        }
        return;
    };
    /** Current index of a node among its siblings (or roots), or -1 if absent. */
    SemanticTreeModel.prototype.siblingIndexOf = function (id) {
        var node = this._nodesById.get(id);
        if (!node)
            return -1;
        if (node.parentId < 0)
            return this._roots.indexOf(id);
        var parent = this._nodesById.get(node.parentId);
        return parent ? parent.children.indexOf(id) : -1;
    };
    /** Detach a node from its current parent (or from roots). */
    SemanticTreeModel.prototype.detach = function (id) {
        var node = this._nodesById.get(id);
        if (!node)
            return;
        if (node.parentId < 0) {
            var idx = this._roots.indexOf(id);
            if (idx !== -1)
                this._roots.splice(idx, 1);
        }
        else {
            var parent_1 = this._nodesById.get(node.parentId);
            if (parent_1) {
                var idx = parent_1.children.indexOf(id);
                if (idx !== -1)
                    parent_1.children.splice(idx, 1);
            }
        }
    };
    /** Attach a node under a parent at a given sibling index (or as root). */
    SemanticTreeModel.prototype.attach = function (id, parentId, siblingIndex) {
        var node = this._nodesById.get(id);
        if (!node)
            return;
        if (parentId < 0) {
            node.parentId = -1;
            var idx = clamp(siblingIndex, 0, this._roots.length);
            this._roots.splice(idx, 0, id);
        }
        else {
            var parent_2 = this._nodesById.get(parentId);
            if (!parent_2) {
                node.parentId = -1;
                this._roots.push(id);
            }
            else {
                node.parentId = parentId;
                var idx = clamp(siblingIndex, 0, parent_2.children.length);
                parent_2.children.splice(idx, 0, id);
            }
        }
    };
    /** Recursively remove a node and all descendants. */
    SemanticTreeModel.prototype.removeSubtree = function (id) {
        var node = this._nodesById.get(id);
        if (!node)
            return;
        // Copy children array — we're mutating during traversal
        var kids = __spreadArray([], node.children, true);
        for (var _i = 0, kids_1 = kids; _i < kids_1.length; _i++) {
            var child = kids_1[_i];
            this.removeSubtree(child);
        }
        this.detach(id);
        this._nodesById.delete(id);
    };
    /**
     * Apply an incremental diff to the tree. Bumps version counters and notifies
     * listeners only when the tree actually changed.
     *
     * No-op diffs (field values identical to current model) do not bump
     * versions — the native side guards against emitting these, but applyDiff
     * defends its subscribers regardless.
     */
    SemanticTreeModel.prototype.applyDiff = function (diff) {
        var _a, _b;
        var _this = this;
        this._geometryChangedIds.clear();
        this._semanticChangedIds.clear();
        var semanticChanged = false;
        var geometryChanged = false;
        var markSemantic = function () {
            semanticChanged = true;
        };
        var markSemanticNode = function (id) {
            semanticChanged = true;
            _this._semanticChangedIds.add(id);
        };
        var markGeometry = function (id) {
            geometryChanged = true;
            _this._geometryChangedIds.add(id);
        };
        // 1. removed
        for (var _i = 0, _c = diff.removed; _i < _c.length; _i++) {
            var id = _c[_i];
            if (this._nodesById.has(id)) {
                this.removeSubtree(id);
                markSemantic();
            }
        }
        // 2. added
        for (var _d = 0, _e = diff.added; _d < _e.length; _d++) {
            var n = _e[_d];
            var existing = this._nodesById.get(n.id);
            if (existing) {
                if (semanticFieldsDiffer(existing, n)) {
                    applySemantic(existing, n);
                    markSemanticNode(n.id);
                }
                if (geometryFieldsDiffer(existing, n)) {
                    applyGeometry(existing, n);
                    markGeometry(n.id);
                }
            }
            else {
                this._nodesById.set(n.id, nodeFromDiff(n));
                markSemanticNode(n.id);
                markGeometry(n.id);
            }
            this.detach(n.id);
            this.attach(n.id, n.parentId, n.siblingIndex);
        }
        // 3. moved
        // The runtime emits a node as "moved" when its parentId OR siblingIndex
        // changes, so a reorder-only move (same parent, new index) is still a
        // structural/semantic change. Compare the actual position before and after
        // re-attaching so that geometry-only or no-op moves don't bump the semantic
        // version (which would defeat the semantic/geometry version split).
        for (var _f = 0, _g = diff.moved; _f < _g.length; _f++) {
            var n = _g[_f];
            var existing = this._nodesById.get(n.id);
            if (!existing)
                continue;
            var parentChanged = existing.parentId !== n.parentId;
            var oldIndex = this.siblingIndexOf(n.id);
            var geomChanged = geometryFieldsDiffer(existing, n);
            if (geomChanged) {
                applyGeometry(existing, n);
                markGeometry(n.id);
            }
            this.detach(n.id);
            this.attach(n.id, n.parentId, n.siblingIndex);
            if (parentChanged || this.siblingIndexOf(n.id) !== oldIndex) {
                markSemantic();
            }
        }
        // 4. childrenUpdated
        for (var _h = 0, _j = diff.childrenUpdated; _h < _j.length; _h++) {
            var update = _j[_h];
            if (update.parentId < 0) {
                var next = update.childIds.filter(function (id) { return _this._nodesById.has(id); });
                if (!arraysEqual(this._roots, next)) {
                    this._roots.length = 0;
                    (_a = this._roots).push.apply(_a, next);
                    for (var _k = 0, _l = this._roots; _k < _l.length; _k++) {
                        var id = _l[_k];
                        var node = this._nodesById.get(id);
                        if (node)
                            node.parentId = -1;
                    }
                    markSemantic();
                }
            }
            else {
                var parent_3 = this._nodesById.get(update.parentId);
                if (!parent_3)
                    continue;
                var next = update.childIds.filter(function (id) { return _this._nodesById.has(id); });
                if (!arraysEqual(parent_3.children, next)) {
                    parent_3.children.length = 0;
                    (_b = parent_3.children).push.apply(_b, next);
                    for (var _m = 0, _o = parent_3.children; _m < _o.length; _m++) {
                        var id = _o[_m];
                        var node = this._nodesById.get(id);
                        if (node)
                            node.parentId = update.parentId;
                    }
                    markSemantic();
                }
            }
        }
        // 5. updatedSemantic — semantic fields updated
        for (var _p = 0, _q = diff.updatedSemantic; _p < _q.length; _p++) {
            var n = _q[_p];
            var existing = this._nodesById.get(n.id);
            if (!existing)
                continue;
            if (!semanticFieldsDiffer(existing, n))
                continue;
            applySemantic(existing, n);
            markSemanticNode(n.id);
        }
        // 6. updatedGeometry — bounds of a semantic node updated
        for (var _r = 0, _s = diff.updatedGeometry; _r < _s.length; _r++) {
            var n = _s[_r];
            var existing = this._nodesById.get(n.id);
            if (!existing)
                continue;
            if (!geometryFieldsDiffer(existing, n))
                continue;
            applyGeometry(existing, n);
            markGeometry(n.id);
        }
        if (!semanticChanged && !geometryChanged)
            return;
        if (semanticChanged)
            this._semanticVersion++;
        if (geometryChanged)
            this._geometryVersion++;
        if (this._debug) {
            this.logDiff(diff, semanticChanged, geometryChanged);
        }
    };
    Object.defineProperty(SemanticTreeModel.prototype, "debug", {
        /** Enable/disable debug logging of diffs to the console. */
        set: function (enabled) {
            this._debug = enabled;
        },
        enumerable: false,
        configurable: true
    });
    SemanticTreeModel.prototype.logDiff = function (diff, semanticChanged, geometryChanged) {
        var lines = [
            "[rive:semantics] semantic v".concat(this._semanticVersion) +
                (geometryChanged ? " geometry v".concat(this._geometryVersion) : "") +
                (semanticChanged ? "" : " (geometry-only)"),
        ];
        for (var _i = 0, _a = diff.removed; _i < _a.length; _i++) {
            var id = _a[_i];
            lines.push("  - removed #".concat(id));
        }
        for (var _b = 0, _c = diff.added; _b < _c.length; _b++) {
            var n = _c[_b];
            lines.push("  + added #".concat(n.id, " ").concat((0,_types__WEBPACK_IMPORTED_MODULE_0__.roleName)(n.role)) +
                (n.label ? " \"".concat(n.label, "\"") : "") +
                " bounds:(".concat(n.minX.toFixed(1), ",").concat(n.minY.toFixed(1), ")-(").concat(n.maxX.toFixed(1), ",").concat(n.maxY.toFixed(1), ")") +
                " states=[".concat((0,_types__WEBPACK_IMPORTED_MODULE_0__.stateNames)(n.stateFlags), "]") +
                " traits=[".concat((0,_types__WEBPACK_IMPORTED_MODULE_0__.traitNames)(n.traitFlags), "]"));
        }
        for (var _d = 0, _e = diff.moved; _d < _e.length; _d++) {
            var n = _e[_d];
            lines.push("  ~ moved #".concat(n.id, " \u2192 parent=").concat(n.parentId, " idx=").concat(n.siblingIndex) +
                " bounds:(".concat(n.minX.toFixed(1), ",").concat(n.minY.toFixed(1), ")-(").concat(n.maxX.toFixed(1), ",").concat(n.maxY.toFixed(1), ")"));
        }
        for (var _f = 0, _g = diff.childrenUpdated; _f < _g.length; _f++) {
            var u = _g[_f];
            lines.push("  \u2195 children of ".concat(u.parentId < 0 ? "root" : "#" + u.parentId, ": [").concat(u.childIds.join(", "), "]"));
        }
        for (var _h = 0, _j = diff.updatedSemantic; _h < _j.length; _h++) {
            var n = _j[_h];
            lines.push("  \u270E semantic #".concat(n.id, " ").concat((0,_types__WEBPACK_IMPORTED_MODULE_0__.roleName)(n.role)) +
                (n.label ? " \"".concat(n.label, "\"") : "") +
                " states=[".concat((0,_types__WEBPACK_IMPORTED_MODULE_0__.stateNames)(n.stateFlags), "]") +
                " traits=[".concat((0,_types__WEBPACK_IMPORTED_MODULE_0__.traitNames)(n.traitFlags), "]"));
        }
        for (var _k = 0, _l = diff.updatedGeometry; _k < _l.length; _k++) {
            var n = _l[_k];
            lines.push("  \u229E geometry #".concat(n.id, " (").concat(n.minX.toFixed(1), ",").concat(n.minY.toFixed(1), ")-(").concat(n.maxX.toFixed(1), ",").concat(n.maxY.toFixed(1), ")"));
        }
        console.log(lines.join("\n"));
    };
    /**
     * Returns every node in depth-first order, paired with its depth level.
     * Useful for debug logging / rendering a flat list.
     */
    SemanticTreeModel.prototype.flattened = function () {
        var _this = this;
        var out = [];
        var walk = function (id, depth) {
            var node = _this._nodesById.get(id);
            if (!node)
                return;
            out.push({ depth: depth, node: node });
            for (var _i = 0, _a = node.children; _i < _a.length; _i++) {
                var child = _a[_i];
                walk(child, depth + 1);
            }
        };
        for (var _i = 0, _a = this._roots; _i < _a.length; _i++) {
            var root = _a[_i];
            walk(root, 0);
        }
        return out;
    };
    return SemanticTreeModel;
}());

function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
}
function arraysEqual(a, b) {
    if (a.length !== b.length)
        return false;
    for (var i = 0; i < a.length; i++) {
        if (a[i] !== b[i])
            return false;
    }
    return true;
}
function nodeFromDiff(n) {
    return {
        id: n.id,
        parentId: -1,
        role: n.role,
        label: n.label,
        value: n.value,
        hint: n.hint,
        stateFlags: n.stateFlags,
        traitFlags: n.traitFlags,
        headingLevel: n.headingLevel,
        minX: n.minX,
        minY: n.minY,
        maxX: n.maxX,
        maxY: n.maxY,
        children: [],
    };
}
/** Compare role/label/value/hint/stateFlags/traitFlags/headingLevel. */
function semanticFieldsDiffer(a, b) {
    return (a.role !== b.role ||
        a.label !== b.label ||
        a.value !== b.value ||
        a.hint !== b.hint ||
        a.stateFlags !== b.stateFlags ||
        a.traitFlags !== b.traitFlags ||
        a.headingLevel !== b.headingLevel);
}
/** Compare only bounds (minX/minY/maxX/maxY). */
function geometryFieldsDiffer(a, b) {
    return (a.minX !== b.minX ||
        a.minY !== b.minY ||
        a.maxX !== b.maxX ||
        a.maxY !== b.maxY);
}
function applySemantic(target, src) {
    target.role = src.role;
    target.label = src.label;
    target.value = src.value;
    target.hint = src.hint;
    target.stateFlags = src.stateFlags;
    target.traitFlags = src.traitFlags;
    target.headingLevel = src.headingLevel;
}
function applyGeometry(target, src) {
    target.minX = src.minX;
    target.minY = src.minY;
    target.maxX = src.maxX;
    target.maxY = src.maxY;
}


/***/ }),
/* 9 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CHECK_STATE_MASK: () => (/* binding */ CHECK_STATE_MASK),
/* harmony export */   CHECK_STATE_OFFSET: () => (/* binding */ CHECK_STATE_OFFSET),
/* harmony export */   SemanticActionType: () => (/* binding */ SemanticActionType),
/* harmony export */   SemanticCheckState: () => (/* binding */ SemanticCheckState),
/* harmony export */   SemanticMode: () => (/* binding */ SemanticMode),
/* harmony export */   SemanticRole: () => (/* binding */ SemanticRole),
/* harmony export */   SemanticState: () => (/* binding */ SemanticState),
/* harmony export */   SemanticTrait: () => (/* binding */ SemanticTrait),
/* harmony export */   checkStateOf: () => (/* binding */ checkStateOf),
/* harmony export */   hasState: () => (/* binding */ hasState),
/* harmony export */   hasTrait: () => (/* binding */ hasTrait),
/* harmony export */   roleName: () => (/* binding */ roleName),
/* harmony export */   stateNames: () => (/* binding */ stateNames),
/* harmony export */   traitNames: () => (/* binding */ traitNames)
/* harmony export */ });
// ---------------------------------------------------------------------------
// SemanticRole — mirrors rive::SemanticRole
// ---------------------------------------------------------------------------
var SemanticRole = {
    none: 0,
    button: 1,
    link: 2,
    checkbox: 3,
    switchControl: 4,
    slider: 5,
    textField: 6,
    text: 7,
    image: 8,
    group: 9,
    list: 10,
    listItem: 11,
    tab: 12,
    tabList: 13,
    dialog: 14,
    alertDialog: 15,
    radioGroup: 16,
    radioButton: 17,
};
// ---------------------------------------------------------------------------
// SemanticState — mirrors rive::SemanticState bitmask
//
// Bits 0-7 are trait-gated (only meaningful when the corresponding
// SemanticTrait is set). Bits 8-13 are non-trait states.
//
// Check state is the exception: it is a two-bit *field* at bits 2-3 rather
// than a flag, because a checkbox is tri-state. It is not a member of this
// table — read it with checkStateOf().
// ---------------------------------------------------------------------------
var SemanticState = {
    None: 0,
    // Trait-gated
    Expanded: 1 << 0, // requires Expandable
    Selected: 1 << 1, // requires Selectable
    // Bits 2-3 are the check state field, not independent flags -- see SemanticCheckState.
    Toggled: 1 << 4, // requires Toggleable
    Required: 1 << 5, // requires Requirable
    Disabled: 1 << 6, // requires Enablable
    Focused: 1 << 7, // requires Focusable
    // Non-trait
    Hidden: 1 << 8,
    LiveRegion: 1 << 9,
    ReadOnly: 1 << 10,
    Modal: 1 << 11,
    Obscured: 1 << 12,
    Multiline: 1 << 13,
};
function hasState(flags, state) {
    return (flags & state) !== 0;
}
// SemanticCheckState — mirrors rive::SemanticCheckState
//
// The tri-state of a checkable node. Occupies two bits of stateFlags at
// CHECK_STATE_OFFSET, so it is read as a value rather than tested as a flag.
// Only meaningful when the Checkable trait is set.
var SemanticCheckState = {
    Unchecked: 0,
    Checked: 1,
    Mixed: 2,
};
/** Bit offset of the check field within stateFlags. */
var CHECK_STATE_OFFSET = 2;
/** Mask of the check field within stateFlags. */
var CHECK_STATE_MASK = 3 << CHECK_STATE_OFFSET;
/**
 * Decodes the check field out of `flags`. The field is two bits. Returns 0, 1, or 2
 * per the mapping in SemanticCheckState.
 */
function checkStateOf(flags) {
    var value = (flags & CHECK_STATE_MASK) >> CHECK_STATE_OFFSET;
    return value >= SemanticCheckState.Mixed
        ? SemanticCheckState.Mixed
        : value;
}
/**
 * Controls when the instance builds semantic trees and accessibility overlays.
 *
 * - `disabled`: no semantics work.
 * - `enabled`: semantics and overlay are active immediately after load.
 */
var SemanticMode = {
    Disabled: "disabled",
    Enabled: "enabled",
};
// ---------------------------------------------------------------------------
// SemanticTrait — mirrors rive::SemanticTrait bitmask
//
// Traits declare what *capabilities* a node has. A state flag is only
// meaningful when its corresponding trait is set.
// ---------------------------------------------------------------------------
var SemanticTrait = {
    None: 0,
    Expandable: 1 << 0,
    Selectable: 1 << 1,
    Checkable: 1 << 2,
    Toggleable: 1 << 3,
    Requirable: 1 << 4,
    Enablable: 1 << 5,
    Focusable: 1 << 6,
};
function hasTrait(flags, trait) {
    return (flags & trait) !== 0;
}
// ---------------------------------------------------------------------------
// SemanticActionType — mirrors rive::SemanticActionType
// ---------------------------------------------------------------------------
var SemanticActionType = {
    tap: 0,
    increase: 1,
    decrease: 2,
};
// ---------------------------------------------------------------------------
// Helpers — readable names for bitmask flags
// ---------------------------------------------------------------------------
var _roleNames = {};
for (var _i = 0, _a = Object.entries(SemanticRole); _i < _a.length; _i++) {
    var _b = _a[_i], name_1 = _b[0], val = _b[1];
    _roleNames[val] = name_1;
}
var _stateEntries = Object.entries(SemanticState).filter(function (_a) {
    var v = _a[1];
    return v !== 0;
});
var _traitEntries = Object.entries(SemanticTrait).filter(function (_a) {
    var v = _a[1];
    return v !== 0;
});
function roleName(role) {
    var _a;
    return (_a = _roleNames[role]) !== null && _a !== void 0 ? _a : "unknown(".concat(role, ")");
}
function stateNames(flags) {
    if (flags === 0)
        return "none";
    var active = [];
    for (var _i = 0, _stateEntries_1 = _stateEntries; _i < _stateEntries_1.length; _i++) {
        var _a = _stateEntries_1[_i], name_2 = _a[0], bit = _a[1];
        if (flags & bit)
            active.push(name_2);
    }
    switch (checkStateOf(flags)) {
        case SemanticCheckState.Checked:
            active.push("Checked");
            break;
        case SemanticCheckState.Mixed:
            active.push("Mixed");
            break;
    }
    return active.join(", ") || "none";
}
function traitNames(flags) {
    if (flags === 0)
        return "none";
    var active = [];
    for (var _i = 0, _traitEntries_1 = _traitEntries; _i < _traitEntries_1.length; _i++) {
        var _a = _traitEntries_1[_i], name_3 = _a[0], bit = _a[1];
        if (flags & bit)
            active.push(name_3);
    }
    return active.join(", ") || "none";
}


/***/ }),
/* 10 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AccessibilityOverlay: () => (/* binding */ AccessibilityOverlay)
/* harmony export */ });
/* harmony import */ var _claimedKeyEvents__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(11);
/* harmony import */ var _utils_canvasOffset__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(9);



var warnedUnpositionedWrapper = false;
/**
 * Warns once per page when no positioned element sits at or inside the canvas's
 * nearest scroll container: the overlay then can't scroll with the canvas. Reads only.
 */
function warnIfWrapperUnpositioned(canvas) {
    if (warnedUnpositionedWrapper)
        return;
    // Null when detached (or display:none / fixed); nothing to judge yet.
    var offsetParent = canvas.offsetParent;
    if (!offsetParent)
        return;
    var scrolls = function (v) { return v === "auto" || v === "scroll" || v === "overlay"; };
    var scroller = null;
    var el = canvas.parentElement;
    // Bounds pathological nesting.
    var MAX_ANCESTOR_WALK = 32;
    for (var i = 0; el && el !== document.documentElement && i < MAX_ANCESTOR_WALK; i++, el = el.parentElement) {
        var style = getComputedStyle(el);
        if (scrolls(style.overflowX) || scrolls(style.overflowY)) {
            scroller = el;
            break;
        }
    }
    // Only the viewport scrolls: any offsetParent scrolls with the page.
    if (!scroller || scroller.contains(offsetParent))
        return;
    warnedUnpositionedWrapper = true;
    console.warn('[Rive] Semantics: give the element wrapping the <canvas> "position: relative" (or another positioned value) so the semantic overlay scrolls with the canvas. Without it, screen readers may scroll to stale positions when the canvas is inside a scrolling container.');
}
/**
 * Creates and manages an invisible DOM tree overlaying a Rive canvas. This is for
 * screen readers to discover and interact with the Rive content.
 *
 * Each semantic node in the {@link SemanticTreeModel} gets a corresponding
 * DOM element with appropriate ARIA role, states, and action handlers so
 * assistive technologies (i.e. screen readers) can discover
 * and interact with the Rive content.
 *
 * Each node receives a prefixed ID (`id=rive-{instanceId}-sem-{nodeId}`) to avoid host-page ID collisions.
 * The nodeID is Rive's semantic node ID from core runtime.
 * Each node is styled with `pointer-events: none`. Interactive nodes can receive
 * programmatic focus and keydown events without entering the browser Tab order.
 */
var AccessibilityOverlay = /** @class */ (function () {
    function AccessibilityOverlay(options) {
        var _this = this;
        var _a, _b;
        this.elements = new Map();
        /** Visually-hidden description spans keyed by node ID, referenced by aria-describedby. */
        this.descElements = new Map();
        this.lastSemanticVersion = -1;
        this.lastGeometryVersion = -1;
        /** Text elements whose fit-scale needs recomputing, batched per update (see flushTextGeometry). */
        this.pendingTextGeometry = [];
        /** Last measured box-size|text key per text element, to skip redundant re-measures. */
        this.textGeometryKeys = new WeakMap();
        /** Node data last passed to applyAttributes per element; see {@link setEditingHostNode}. */
        this.appliedNodes = new WeakMap();
        this.lastCanvasPositioning = {
            width: -1, height: -1, offsetTop: -1, offsetLeft: -1,
        };
        /**
         * Set when a ResizeObserver/window-resize signals the canvas geometry may have
         * changed, cleared once the transform is re-synced. Lets {@link needsUpdate}
         * report geometry changes without a per-frame `getBoundingClientRect()` reflow.
         * Starts true so the first update computes the transform.
         */
        this._geometryDirty = true;
        /** True while reconciling the DOM (reserved for future focus-sync guards). */
        this.isUpdating = false;
        /** Node whose element the editing host stands in for, or null. */
        this.editingHostNodeId = null;
        /** Semantic version last folded into the editing host's decoration. */
        this.editingHostSemanticVersion = -1;
        /**
         * Single child div of the overlay container that carries the artboard→CSS
         * transform. All semantic node elements are children of this div and express
         * their positions in raw artboard-space coordinates. The CSS transform on
         * this container maps artboard units to CSS pixels in one GPU pass — no
         * per-node matrix multiplication required.
         */
        this.transformContainer = null;
        this._artboardBounds = { minX: 0, minY: 0, maxX: 0, maxY: 0 };
        this.repositionTimer = null;
        this.canvasResizeObserver = null;
        this.parentResizeObserver = null;
        /**
         * Detects canvas *position* drift. See {@link observePosition}.
         */
        this.positionObserver = null;
        this._onWindowResize = function () { return _this.scheduleReposition(); };
        this.instanceId = options.instanceId;
        this.fireAction = options.fireAction;
        this.requestFocus = options.requestFocus;
        this.clearFocus = options.clearFocus;
        this.canvas = options.canvas;
        this.semanticsOptions = options.semanticsOptions;
        this.allowFocusInterrupt = (_a = options.allowFocusInterrupt) !== null && _a !== void 0 ? _a : false;
        this.isEditingHostFocused = (_b = options.isEditingHostFocused) !== null && _b !== void 0 ? _b : (function () { return false; });
        this.container = this.createContainer(options.canvas);
        this.attachPositionObservers();
        warnIfWrapperUnpositioned(options.canvas);
    }
    /**
     * Hide the stood-in node's element (no duplicate textbox for AT); re-derive the previous
     * one's aria-hidden.
     */
    AccessibilityOverlay.prototype.setEditingHostNode = function (nodeId) {
        if (this.editingHostNodeId === nodeId)
            return;
        var previous = this.editingHostNodeId;
        this.editingHostNodeId = nodeId;
        if (previous !== null) {
            var previousEl = this.elements.get(previous);
            // Re-derive rather than un-hide: the node may have become Hidden mid-session.
            if (previousEl) {
                var previousNode = this.appliedNodes.get(previousEl);
                if (previousNode && this.isAriaHidden(previousNode)) {
                    setAttr(previousEl, "aria-hidden", "true");
                }
                else {
                    removeAttr(previousEl, "aria-hidden");
                }
            }
        }
        if (nodeId !== null) {
            var el = this.elements.get(nodeId);
            if (el)
                setAttr(el, "aria-hidden", "true");
        }
    };
    /**
     * Describe the focused text field on the host and hide its element; no-op unless
     * semantics changed.
     * @param force - apply even if semantics are unchanged (session start).
     */
    AccessibilityOverlay.prototype.syncEditingHost = function (tree, host, force) {
        var _a;
        if (!force && tree.semanticVersion === this.editingHostSemanticVersion)
            return;
        this.editingHostSemanticVersion = tree.semanticVersion;
        var node = tree.focusedNode();
        if (node === undefined || node.role !== _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.textField) {
            // Nothing to describe; drop the stale description rather than misname the host.
            if (this.editingHostNodeId !== null) {
                host.resetDecoration();
                this.setEditingHostNode(null);
            }
            return;
        }
        // Every key is passed on every call, nulls included, so nothing survives from
        // the previously described field.
        host.setSecure((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(node.stateFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Obscured));
        host.decorate({
            "aria-label": node.label || null,
            "aria-readonly": (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(node.stateFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.ReadOnly) ? "true" : null,
            "aria-multiline": (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(node.stateFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Multiline) ? "true" : null,
            // Trait-gated to match applyAttributes.
            "aria-required": (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(node.traitFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Requirable) &&
                (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(node.stateFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Required)
                ? "true"
                : null,
            // The hint span applyAttributes maintains (update() runs earlier in the frame).
            "aria-describedby": (node.hint && ((_a = this.descElements.get(node.id)) === null || _a === void 0 ? void 0 : _a.id)) || null,
        });
        this.setEditingHostNode(node.id);
    };
    /** True while the editing host stands in for a node's element. */
    AccessibilityOverlay.prototype.hasEditingHost = function () {
        return this.editingHostNodeId !== null;
    };
    /**
     * Undo the stand-in; if the host still has DOM focus, move it to the focused node's
     * element so AT announces it.
     */
    AccessibilityOverlay.prototype.releaseEditingHost = function (tree, host) {
        var _a;
        host === null || host === void 0 ? void 0 : host.resetDecoration();
        this.setEditingHostNode(null);
        this.editingHostSemanticVersion = -1;
        if (!(host === null || host === void 0 ? void 0 : host.hasDomFocus()))
            return;
        var focusedNodeId = (_a = tree === null || tree === void 0 ? void 0 : tree.focusedNode()) === null || _a === void 0 ? void 0 : _a.id;
        if (focusedNodeId !== undefined)
            this.focusNodeElement(focusedNodeId);
    };
    /** Move DOM focus onto a node's element. No-op for a node with no element. */
    AccessibilityOverlay.prototype.focusNodeElement = function (nodeId) {
        var el = this.elements.get(nodeId);
        if (!el)
            return;
        this.focusElementInPlace(el);
    };
    // The overlay is positioned outside the canvas's scroll chain, so a plain focus()
    // would scroll the root instead; scroll the canvas into view through its real ancestors.
    AccessibilityOverlay.prototype.focusElementInPlace = function (el) {
        var _a, _b;
        this.syncContainerBeforeFocus();
        el.focus({ preventScroll: true });
        (_b = (_a = this.canvas).scrollIntoView) === null || _b === void 0 ? void 0 : _b.call(_a, {
            block: "nearest",
            inline: "nearest",
            behavior: "instant",
        });
        // The scroll moved the canvas; re-align now rather than after the observer throttle.
        this.syncContainerGeometry();
        this.observePosition();
    };
    AccessibilityOverlay.prototype.getSemanticOverlayContainer = function () {
        return this.container;
    };
    // ---- Container lifecycle ----
    // Keep the a11y tree overlay matched to the canvas's position and size:
    // 1. The canvas resized           — ResizeObserver
    // 2. The canvas's parent resized   — ResizeObserver
    // 3. The window resized            — resize event
    // 4. The canvas moved/drifted      — IntersectionObserver (see observePosition)
    AccessibilityOverlay.prototype.attachPositionObservers = function () {
        var _this = this;
        this.canvasResizeObserver = new ResizeObserver(function () { return _this.scheduleReposition(); });
        this.canvasResizeObserver.observe(this.canvas);
        var parent = this.canvas.parentElement;
        if (parent) {
            this.parentResizeObserver = new ResizeObserver(function () { return _this.scheduleReposition(); });
            this.parentResizeObserver.observe(parent);
        }
        window.addEventListener("resize", this._onWindowResize);
        this.observePosition();
    };
    /**
     * Arms an IntersectionObserver whose root box is bounded to the canvas, so it
     * fires when the canvas moves relative to the viewport — position drift that
     * no ResizeObserver reports. Lets us re-sync the overlay container on a move
     * instead of recalculating the canvas bounding box every frame.
     */
    AccessibilityOverlay.prototype.observePosition = function () {
        var _this = this;
        var _a;
        if (typeof IntersectionObserver === "undefined")
            return;
        (_a = this.positionObserver) === null || _a === void 0 ? void 0 : _a.disconnect();
        this.positionObserver = null;
        var rect = this.canvas.getBoundingClientRect();
        // Can't frame a zero-area element; it will re-arm on the next reposition.
        if (!rect.width || !rect.height)
            return;
        // Shrink the viewport root box down to exactly the canvas: a negative inset
        // from each viewport edge to the matching canvas edge, in CSS shorthand
        // order (top, right, bottom, left). Rounded so sub-pixel jitter doesn't trip
        // the 1.0 threshold.
        var insetToPx = function (v) { return "".concat(-Math.round(v), "px"); };
        var rootMargin = [
            rect.top, // top:    viewport top → canvas top
            window.innerWidth - rect.right, // right:  viewport right → canvas right
            window.innerHeight - rect.bottom, // bottom: viewport bottom → canvas bottom
            rect.left, // left:   viewport left → canvas left
        ]
            .map(insetToPx)
            .join(" ");
        // The observer emits an initial notification for the current (contained)
        // state; ignore that and only react to a subsequent move.
        var armed = false;
        this.positionObserver = new IntersectionObserver(function () {
            if (!armed) {
                armed = true;
                return;
            }
            _this.scheduleReposition();
        }, { threshold: 1.0, rootMargin: rootMargin });
        this.positionObserver.observe(this.canvas);
    };
    AccessibilityOverlay.prototype.scheduleReposition = function () {
        var _this = this;
        // A resize/move may have changed canvas size/scale/position; force a
        // transform recompute on the next frame's update.
        this._geometryDirty = true;
        if (this.repositionTimer !== null)
            return;
        this.repositionTimer = setTimeout(function () {
            _this.repositionTimer = null;
            _this.syncContainerGeometry();
            // Re-arm the position observer at the canvas's new location.
            _this.observePosition();
        }, 500); // Throttle to avoid rapid style recalculations
    };
    /** Returns true when the container's size changed (node transforms need recomputing). */
    AccessibilityOverlay.prototype.syncContainerGeometry = function () {
        var rect = this.canvas.getBoundingClientRect();
        var _a = (0,_utils_canvasOffset__WEBPACK_IMPORTED_MODULE_1__.canvasOffset)(this.canvas), top = _a.top, left = _a.left;
        var sizeChanged = rect.width !== this.lastCanvasPositioning.width ||
            rect.height !== this.lastCanvasPositioning.height;
        if (!sizeChanged &&
            top === this.lastCanvasPositioning.offsetTop &&
            left === this.lastCanvasPositioning.offsetLeft)
            return false;
        this.container.style.top = top + "px";
        this.container.style.left = left + "px";
        this.container.style.width = rect.width + "px";
        this.container.style.height = rect.height + "px";
        this.container.tabIndex = -1;
        this.lastCanvasPositioning.width = rect.width;
        this.lastCanvasPositioning.height = rect.height;
        this.lastCanvasPositioning.offsetTop = top;
        this.lastCanvasPositioning.offsetLeft = left;
        return sizeChanged;
    };
    /**
     * Re-align the container right before focusing one of its elements. The position
     * observer re-syncs after scrolling on a throttle; focusing an element while the
     * container is stale would make the browser scroll the page to where it sits.
     */
    AccessibilityOverlay.prototype.syncContainerBeforeFocus = function () {
        if (this.syncContainerGeometry())
            this._geometryDirty = true;
    };
    AccessibilityOverlay.prototype.createContainer = function (canvas) {
        var _a, _b;
        var container = document.createElement("div");
        container.id = "rive-a11y-".concat(this.instanceId);
        container.setAttribute("role", "region");
        container.setAttribute("aria-label", (_b = (_a = this.semanticsOptions) === null || _a === void 0 ? void 0 : _a.riveCanvasLabel) !== null && _b !== void 0 ? _b : "Rive animation");
        // Size to the canvas's CSS layout box, not the parent container.
        var rect = canvas.getBoundingClientRect();
        var _c = (0,_utils_canvasOffset__WEBPACK_IMPORTED_MODULE_1__.canvasOffset)(this.canvas), top = _c.top, left = _c.left;
        container.style.cssText = [
            "position:absolute",
            "top:".concat(top, "px"),
            "left:".concat(left, "px"),
            "line-height:normal",
            "font-size:16px",
            "width:".concat(rect.width, "px"),
            "height:".concat(rect.height, "px"),
            "overflow:hidden",
            "pointer-events:none",
            // Visually hidden but still in the accessibility tree.
            // `display:none` and `visibility:hidden` would hide from AT.
            "opacity:0",
        ].join(";");
        canvas.insertAdjacentElement("afterend", container);
        return container;
    };
    /**
     * Returns what changed since the last update, or null if nothing changed.
     *
     * Callers use this to avoid recomputing the (relatively expensive)
     * artboard→canvas transform on frames where only node bounds changed in the
     * tree: the transform only needs recomputing when `layoutChanged` is true.
     */
    AccessibilityOverlay.prototype.needsUpdate = function (tree) {
        var semanticChanged = tree.semanticVersion !== this.lastSemanticVersion;
        var nodeGeometryChanged = tree.geometryVersion !== this.lastGeometryVersion;
        var layoutChanged = this._geometryDirty || !this.transformContainer;
        if (!semanticChanged && !nodeGeometryChanged && !layoutChanged)
            return null;
        return { semanticChanged: semanticChanged, nodeGeometryChanged: nodeGeometryChanged, layoutChanged: layoutChanged };
    };
    /**
     * Update the overlay DOM to reflect the current state of the semantic tree.
     * Call once per frame after `applyDiff` when {@link needsUpdate} reports a
     * change, when layout/transform inputs are dirty, or when a fresh
     * `forwardMat` is supplied (even if the tree versions are unchanged).
     *
     * @param tree           The in-memory semantic tree model
     * @param forwardMat     Artboard→canvas-pixel transform from `computeAlignment`,
     *                       or null to reuse the existing CSS transform on the
     *                       transform container
     * @param dpr            Device pixel ratio used for the canvas backing store
     * @param artboardBounds The artboard's own bounding rectangle
     */
    AccessibilityOverlay.prototype.update = function (tree, forwardMat, dpr, artboardBounds, change) {
        var overlayChange = change !== null && change !== void 0 ? change : this.needsUpdate(tree);
        if (!overlayChange && forwardMat) {
            overlayChange = {
                semanticChanged: false,
                nodeGeometryChanged: false,
                layoutChanged: true,
            };
        }
        if (!overlayChange)
            return;
        this.performUpdate(tree, forwardMat, dpr, artboardBounds, overlayChange);
    };
    AccessibilityOverlay.prototype.performUpdate = function (tree, forwardMat, dpr, artboardBounds, change) {
        var _a;
        var semanticChanged = change.semanticChanged, nodeGeometryChanged = change.nodeGeometryChanged;
        // Per-node change sets only describe the most recent applyDiff. If more
        // than one semantic version elapsed since our last update (first build,
        // or a diff we never consumed), fall back to re-applying attributes on
        // every node rather than trusting an incomplete set.
        var reapplyAllAttributes = tree.semanticVersion - this.lastSemanticVersion > 1;
        this.lastSemanticVersion = tree.semanticVersion;
        this.lastGeometryVersion = tree.geometryVersion;
        this.isUpdating = true;
        this._artboardBounds = artboardBounds;
        // Container box + artboard transform only run when a fresh forwardMat was
        // supplied (layout/transform dirty). Node-only bounds updates reuse the
        // existing CSS transform and go through updateGeometryForChangedNodes.
        // Skipping syncContainerGeometry here on semantic-only frames avoids a
        // getBoundingClientRect() reflow on every animation frame. The throttled
        // scheduleReposition() path still keeps the container aligned when the page
        // layout shifts.
        if (forwardMat) {
            this.syncContainerGeometry();
            this.syncTransformContainer(forwardMat, dpr, artboardBounds);
            // Transform is now in sync with the latest layout.
            this._geometryDirty = false;
        }
        if (semanticChanged) {
            var rootEl = (_a = this.transformContainer) !== null && _a !== void 0 ? _a : this.container;
            var activeIds_1 = new Set();
            this.rebuildChildren(rootEl, tree.roots, tree, 0, // parentLeft in artboard space (transform container origin)
            0, // parentTop  in artboard space
            activeIds_1, reapplyAllAttributes);
            var staleIds_2 = [];
            this.elements.forEach(function (_el, id) {
                if (!activeIds_1.has(id))
                    staleIds_2.push(id);
            });
            for (var _i = 0, staleIds_1 = staleIds_2; _i < staleIds_1.length; _i++) {
                var id = staleIds_1[_i];
                var el = this.elements.get(id);
                if (el && el.parentNode)
                    el.parentNode.removeChild(el);
                this.elements.delete(id);
                var desc = this.descElements.get(id);
                if (desc && desc.parentNode)
                    desc.parentNode.removeChild(desc);
                this.descElements.delete(id);
            }
        }
        else if (nodeGeometryChanged) {
            this.updateGeometryForChangedNodes(tree);
        }
        // Text scaling needs layout reads; batch them into one pass after all
        // position/attribute writes so each frame forces at most one reflow.
        this.flushTextGeometry();
        this.isUpdating = false;
    };
    /** Remove the overlay from the DOM entirely. */
    AccessibilityOverlay.prototype.destroy = function () {
        var _a, _b, _c;
        if (this.repositionTimer !== null) {
            clearTimeout(this.repositionTimer);
            this.repositionTimer = null;
        }
        window.removeEventListener("resize", this._onWindowResize);
        (_a = this.canvasResizeObserver) === null || _a === void 0 ? void 0 : _a.disconnect();
        (_b = this.parentResizeObserver) === null || _b === void 0 ? void 0 : _b.disconnect();
        (_c = this.positionObserver) === null || _c === void 0 ? void 0 : _c.disconnect();
        if (this.container.parentNode) {
            this.container.parentNode.removeChild(this.container);
        }
        this.elements.clear();
        this.descElements.clear();
        this.pendingTextGeometry.length = 0;
    };
    // ---- Tree → DOM reconciliation ----
    /**
     * Reconcile a parent DOM element's children with an ordered list of
     * semantic node IDs. Creates, updates, and reorders elements as needed.
     *
     * Node positions are expressed in artboard-space coordinates. The CSS
     * transform on the transform container maps artboard units to CSS pixels,
     * so no per-node matrix multiplication is required here.
     *
     * @param parentArtboardLeft  Absolute artboard minX of the parent node (0 for roots)
     * @param parentArtboardTop   Absolute artboard minY of the parent node (0 for roots)
     */
    AccessibilityOverlay.prototype.rebuildChildren = function (parentEl, childIds, tree, parentArtboardLeft, parentArtboardTop, activeIds, applyAllAttributes) {
        for (var i = 0; i < childIds.length; i++) {
            var nodeId = childIds[i];
            var nodeData = tree.nodeById(nodeId);
            if (!nodeData)
                continue;
            activeIds.add(nodeId);
            var el = this.elements.get(nodeId);
            var isNew = !el;
            if (!el) {
                el = this.createElement(nodeData);
                this.elements.set(nodeId, el);
            }
            // Attributes are only applied to new elements and nodes whose semantic
            // fields changed in the latest diff. Skipping redundant setAttribute
            // calls eliminates WebKit AX notifications that knock VoiceOver off its
            // current element.
            if (isNew || applyAllAttributes || tree.semanticChangedIds.has(nodeId)) {
                this.applyAttributes(el, nodeData);
            }
            this.applyPosition(el, nodeData, parentArtboardLeft, parentArtboardTop);
            // Only touch the DOM tree if the element isn't already in the correct
            // position. Moving a focused element can blur it and knock AT off the
            // current node.
            var currentChild = parentEl.children[i];
            if (currentChild !== el) {
                if (currentChild) {
                    parentEl.insertBefore(el, currentChild);
                }
                else {
                    parentEl.appendChild(el);
                }
            }
            // Reflect the runtime Focused state into DOM focus. Runs after insertion
            // so the element is attached, and skips elements that already hold focus.
            // The cheap trait/state flag checks gate the (per-node) DOM queries below,
            // so the activeElement/closest/contains walks only run for a node that is
            // actually focusable + focused — not for every node on every frame.
            if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(nodeData.traitFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Focusable) &&
                (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(nodeData.stateFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Focused)) {
                var active = document.activeElement;
                // While focus is inside one of our modal dialogs, don't pull it back
                // out to a background node.
                var focusedModal = active === null || active === void 0 ? void 0 : active.closest('[aria-modal="true"]');
                var trappedByModal = !!focusedModal &&
                    this.container.contains(focusedModal) &&
                    !focusedModal.contains(el);
                // Not while the proxy has focus (would steal the caret, drop the keyboard) nor onto
                // its aria-hidden stand-in.
                if (nodeId !== this.editingHostNodeId &&
                    active !== el &&
                    !trappedByModal &&
                    !this.isEditingHostFocused() &&
                    this.canMoveFocus()) {
                    // No scrollIntoView: this runs on semantic diffs and must not drag the page.
                    this.syncContainerBeforeFocus();
                    el.focus({ preventScroll: true });
                }
            }
            // Recurse into children with this node's absolute artboard position.
            if (nodeData.children.length > 0) {
                this.rebuildChildren(el, nodeData.children, tree, nodeData.minX, nodeData.minY, activeIds, applyAllAttributes);
            }
            // Focus a modal/alert dialog when it first appears (after children are
            // built so the focus target can be resolved from the subtree).
            if (isNew)
                this.autoFocusDialogOnAppear(el, nodeData, tree);
        }
    };
    /**
     * Reposition only the subtrees whose bounds changed in the latest diff.
     * Descendants are included because node CSS positions are parent-relative.
     */
    AccessibilityOverlay.prototype.updateGeometryForChangedNodes = function (tree) {
        var _a, _b;
        for (var _i = 0, _c = Array.from(tree.geometryChangedIds); _i < _c.length; _i++) {
            var nodeId = _c[_i];
            var nodeData = tree.nodeById(nodeId);
            if (!nodeData)
                continue;
            var parentLeft = 0;
            var parentTop = 0;
            var parentEl = (_a = this.transformContainer) !== null && _a !== void 0 ? _a : this.container;
            if (nodeData.parentId >= 0) {
                var parent_1 = tree.nodeById(nodeData.parentId);
                if (parent_1) {
                    parentLeft = parent_1.minX;
                    parentTop = parent_1.minY;
                    parentEl = (_b = this.elements.get(nodeData.parentId)) !== null && _b !== void 0 ? _b : parentEl;
                }
            }
            this.updateNodeGeometrySubtree(tree, nodeId, parentLeft, parentTop, parentEl);
        }
    };
    AccessibilityOverlay.prototype.updateNodeGeometrySubtree = function (tree, nodeId, parentArtboardLeft, parentArtboardTop, _parentEl) {
        var nodeData = tree.nodeById(nodeId);
        if (!nodeData)
            return;
        var el = this.elements.get(nodeId);
        if (!el)
            return;
        this.applyPosition(el, nodeData, parentArtboardLeft, parentArtboardTop);
        for (var _i = 0, _a = nodeData.children; _i < _a.length; _i++) {
            var childId = _a[_i];
            this.updateNodeGeometrySubtree(tree, childId, nodeData.minX, nodeData.minY, el);
        }
    };
    /**
     * Whether the overlay may move focus now. Following focus already inside this
     * instance is always allowed; pulling it in from the host page is gated behind
     * allowFocusInterrupt (from the Rive class).
     */
    AccessibilityOverlay.prototype.canMoveFocus = function () {
        var active = document.activeElement;
        var focusAlreadyInScope = active === this.canvas || this.container.contains(active);
        return focusAlreadyInScope || this.allowFocusInterrupt;
    };
    /**
     * Move focus into a newly appeared modal/alert dialog so screen readers
     * announce and read its content (web ATs don't auto-enter a freshly mounted
     * dialog). Skips when focus can't move (see canMoveFocus) or a descendant
     * already holds it. The dialog's aria-modal keeps focus trapped inside.
     */
    AccessibilityOverlay.prototype.autoFocusDialogOnAppear = function (el, node, tree) {
        var _a;
        if (!isModalDialogRole(node.role, node.stateFlags))
            return;
        if (!this.canMoveFocus())
            return;
        // A descendant already holds focus — don't override it.
        var active = document.activeElement;
        if (active && active !== el && el.contains(active))
            return;
        var target = (_a = this.routeDefaultFocusTarget(node, tree)) !== null && _a !== void 0 ? _a : el;
        if (!target.hasAttribute("tabindex"))
            target.setAttribute("tabindex", "-1");
        if (document.activeElement !== target)
            target.focus({ preventScroll: true });
    };
    /**
     * Resolve the element assistive technologies (AT) should focus on appearance. Walks the subtree
     * depth-first and returns the first focusable node's host element, else the
     * inner <span> of the first labeled leaf. Container and unlabeled nodes are
     * descended into but never focused. Returns null if nothing qualifies.
     */
    AccessibilityOverlay.prototype.routeDefaultFocusTarget = function (node, tree) {
        var _a;
        for (var _i = 0, _b = node.children; _i < _b.length; _i++) {
            var childId = _b[_i];
            var child = tree.nodeById(childId);
            if (!child)
                continue;
            var childEl = this.elements.get(childId);
            // Focusable node → its host element (even if it has children).
            if (childEl && isFocusableNode(child))
                return childEl;
            // Container or unlabeled node → descend without focusing it.
            if (child.children.length > 0 || !child.label) {
                var nested = this.routeDefaultFocusTarget(child, tree);
                if (nested)
                    return nested;
                continue;
            }
            // Labeled leaf → its inner label span.
            if (childEl) {
                return (_a = childEl.querySelector(":scope > span")) !== null && _a !== void 0 ? _a : childEl;
            }
        }
        return null;
    };
    Object.defineProperty(AccessibilityOverlay.prototype, "nodeIdPrefix", {
        // ---- Element creation ----
        /** Shared `id` prefix for all semantic node elements of this instance. */
        get: function () {
            return "rive-".concat(this.instanceId, "-sem-");
        },
        enumerable: false,
        configurable: true
    });
    /** Recover the semantic node ID from an overlay element, or null. */
    AccessibilityOverlay.prototype.nodeIdFromElement = function (el) {
        if (!el.id.startsWith(this.nodeIdPrefix))
            return null;
        var raw = el.id.slice(this.nodeIdPrefix.length);
        // Guard the empty string explicitly: Number("") is 0, not NaN.
        if (!raw)
            return null;
        var id = Number(raw);
        return Number.isNaN(id) ? null : id;
    };
    AccessibilityOverlay.prototype.createElement = function (node) {
        var tag = tagForRole(node.role);
        var el = document.createElement(tag);
        el.id = "".concat(this.nodeIdPrefix).concat(node.id);
        el.style.cssText = BASE_NODE_STYLE;
        if (node.role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.text) {
            // The positioned outer div is the AX element
            // VoiceOver uses for its highlight box; an inner <span> carries the text
            // without position:absolute (which would strip the span from VoiceOver's
            // bounds calculation).
            var textSpan = document.createElement("span");
            textSpan.style.cssText = SPAN_EXP;
            el.appendChild(textSpan);
        }
        this.attachActionHandlers(el, node);
        return el;
    };
    // ---- Action handlers ----
    /**
     * Wire arrow-key roving focus for a group member (tab, radio). Arrow keys
     * move focus to the next/previous member (wrapping), optionally Home/End jump
     * to first/last, and the newly focused member receives a tap action.
     */
    AccessibilityOverlay.prototype.attachRovingNav = function (el, opts) {
        var _this = this;
        el.addEventListener("keydown", function (e) {
            var target = null;
            if (e.key === "ArrowRight" || e.key === "ArrowDown")
                target = "next";
            else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
                target = "prev";
            else if (opts.includeHomeEnd && e.key === "Home")
                target = "first";
            else if (opts.includeHomeEnd && e.key === "End")
                target = "last";
            if (!target)
                return;
            (0,_claimedKeyEvents__WEBPACK_IMPORTED_MODULE_0__.claimKeyEvent)(e);
            var members = opts.members();
            var idx = members.indexOf(el);
            if (idx < 0)
                return;
            var n = members.length;
            var next = target === "next" ? members[(idx + 1) % n]
                : target === "prev" ? members[(idx - 1 + n) % n]
                    : target === "first" ? members[0]
                        : members[n - 1];
            if (next && next !== el) {
                _this.focusElementInPlace(next);
                var nextId = _this.nodeIdFromElement(next);
                if (nextId !== null)
                    _this.fireAction(nextId, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticActionType.tap);
            }
        });
    };
    AccessibilityOverlay.prototype.attachActionHandlers = function (el, node) {
        var _this = this;
        var role = node.role;
        var nodeId = node.id;
        if (isClickableRole(role)) {
            el.addEventListener("click", function () {
                _this.fireAction(nodeId, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticActionType.tap);
            });
            // Links activate on Enter only (Space scrolls the page per browser
            // convention). All other clickable roles accept both Enter and Space.
            var activationKeys_1 = role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.link ? ["Enter"] : ["Enter", " "];
            el.addEventListener("keydown", function (e) {
                if (activationKeys_1.includes(e.key)) {
                    (0,_claimedKeyEvents__WEBPACK_IMPORTED_MODULE_0__.claimKeyEvent)(e);
                    _this.fireAction(nodeId, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticActionType.tap);
                }
            });
        }
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.slider) {
            el.addEventListener("keydown", function (e) {
                if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                    (0,_claimedKeyEvents__WEBPACK_IMPORTED_MODULE_0__.claimKeyEvent)(e);
                    _this.fireAction(nodeId, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticActionType.increase);
                }
                else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                    (0,_claimedKeyEvents__WEBPACK_IMPORTED_MODULE_0__.claimKeyEvent)(e);
                    _this.fireAction(nodeId, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticActionType.decrease);
                }
            });
        }
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tab) {
            this.attachRovingNav(el, {
                includeHomeEnd: true,
                members: function () {
                    var parent = el.parentElement;
                    if (!parent)
                        return [];
                    return Array.from(parent.children).filter(function (c) {
                        return c instanceof HTMLElement && c.getAttribute("role") === "tab";
                    });
                },
            });
        }
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.radioButton) {
            this.attachRovingNav(el, {
                includeHomeEnd: false,
                members: function () {
                    var _a;
                    var group = (_a = el.closest('[role="radiogroup"]')) !== null && _a !== void 0 ? _a : el.parentElement;
                    if (!group)
                        return [];
                    return Array.from(group.querySelectorAll('[role="radio"]'));
                },
            });
        }
        // Focus handler for nodes with the Focusable trait. When AT focuses an
        // element, notify the C++ runtime so it can update internal focus state
        // (visual focus rings, etc.). Gated on Focusable trait
        if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(node.traitFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Focusable)) {
            el.addEventListener("focus", function () {
                _this.requestFocus(nodeId);
            });
        }
    };
    // ---- Attribute application ----
    AccessibilityOverlay.prototype.isAriaHidden = function (node) {
        var role = node.role;
        var flags = node.stateFlags;
        // Hide from AT when explicitly hidden, or when an image has no accessible
        // name — a nameless role="img" is a WCAG 1.1.1 violation; treat it as
        // decorative instead.
        var isDecorativeImage = role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.image && !node.label;
        // The <input> proxy is the accessible element for the node it stands in for.
        var isEditingHostStandIn = node.id === this.editingHostNodeId;
        return ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Hidden) ||
            // Obscured text fields stay reachable (value withheld, like a native password input).
            ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Obscured) && role !== _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.textField) ||
            isDecorativeImage ||
            isEditingHostStandIn);
    };
    AccessibilityOverlay.prototype.applyAttributes = function (el, node) {
        var _a, _b, _c;
        this.appliedNodes.set(el, node);
        var role = node.role;
        var flags = node.stateFlags;
        var traits = node.traitFlags;
        // Role
        var ariaRole = ariaRoleForSemantic(role);
        if (ariaRole) {
            setAttr(el, "role", ariaRole);
        }
        else {
            removeAttr(el, "role");
        }
        // Links: a bare <a> with no href has no link semantics, so set the role
        // explicitly (ariaRoleForSemantic returns null for link → native <a>).
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.link) {
            setAttr(el, "role", "link");
        }
        // Tabindex — keep the screen-reader overlay out of the browser's sequential
        // Tab order. Interactive/focusable nodes remain programmatically focusable
        // so AT/runtime focus sync can still target them when needed. List items are
        // included because Mobile Safari won't iterate them otherwise.
        if (isInteractiveRole(role) ||
            (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(traits, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Focusable) ||
            role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.listItem) {
            setAttr(el, "tabindex", "-1");
        }
        else {
            removeAttr(el, "tabindex");
        }
        // Label / value / hint
        if (node.label) {
            setAttr(el, "aria-label", node.label);
        }
        else {
            removeAttr(el, "aria-label");
        }
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.slider) {
            if (node.value) {
                // aria-valuenow must be numeric; keep the display string (e.g. "75%")
                // in aria-valuetext only.
                var numericValue = parseFloat(node.value);
                if (Number.isFinite(numericValue)) {
                    setAttr(el, "aria-valuenow", String(numericValue));
                }
                else {
                    removeAttr(el, "aria-valuenow");
                }
                setAttr(el, "aria-valuetext", node.value);
            }
            else {
                removeAttr(el, "aria-valuenow");
                removeAttr(el, "aria-valuetext");
            }
            // TODO: aria-valuemin / aria-valuemax are required by ARIA.
            // Defaulting to horizontal; vertical sliders need orientation data from C++.
            setAttr(el, "aria-orientation", "horizontal");
            setBoolAttr(el, "aria-readonly", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.ReadOnly));
        }
        else {
            removeAttr(el, "aria-valuenow");
            removeAttr(el, "aria-valuetext");
            removeAttr(el, "aria-orientation");
            removeAttr(el, "aria-readonly");
        }
        if (node.hint) {
            var descId = "rive-".concat(this.instanceId, "-desc-").concat(node.id);
            var descEl = this.descElements.get(node.id);
            if (!descEl) {
                descEl = document.createElement("span");
                descEl.id = descId;
                descEl.style.cssText = DESC_SPAN_STYLE;
                this.container.appendChild(descEl);
                this.descElements.set(node.id, descEl);
            }
            if (descEl.textContent !== node.hint)
                descEl.textContent = node.hint;
            setAttr(el, "aria-describedby", descId);
        }
        else {
            removeAttr(el, "aria-describedby");
            var staleDesc = this.descElements.get(node.id);
            if (staleDesc) {
                if (staleDesc.parentNode)
                    staleDesc.parentNode.removeChild(staleDesc);
                this.descElements.delete(node.id);
            }
        }
        // Text nodes: use textContent rather than aria-label so screen readers
        // announce the text in virtual/browse mode (aria-label on a bare <span>
        // with no widget role is ignored by some AT in document browse mode).
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.text) {
            var textSpan = (_a = el.querySelector(":scope > span")) !== null && _a !== void 0 ? _a : el;
            var text = (_b = node.label) !== null && _b !== void 0 ? _b : "";
            if (textSpan.textContent !== text)
                textSpan.textContent = text;
            removeAttr(el, "aria-label");
            if (node.headingLevel > 0) {
                setAttr(el, "role", "heading");
                setAttr(el, "aria-level", String(node.headingLevel));
            }
            else {
                // The generic role branch above already cleared role="heading";
                // aria-level must go with it when a heading reverts to plain text.
                removeAttr(el, "aria-level");
            }
        }
        // ---- Trait-gated states ----
        // Only set the ARIA property when the trait is present. When the trait
        // is absent, remove the attribute so AT sees "not applicable" rather
        // than "false".
        if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(traits, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Expandable) && ARIA_EXPANDED_ROLES.has(role)) {
            setBoolAttr(el, "aria-expanded", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Expanded));
        }
        else {
            removeAttr(el, "aria-expanded");
        }
        // aria-selected is required on ALL tabs per ARIA spec regardless of trait;
        // for other roles it is trait-gated and guarded to ARIA_SELECTED_ROLES.
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tab) {
            setBoolAttr(el, "aria-selected", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Selected));
        }
        else if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(traits, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Selectable) && ARIA_SELECTED_ROLES.has(role)) {
            setBoolAttr(el, "aria-selected", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Selected));
        }
        else {
            removeAttr(el, "aria-selected");
        }
        if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(traits, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Checkable) && ARIA_CHECKED_ROLES.has(role)) {
            // Check state is a tri-state field, but not every checkable role
            // accepts all three values — see ARIA_MIXED_ROLES.
            var checkState = (0,_types__WEBPACK_IMPORTED_MODULE_2__.checkStateOf)(flags);
            if (checkState === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticCheckState.Mixed &&
                ARIA_MIXED_ROLES.has(role)) {
                setAttr(el, "aria-checked", "mixed");
            }
            else {
                setBoolAttr(el, "aria-checked", checkState === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticCheckState.Checked);
            }
        }
        else {
            removeAttr(el, "aria-checked");
        }
        if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(traits, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Toggleable)) {
            if (ARIA_PRESSED_ROLES.has(role)) {
                setBoolAttr(el, "aria-pressed", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Toggled));
            }
            else {
                removeAttr(el, "aria-pressed");
            }
            // switch uses aria-checked (not aria-pressed) for its on/off state.
            if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.switchControl) {
                setBoolAttr(el, "aria-checked", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Toggled));
            }
        }
        else {
            removeAttr(el, "aria-pressed");
        }
        if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(traits, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Requirable) && ARIA_REQUIRED_ROLES.has(role)) {
            setBoolAttr(el, "aria-required", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Required));
        }
        else {
            removeAttr(el, "aria-required");
        }
        if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(traits, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Enablable)) {
            setBoolAttr(el, "aria-disabled", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Disabled));
        }
        else {
            removeAttr(el, "aria-disabled");
        }
        // ---- Non-trait states ----
        if (this.isAriaHidden(node)) {
            setAttr(el, "aria-hidden", "true");
        }
        else {
            removeAttr(el, "aria-hidden");
        }
        if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.LiveRegion)) {
            setAttr(el, "aria-live", "polite");
        }
        else {
            removeAttr(el, "aria-live");
        }
        // textField-specific
        // TODO: Details here may change once we implement text inputs
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.textField) {
            setBoolAttr(el, "aria-readonly", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.ReadOnly));
            setBoolAttr(el, "aria-multiline", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Multiline));
            // Surface the current field value as DOM text so screen readers can
            // announce it. Only safe when the node has no semantic children —
            // setting textContent would remove any child elements from the DOM.
            if (node.children.length === 0) {
                var value = (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Obscured) ? "" : ((_c = node.value) !== null && _c !== void 0 ? _c : "");
                if (el.textContent !== value)
                    el.textContent = value;
            }
            else {
                // A value rendered earlier (before the node had children) must not linger,
                // least of all once the field turns Obscured.
                for (var _i = 0, _d = Array.from(el.childNodes); _i < _d.length; _i++) {
                    var child = _d[_i];
                    if (child.nodeType === Node.TEXT_NODE)
                        child.remove();
                }
            }
        }
        else {
            removeAttr(el, "aria-multiline");
        }
        // alertDialog is always modal per WAI-ARIA; a plain dialog only when the Modal state flag is set.
        if (isModalDialogRole(role, flags)) {
            setAttr(el, "aria-modal", "true");
        }
        else {
            removeAttr(el, "aria-modal");
        }
    };
    // ---- Positioning ----
    /**
     * Positions an element in artboard-space coordinates relative to its parent.
     *
     * Node bounds stay in raw artboard units — the CSS `transform: matrix(...)`
     * on the transform container maps artboard units to CSS pixels in one GPU
     * pass. No per-node forwardMat multiplication or DPR division needed here.
     *
     * Round to whole artboard units before comparing to avoid triggering AX
     * layout notifications from sub-unit floating-point animation jitter.
     */
    AccessibilityOverlay.prototype.applyPosition = function (el, node, parentArtboardLeft, parentArtboardTop) {
        // Clamp each node's rect to the artboard viewport before computing CSS.
        // Without this, nodes whose artboard bounds exceed the artboard (e.g. a
        // scroll list container whose height is the full content, not the viewport)
        // produce CSS heights that overflow the transform container. WebKit then
        // unions all descendant AX rects and extends the container's AX origin
        // above the canvas regardless of overflow:hidden on ancestors.
        var ab = this._artboardBounds;
        var clampedMinX = Math.max(node.minX, ab.minX);
        var clampedMinY = Math.max(node.minY, ab.minY);
        var clampedMaxX = Math.min(node.maxX, ab.maxX);
        var clampedMaxY = Math.min(node.maxY, ab.maxY);
        var elLeft = clampedMinX - parentArtboardLeft;
        var elTop = clampedMinY - parentArtboardTop;
        var elWidth = Math.max(0, clampedMaxX - clampedMinX);
        var elHeight = Math.max(0, clampedMaxY - clampedMinY);
        var tx = Math.round(elLeft);
        var ty = Math.round(elTop);
        var pxWidth = Math.round(elWidth) + "px";
        var pxHeight = Math.round(elHeight) + "px";
        // Use left/top layout properties for positioning. VoiceOver reliably
        // handles layout position + a single ancestor CSS transform (the transform
        // container). Chaining CSS transforms across multiple stacking contexts
        // (transform container → node identity → item translate) caused VoiceOver
        // to compute the correct SIZE but wrong POSITION. Artboard clamping above
        // guarantees tx/ty are always ≥ 0, so the negative-top overflow problem
        // that originally prompted the switch to CSS transforms no longer applies.
        var pxLeft = tx + "px";
        var pxTop = ty + "px";
        if (el.style.left !== pxLeft)
            el.style.left = pxLeft;
        if (el.style.top !== pxTop)
            el.style.top = pxTop;
        if (el.style.width !== pxWidth)
            el.style.width = pxWidth;
        if (el.style.height !== pxHeight)
            el.style.height = pxHeight;
        // Clear any CSS transform from a previous render pass.
        if (el.style.transform)
            el.style.transform = "";
        if (node.role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.text) {
            this.pendingTextGeometry.push(el);
        }
    };
    /**
     * Scale each queued text span to fit its layout box, batched so a frame
     * pays at most one synchronous layout: all measurement-reset writes first,
     * then all rect reads, then all transform writes. Interleaving
     * write→read→write per node would force a reflow per text node instead.
     *
     * Nodes whose box size and text are unchanged since the last pass are
     * skipped entirely (their existing transform is still correct — the scale
     * is a ratio of two rects, so ancestor transform changes cancel out).
     */
    AccessibilityOverlay.prototype.flushTextGeometry = function () {
        var _a;
        if (this.pendingTextGeometry.length === 0)
            return;
        // Phase 1 — writes: reset spans to their natural size for measurement.
        // The previous pass's scale must be cleared, or the rect reads below
        // would measure the scaled span and compound the correction.
        var toMeasure = [];
        for (var _i = 0, _b = this.pendingTextGeometry; _i < _b.length; _i++) {
            var host = _b[_i];
            var span = (_a = host.querySelector(":scope > span")) !== null && _a !== void 0 ? _a : host;
            var key = "".concat(host.style.width, "|").concat(host.style.height, "|").concat(span.textContent);
            if (this.textGeometryKeys.get(host) === key)
                continue;
            span.style.width = "auto";
            span.style.height = "auto";
            span.style.transformOrigin = "0 0";
            span.style.transform = "";
            toMeasure.push({ host: host, span: span, key: key });
        }
        this.pendingTextGeometry.length = 0;
        // Phase 2 — reads: one layout pass covers every rect measurement.
        var transforms = toMeasure.map(function (_a) {
            var host = _a.host, span = _a.span;
            var parentRect = host.getBoundingClientRect();
            var natural = span.getBoundingClientRect();
            if (natural.width > 0 && natural.height > 0) {
                var scaleX = parentRect.width / natural.width;
                var scaleY = parentRect.height / natural.height;
                return "scale(".concat(scaleX, ", ").concat(scaleY, ")");
            }
            return "none";
        });
        // Phase 3 — writes: apply all transforms.
        for (var i = 0; i < toMeasure.length; i++) {
            var _c = toMeasure[i], host = _c.host, span = _c.span, key = _c.key;
            span.style.transform = transforms[i];
            this.textGeometryKeys.set(host, key);
        }
    };
    // ---- Transform container ----
    /**
     * Creates (on first call) and updates the artboard-space transform container.
     *
     * The container is sized to the artboard dimensions and carries a CSS
     * `transform: matrix(...)` that maps artboard coordinates to the canvas's CSS box
     * (forwardMat in backing-store pixels, scaled by CSS size / backing-store size). All semantic
     * node elements are children of this container and use raw artboard
     * coordinates as their CSS `left/top/width/height`, so the CSS compositor
     * applies the artboard→screen mapping in one pass.
     */
    AccessibilityOverlay.prototype.syncTransformContainer = function (forwardMat, dpr, artboardBounds) {
        if (!this.transformContainer) {
            var tc = document.createElement("div");
            tc.style.cssText = [
                "position:absolute",
                "top:0",
                "left:0",
                // overflow:visible — artboard viewport clamping is done per-node in
                // applyPosition
                "overflow:visible",
                "pointer-events:none",
                "transform-origin:0 0",
            ].join(";");
            this.container.appendChild(tc);
            this.transformContainer = tc;
        }
        var w = artboardBounds.maxX - artboardBounds.minX;
        var h = artboardBounds.maxY - artboardBounds.minY;
        this.transformContainer.style.width = Math.round(w) + "px";
        this.transformContainer.style.height = Math.round(h) + "px";
        // Backing-store pixels → CSS pixels. Measured rather than 1/dpr: a canvas can be
        // stretched by CSS, or have a stale backing store after a resize, and the drawn
        // content follows the CSS box either way. Equal to 1/dpr when they match.
        var cssWidth = this.lastCanvasPositioning.width;
        var cssHeight = this.lastCanvasPositioning.height;
        var fallback = 1 / (dpr || 1);
        var sx = this.canvas.width > 0 && cssWidth > 0 ? cssWidth / this.canvas.width : fallback;
        var sy = this.canvas.height > 0 && cssHeight > 0 ? cssHeight / this.canvas.height : fallback;
        var a = forwardMat.xx * sx;
        var b = forwardMat.xy * sy;
        var c = forwardMat.yx * sx;
        var d = forwardMat.yy * sy;
        var tx = forwardMat.tx * sx;
        var ty = forwardMat.ty * sy;
        this.transformContainer.style.transform =
            "matrix(".concat(a, ",").concat(b, ",").concat(c, ",").concat(d, ",").concat(tx, ",").concat(ty, ")");
    };
    return AccessibilityOverlay;
}());

// ---------------------------------------------------------------------------
// Static helpers (module-private)
// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// ARIA attribute eligibility — role sets
//
// Each set lists the Rive roles for which a given ARIA attribute is valid per
// WAI-ARIA 1.2 ("Used in roles" + "Inherits into roles"). The trait-gated
// blocks in applyAttributes check these before setting an attribute so that
// C++ nodes with unexpected trait combinations never produce invalid markup.
//
// To add a new role: append it to the relevant set(s) here — no other changes
// needed in applyAttributes.
// ---------------------------------------------------------------------------
/** aria-expanded: button, link, checkbox, switch (inherits button), tab. */
var ARIA_EXPANDED_ROLES = new Set([
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.button,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.link,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.checkbox,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.switchControl,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tab,
]);
/**
 * aria-selected: tab is the only role in our current set that natively
 * supports it. Tab is also handled by an explicit unconditional branch in
 * applyAttributes (ARIA requires it there regardless of Selectable trait), but
 * the set still lists it so the constraint is visible in one place.
 */
var ARIA_SELECTED_ROLES = new Set([
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tab,
]);
/** aria-checked: checkbox, radio, switch. */
var ARIA_CHECKED_ROLES = new Set([
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.checkbox,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.radioButton,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.switchControl,
]);
/**
 * aria-checked="mixed": checkbox only. ARIA defines checkbox as three-valued
 * (true/false/mixed) but radio and switch as two-valued (true/false), so an
 * indeterminate check state degrades to false for those roles rather than
 * emitting a value they do not support.
 */
var ARIA_MIXED_ROLES = new Set([
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.checkbox,
]);
/**
 * aria-pressed: button only. switch is a button subclass in ARIA but uses
 * aria-checked (not aria-pressed) for its on/off state — it is intentionally
 * excluded here and handled separately in the Toggleable block.
 */
var ARIA_PRESSED_ROLES = new Set([
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.button,
]);
/** aria-required: checkbox, textbox, radiogroup. */
var ARIA_REQUIRED_ROLES = new Set([
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.checkbox,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.textField,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.radioGroup,
]);
// ---------------------------------------------------------------------------
/** Style for visually-hidden description spans used with aria-describedby. */
var DESC_SPAN_STYLE = [
    "position:absolute",
    "width:1px",
    "height:1px",
    "overflow:hidden",
    "pointer-events:none",
    "left:-9999px",
].join(";");
var BASE_NODE_STYLE = [
    "position:absolute",
    "pointer-events:none",
    "box-sizing:border-box",
    "overflow:visible",
    "margin:0",
    "padding:0",
    "transform-origin: 0px 0px 0px",
    "border:none",
    "background:transparent",
    "color:transparent",
    // "list-style:none",
].join(";");
var SPAN_EXP = [
    "display:inline-block",
    "white-space:nowrap",
    "pointer-events:none",
].join(";");
/**
 * Attribute writers that skip same-value mutations. Even a no-op setAttribute
 * fires a mutation record, and whether AX layers dedupe those is
 * browser-specific — skipping the write is the only browser-proof guard.
 */
function setAttr(el, attr, value) {
    if (el.getAttribute(attr) !== value)
        el.setAttribute(attr, value);
}
function removeAttr(el, attr) {
    if (el.hasAttribute(attr))
        el.removeAttribute(attr);
}
function setBoolAttr(el, attr, value) {
    setAttr(el, attr, value ? "true" : "false");
}
/** Roles that receive click/Enter/Space action handlers. */
function isClickableRole(role) {
    switch (role) {
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.button:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.link:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.checkbox:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.switchControl:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tab:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.radioButton:
            return true;
        default:
            return false;
    }
}
/** Roles that receive tabindex="-1" for programmatic/AT focus (not Tab order). */
function isInteractiveRole(role) {
    switch (role) {
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.button:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.link:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.checkbox:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.switchControl:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.slider:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tab:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.radioButton:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.textField:
            return true;
        default:
            return false;
    }
}
/**
 * A modal/alert dialog: alertDialog is always modal per WAI-ARIA, a plain
 * dialog only when the Modal state flag is set.
 */
function isModalDialogRole(role, flags) {
    return (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.alertDialog ||
        (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.dialog && (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Modal)));
}
/** Whether a node can receive focus: an interactive role or the Focusable trait. */
function isFocusableNode(node) {
    return (isInteractiveRole(node.role) ||
        (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(node.traitFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Focusable));
}
/**
 * Choose an HTML tag for a given role. Prefer native semantic elements
 * where they exist — screen readers treat them more reliably than
 * generic elements with ARIA role overrides.
 */
function tagForRole(role) {
    switch (role) {
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.link:
            return "a";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.text:
            // The outer div is the positioned AX element VoiceOver measures for its
            // highlight box. The text itself lives in a child <span> (see createElement).
            return "div";
        default:
            return "div";
    }
}
/**
 * Maps a Rive SemanticRole to an ARIA `role` attribute value.
 * Returns null for roles that don't need an explicit role attribute here
 * (e.g. text nodes use an outer div + inner span with textContent; heading
 * role is applied separately when headingLevel > 0).
 */
function ariaRoleForSemantic(role) {
    switch (role) {
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.none:
            // TODO: Role "none" removes the node from the accessibility tree. For now, setting to Group, but maybe we want to switch to "none"
            // or "presentation".
            return "group";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.button:
            return "button";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.link:
            return null; // native <a>
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.checkbox:
            return "checkbox";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.switchControl:
            return "switch";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.slider:
            return "slider";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.textField:
            return "textbox";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.image:
            return "img";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.group:
            return "group";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.list:
            return "list";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.listItem:
            return "listitem";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tab:
            return "tab";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tabList:
            return "tablist";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.dialog:
            return "dialog";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.alertDialog:
            return "alertdialog";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.radioGroup:
            return "radiogroup";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.radioButton:
            return "radio";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.text:
            // Text nodes use <span>; heading role is applied separately
            // when headingLevel > 0.
            return null;
        default:
            return null;
    }
}


/***/ }),
/* 11 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   claimKeyEvent: () => (/* binding */ claimKeyEvent),
/* harmony export */   isKeyEventClaimed: () => (/* binding */ isKeyEventClaimed)
/* harmony export */ });
var claimed = new WeakSet();
/**
 * Marks a key event as handled by a semantic overlay widget (and prevents its
 * default), so the Rive keyboard handler leaves it alone. A plain
 * `defaultPrevented` check can't tell these apart from host-page handlers.
 */
function claimKeyEvent(event) {
    event.preventDefault();
    claimed.add(event);
}
function isKeyEventClaimed(event) {
    return claimed.has(event);
}


/***/ }),
/* 12 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   canvasOffset: () => (/* binding */ canvasOffset)
/* harmony export */ });
/**
 * Canvas offset within its offsetParent, minus the scroll of ancestors in between (they
 * move the canvas, not absolutely positioned siblings).
 */
function canvasOffset(canvas) {
    var top = canvas.offsetTop;
    var left = canvas.offsetLeft;
    var offsetParent = canvas.offsetParent;
    if (!offsetParent)
        return { top: top, left: left };
    for (var el = canvas.parentElement; el && el !== offsetParent; el = el.parentElement) {
        top -= el.scrollTop;
        left -= el.scrollLeft;
    }
    return { top: top, left: left };
}


/***/ }),
/* 13 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AudioAssetWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.AudioAssetWrapper),
/* harmony export */   AudioWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.AudioWrapper),
/* harmony export */   BLANK_URL: () => (/* reexport safe */ _sanitizeUrl__WEBPACK_IMPORTED_MODULE_3__.BLANK_URL),
/* harmony export */   CustomFileAssetLoaderWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.CustomFileAssetLoaderWrapper),
/* harmony export */   FileAssetWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.FileAssetWrapper),
/* harmony export */   FileFinalizer: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.FileFinalizer),
/* harmony export */   FocusSessionState: () => (/* reexport safe */ _registerKeyboardInteractions__WEBPACK_IMPORTED_MODULE_1__.FocusSessionState),
/* harmony export */   FontAssetWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.FontAssetWrapper),
/* harmony export */   FontWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.FontWrapper),
/* harmony export */   GamepadInteractions: () => (/* reexport safe */ _gamepadInteractions__WEBPACK_IMPORTED_MODULE_2__.GamepadInteractions),
/* harmony export */   ImageAssetWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.ImageAssetWrapper),
/* harmony export */   ImageWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.ImageWrapper),
/* harmony export */   KeyboardInteractions: () => (/* reexport safe */ _registerKeyboardInteractions__WEBPACK_IMPORTED_MODULE_1__.KeyboardInteractions),
/* harmony export */   RiveFont: () => (/* reexport safe */ _riveFont__WEBPACK_IMPORTED_MODULE_5__.RiveFont),
/* harmony export */   createFinalization: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.createFinalization),
/* harmony export */   finalizationRegistry: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.finalizationRegistry),
/* harmony export */   registerTouchInteractions: () => (/* reexport safe */ _registerTouchInteractions__WEBPACK_IMPORTED_MODULE_0__.registerTouchInteractions),
/* harmony export */   sanitizeUrl: () => (/* reexport safe */ _sanitizeUrl__WEBPACK_IMPORTED_MODULE_3__.sanitizeUrl)
/* harmony export */ });
/* harmony import */ var _registerTouchInteractions__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(14);
/* harmony import */ var _registerKeyboardInteractions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(16);
/* harmony import */ var _gamepadInteractions__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(19);
/* harmony import */ var _sanitizeUrl__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(21);
/* harmony import */ var _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(22);
/* harmony import */ var _riveFont__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(23);








/***/ }),
/* 14 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   registerTouchInteractions: () => (/* binding */ registerTouchInteractions)
/* harmony export */ });
/* harmony import */ var _wheelMomentum__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(15);
var _this = undefined;

// A detented wheel reports lines; the runtime wants pixels.
var PIXELS_PER_LINE = 16;
// ScrollPhase.update and ScrollPhase.momentum. The DOM reports no gesture
// phase, so the runtime closes the gesture once it goes quiet.
var SCROLL_PHASE_UPDATE = 1;
var SCROLL_PHASE_MOMENTUM = 3;
/**
 * Pointer state per canvas. It outlives a single registration, because Rive
 * re-registers the listeners (on play and pause) while a finger can still be
 * down, or between a right press and its context menu event.
 */
var touchStateByCanvas = new WeakMap();
/**
 * Extracts ClientCoordinates from a TouchList, respecting multi-touch vs.
 * single-touch mode. In single-touch mode, only the touch matching
 * primaryTouchId is returned (or the first touch when primaryTouchId is null).
 */
var getTouchCoordinates = function (changedTouches, enableMultiTouch, primaryTouchId) {
    var _a;
    var coordinates = [];
    if (enableMultiTouch) {
        for (var i = 0; i < changedTouches.length; i++) {
            var touch = changedTouches[i];
            coordinates.push({
                clientX: touch.clientX,
                clientY: touch.clientY,
                identifier: touch.identifier,
            });
        }
    }
    else {
        // In "single-touch mode", only track the primary finger identified at touchstart.
        // Search changedTouches for the touch matching the recorded primary touch identifier, or (on initial touchstart)
        // take the first available touch identifier.
        var primaryTouch = primaryTouchId !== null
            ? (_a = Array.from(changedTouches).find(function (t) { return t.identifier === primaryTouchId; })) !== null && _a !== void 0 ? _a : null
            : changedTouches[0];
        if (primaryTouch) {
            coordinates.push({
                clientX: primaryTouch.clientX,
                clientY: primaryTouch.clientY,
                identifier: primaryTouch.identifier,
            });
        }
    }
    return coordinates;
};
/** Rive's PointerButton values, which differ from the DOM's MouseEvent.button. */
var RivePointerButton = {
    primary: 0,
    secondary: 1,
    middle: 2,
};
/**
 * The runtime's PointerButton for each DOM MouseEvent.button (left 0,
 * middle 1, right 2), which numbers middle and right the other way round.
 */
var DOM_TO_POINTER_BUTTON = [
    RivePointerButton.primary, // DOM 0: left
    RivePointerButton.middle, // DOM 1: middle
    RivePointerButton.secondary, // DOM 2: right
];
/**
 * The pointer button a press or release is for, as the runtime numbers them.
 * Touch is always primary. Null for buttons a listener can't be bound to, such
 * as back and forward.
 */
var pointerButtonOf = function (event) {
    var _a;
    return event instanceof MouseEvent
        ? ((_a = DOM_TO_POINTER_BUTTON[event.button]) !== null && _a !== void 0 ? _a : null)
        : RivePointerButton.primary;
};
/**
 * Returns the clientX and clientY properties from touch or mouse events. Also
 * calls preventDefault() on the event if it is a touchstart or touchmove to prevent
 * scrolling the page on mobile devices
 * @param event - Either a TouchEvent or a MouseEvent
 * @param isTouchScrollEnabled - Whether touch scrolling is enabled
 * @param enableMultiTouch - Whether to process multiple simultaneous touches
 * @param primaryTouchId - When working with single touches, only process the touch
 *   with this identifier. Pass null to accept any touch (used during touchstart to
 *   capture the first finger down).
 * @returns - Coordinates of the clientX and clientY properties from the touch/mouse event
 */
var getClientCoordinates = function (event, isTouchScrollEnabled, enableMultiTouch, primaryTouchId) {
    var _a;
    var touchEvent = event;
    if ((_a = touchEvent.changedTouches) === null || _a === void 0 ? void 0 : _a.length) {
        // This flag, if false, prevents touch events on the canvas default behavior
        // which may prevent scrolling if a drag motion on the canvas is performed
        if (!isTouchScrollEnabled && ["touchstart", "touchmove"].includes(event.type)) {
            event.preventDefault();
        }
        return getTouchCoordinates(touchEvent.changedTouches, enableMultiTouch, primaryTouchId);
    }
    return [
        {
            clientX: event.clientX,
            clientY: event.clientY,
            identifier: 0,
        },
    ];
};
/**
 * Registers mouse move/up/down and wheel callback handlers on the canvas to send meaningful
 * coordinates to the state machine pointer move/up/down/scroll functions based on cursor
 * interaction
 */
var registerTouchInteractions = function (_a) {
    var _b;
    var canvas = _a.canvas, artboard = _a.artboard, _c = _a.stateMachines, stateMachines = _c === void 0 ? [] : _c, renderer = _a.renderer, rive = _a.rive, fit = _a.fit, alignment = _a.alignment, _d = _a.isTouchScrollEnabled, isTouchScrollEnabled = _d === void 0 ? false : _d, _e = _a.dispatchPointerExit, dispatchPointerExit = _e === void 0 ? true : _e, _f = _a.enableMultiTouch, enableMultiTouch = _f === void 0 ? false : _f, _g = _a.layoutScaleFactor, layoutScaleFactor = _g === void 0 ? 1.0 : _g, advanceAndDrain = _a.advanceAndDrain, wake = _a.wake, summonKeyboard = _a.summonKeyboard, isTextProxyFocused = _a.isTextProxyFocused;
    if (!canvas ||
        !stateMachines.length ||
        !renderer ||
        !rive ||
        !artboard ||
        typeof window === "undefined") {
        return null;
    }
    // A gesture latched before the previous listeners came down (a pause, say)
    // never reached its idle timeout, and would take the next wheel wherever
    // it lands. These instances are live here; at teardown they may not be.
    for (var _i = 0, stateMachines_1 = stateMachines; _i < stateMachines_1.length; _i++) {
        var stateMachine = stateMachines_1[_i];
        stateMachine.cancelScroll();
    }
    /**
     * After a touchend event, some browsers may fire synthetic mouse events
     * (mouseover, mousedown, mousemove, mouseup) if the touch interaction did not cause
     * any default action (such as scrolling).
     *
     * This is done to simulate the behavior of a mouse for applications that do not support
     * touch events.
     *
     * We're keeping track of the previous event to not send the synthetic mouse events if the
     * touch event was a click (touchstart -> touchend).
     *
     * Emulated events only occur when `isTouchScrollEnabled` is true; when false,
     * touchstart is default-prevented, which suppresses them.
     * Emulated mousedown is prevented while the proxy is focused, or it would blur it and
     * drop the keyboard.
     **/
    var _prevEventType = null;
    var _syntheticEventsActive = false;
    /**
     * primaryTouchId: when enableMultiTouch is false ("single-touch mode"),
     * we track the identifier of the first finger that touched down. All
     * subsequent touch events are filtered to this identifier so that a second
     * finger moving cannot displace the tracked pointer position. Reset to null
     * when the primary finger lifts (or touchcancel is called).
     *
     * touches: a cancel may report no position, or none at all for some
     * touches, so it ends them where they were last seen.
     */
    var _touchState = (_b = touchStateByCanvas.get(canvas)) !== null && _b !== void 0 ? _b : {
        touches: new Map(),
        primaryTouchId: null,
        secondaryPressTaken: false,
    };
    touchStateByCanvas.set(canvas, _touchState);
    var _activeTouches = _touchState.touches;
    /**
     * A finger can lift while no listeners are registered (after stop(), say),
     * so its touchend never arrives. A touchstart or touchmove lists every
     * finger still down in `touches`; forget the rest.
     */
    var forgetLiftedTouches = function (_a) {
        var _b;
        var touches = _a.touches, changedTouches = _a.changedTouches;
        if (!touches) {
            return;
        }
        var down = new Set();
        for (var i = 0; i < touches.length; i++) {
            down.add(touches[i].identifier);
        }
        for (var i = 0; i < ((_b = changedTouches === null || changedTouches === void 0 ? void 0 : changedTouches.length) !== null && _b !== void 0 ? _b : 0); i++) {
            down.add(changedTouches[i].identifier);
        }
        _activeTouches.forEach(function (_, identifier) {
            if (!down.has(identifier)) {
                _activeTouches.delete(identifier);
            }
        });
        if (_touchState.primaryTouchId !== null &&
            !down.has(_touchState.primaryTouchId)) {
            _touchState.primaryTouchId = null;
        }
    };
    /**
     * Maps client-space points into Artboard space through the fit and alignment
     * of the canvas.
     */
    var mapToArtboard = function (boundingRect, points) {
        var forwardMatrix = rive.computeAlignment(fit, alignment, {
            minX: 0,
            minY: 0,
            maxX: boundingRect.width,
            maxY: boundingRect.height,
        }, artboard.bounds, layoutScaleFactor);
        var invertedMatrix = new rive.Mat2D();
        forwardMatrix.invert(invertedMatrix);
        var mapped = points.map(function (_a) {
            var clientX = _a.clientX, clientY = _a.clientY;
            var canvasX = clientX - boundingRect.left;
            var canvasY = clientY - boundingRect.top;
            var canvasCoordinatesVector = new rive.Vec2D(canvasX, canvasY);
            var transformedVector = rive.mapXY(invertedMatrix, canvasCoordinatesVector);
            var point = { x: transformedVector.x(), y: transformedVector.y() };
            transformedVector.delete();
            canvasCoordinatesVector.delete();
            return point;
        });
        invertedMatrix.delete();
        forwardMatrix.delete();
        return mapped;
    };
    var processEventCallback = function (event) {
        var _a, _b;
        // Exit early out of all synthetic mouse events
        // https://stackoverflow.com/questions/9656990/how-to-prevent-simulated-mouse-events-in-mobile-browsers
        // https://stackoverflow.com/questions/25572070/javascript-touchend-versus-click-dilemma
        if (_syntheticEventsActive && event instanceof MouseEvent) {
            if (event.type === "mousedown" && (isTextProxyFocused === null || isTextProxyFocused === void 0 ? void 0 : isTextProxyFocused())) {
                event.preventDefault();
            }
            // Synthetic event finished
            if (event.type == "mouseup") {
                _syntheticEventsActive = false;
            }
            return;
        }
        // Test if it's a "touch click". This could cause the browser to send
        // synthetic mouse events.
        _syntheticEventsActive =
            isTouchScrollEnabled &&
                event.type === "touchend" &&
                _prevEventType === "touchstart";
        _prevEventType = event.type;
        var boundingRect = event.currentTarget.getBoundingClientRect();
        if (event.type === "touchstart" || event.type === "touchmove") {
            forgetLiftedTouches(event);
        }
        // On touchstart in single-touch mode, record the first new finger as the primary
        // touch if we aren't already tracking one.
        if (!enableMultiTouch && event.type === "touchstart" && _touchState.primaryTouchId === null) {
            var firstTouch = (_a = event.changedTouches) === null || _a === void 0 ? void 0 : _a[0];
            if (firstTouch) {
                _touchState.primaryTouchId = firstTouch.identifier;
            }
        }
        var coordinateSets = getClientCoordinates(event, isTouchScrollEnabled, enableMultiTouch, enableMultiTouch ? null : _touchState.primaryTouchId);
        var positionedSets = coordinateSets.filter(function (coordinateSet) { return coordinateSet.clientX || coordinateSet.clientY; });
        mapToArtboard(boundingRect, positionedSets).forEach(function (point, i) {
            positionedSets[i].transformedX = point.x;
            positionedSets[i].transformedY = point.y;
        });
        // Only a touchstart the scene saw starts tracking a touch, so a finger
        // that single-touch mode ignored can never be ended by a cancel. Any
        // finger that lifts stops being tracked, whether or not the scene saw it.
        if (event.type === "touchend") {
            var lifted = (_b = event.changedTouches) !== null && _b !== void 0 ? _b : [];
            for (var i = 0; i < lifted.length; i++) {
                _activeTouches.delete(lifted[i].identifier);
            }
        }
        else if (event.type === "touchstart" || event.type === "touchmove") {
            coordinateSets.forEach(function (_a) {
                var clientX = _a.clientX, clientY = _a.clientY, identifier = _a.identifier;
                var tracked = _activeTouches.has(identifier);
                if (event.type === "touchstart" && !tracked) {
                    _activeTouches.set(identifier, { clientX: clientX, clientY: clientY });
                }
                else if (tracked && (clientX || clientY)) {
                    _activeTouches.set(identifier, { clientX: clientX, clientY: clientY });
                }
            });
        }
        var button = pointerButtonOf(event);
        switch (event.type) {
            /**
             * There's a 2px buffer for a hitRadius when translating the pointer coordinates
             * down to the state machine. In cases where the hitbox is about that much away
             * from the Artboard border, we don't have exact precision on determining pointer
             * exit. We're therefore adding to the translated coordinates on mouseout of a canvas
             * to ensure that we report the mouse has truly exited the hitarea.
             * https://github.com/rive-app/rive-cpp/blob/master/src/animation/state_machine_instance.cpp#L336
             *
             */
            case "mouseout":
                var _loop_1 = function (stateMachine) {
                    if (dispatchPointerExit) {
                        coordinateSets.forEach(function (coordinateSet) {
                            stateMachine.pointerExit(coordinateSet.transformedX, coordinateSet.transformedY, coordinateSet.identifier);
                        });
                    }
                    else {
                        coordinateSets.forEach(function (coordinateSet) {
                            stateMachine.pointerMove(coordinateSet.transformedX, coordinateSet.transformedY, coordinateSet.identifier);
                        });
                    }
                };
                for (var _i = 0, stateMachines_2 = stateMachines; _i < stateMachines_2.length; _i++) {
                    var stateMachine = stateMachines_2[_i];
                    _loop_1(stateMachine);
                }
                wake === null || wake === void 0 ? void 0 : wake();
                break;
            // Pointer moving/hovering on the canvas
            case "touchmove":
            case "mouseover":
            case "mousemove": {
                var _loop_2 = function (stateMachine) {
                    coordinateSets.forEach(function (coordinateSet) {
                        stateMachine.pointerMove(coordinateSet.transformedX, coordinateSet.transformedY, coordinateSet.identifier);
                    });
                };
                for (var _c = 0, stateMachines_3 = stateMachines; _c < stateMachines_3.length; _c++) {
                    var stateMachine = stateMachines_3[_c];
                    _loop_2(stateMachine);
                }
                wake === null || wake === void 0 ? void 0 : wake();
                break;
            }
            // Pointer click initiated but not released yet on the canvas
            case "touchstart":
            case "mousedown": {
                if (button === null) {
                    break;
                }
                _touchState.secondaryPressTaken = false;
                var _loop_3 = function (stateMachine) {
                    coordinateSets.forEach(function (_a) {
                        var transformedX = _a.transformedX, transformedY = _a.transformedY, identifier = _a.identifier;
                        // Another button's press goes only where something listens for
                        // it. Elsewhere it belongs to the browser, whose context menu
                        // can keep the release, and would hold the pointer down.
                        if (button !== RivePointerButton.primary &&
                            !stateMachine.listensToButtonAt(transformedX, transformedY, button)) {
                            return;
                        }
                        stateMachine.pointerDown(transformedX, transformedY, identifier, button);
                        _touchState.secondaryPressTaken || (_touchState.secondaryPressTaken = button === RivePointerButton.secondary);
                    });
                };
                for (var _d = 0, stateMachines_4 = stateMachines; _d < stateMachines_4.length; _d++) {
                    var stateMachine = stateMachines_4[_d];
                    _loop_3(stateMachine);
                }
                // Advance the state machine immediately so pointer down(s) takes effect synchronously
                advanceAndDrain(0, { pointerDown: true });
                break;
            }
            // Pointer click released on the canvas
            case "touchend": {
                var _loop_4 = function (stateMachine) {
                    coordinateSets.forEach(function (coordinateSet) {
                        stateMachine.pointerUp(coordinateSet.transformedX, coordinateSet.transformedY, coordinateSet.identifier);
                        stateMachine.pointerExit(coordinateSet.transformedX, coordinateSet.transformedY, coordinateSet.identifier);
                    });
                };
                for (var _e = 0, stateMachines_5 = stateMachines; _e < stateMachines_5.length; _e++) {
                    var stateMachine = stateMachines_5[_e];
                    _loop_4(stateMachine);
                }
                // Advance the state machine immediately so pointer up(s) takes effect synchronously
                advanceAndDrain(0);
                // Still inside the touch gesture — summon the keyboard if the tap focused a
                // text input
                summonKeyboard === null || summonKeyboard === void 0 ? void 0 : summonKeyboard();
                // Release the primary touch lock once that finger lifts so the next
                // touchstart can claim a new primary finger.
                if (!enableMultiTouch &&
                    coordinateSets.some(function (c) { return c.identifier === _touchState.primaryTouchId; })) {
                    _touchState.primaryTouchId = null;
                }
                break;
            }
            case "mouseup": {
                if (button === null) {
                    break;
                }
                var _loop_5 = function (stateMachine) {
                    coordinateSets.forEach(function (coordinateSet) {
                        stateMachine.pointerUp(coordinateSet.transformedX, coordinateSet.transformedY, coordinateSet.identifier, button);
                    });
                };
                for (var _f = 0, stateMachines_6 = stateMachines; _f < stateMachines_6.length; _f++) {
                    var stateMachine = stateMachines_6[_f];
                    _loop_5(stateMachine);
                }
                // Advance the state machine immediately so pointer up(s) takes effect synchronously
                advanceAndDrain(0);
                summonKeyboard === null || summonKeyboard === void 0 ? void 0 : summonKeyboard();
                break;
            }
            default:
        }
    };
    /**
     * The browser cancels a touch when the system takes the gesture: a home
     * indicator or edge swipe, an app switch, an alert. Each cancelled touch
     * gets pointerUp then pointerExit, like a lifted finger, so anything
     * waiting for the release doesn't stay pressed. It skips the tap-only side
     * effects (keyboard, emulated mouse events). A page scroll does not cancel
     * the touch in iOS Safari or Android Chrome (it ends with a touchend), so
     * this holds with touch scrolling enabled too.
     */
    var touchCancelCallback = function (event) {
        var _a, _b;
        var cancelled = new Set();
        var changedTouches = (_a = event.changedTouches) !== null && _a !== void 0 ? _a : [];
        for (var i = 0; i < changedTouches.length; i++) {
            var _c = changedTouches[i], identifier = _c.identifier, clientX = _c.clientX, clientY = _c.clientY;
            // Touches the scene never saw (a secondary finger in single-touch
            // mode, or one that already ended) are not tracked.
            if (!_activeTouches.has(identifier)) {
                continue;
            }
            cancelled.add(identifier);
            if (clientX || clientY) {
                _activeTouches.set(identifier, { clientX: clientX, clientY: clientY });
            }
        }
        // A cancel can name only some of the touches, or none. `touches` lists
        // every finger still down, so end any tracked touch missing from it.
        var down = new Set();
        var touches = (_b = event.touches) !== null && _b !== void 0 ? _b : [];
        for (var i = 0; i < touches.length; i++) {
            down.add(touches[i].identifier);
        }
        _activeTouches.forEach(function (_, identifier) {
            if (!down.has(identifier)) {
                cancelled.add(identifier);
            }
        });
        if (_touchState.primaryTouchId === null ||
            cancelled.has(_touchState.primaryTouchId)) {
            _touchState.primaryTouchId = null;
        }
        if (!cancelled.size) {
            return;
        }
        var identifiers = Array.from(cancelled);
        var points = mapToArtboard(event.currentTarget.getBoundingClientRect(), identifiers.map(function (identifier) { return _activeTouches.get(identifier); }));
        identifiers.forEach(function (identifier) { return _activeTouches.delete(identifier); });
        var _loop_6 = function (stateMachine) {
            identifiers.forEach(function (identifier, i) {
                var _a = points[i], x = _a.x, y = _a.y;
                stateMachine.pointerUp(x, y, identifier);
                stateMachine.pointerExit(x, y, identifier);
            });
        };
        for (var _i = 0, stateMachines_7 = stateMachines; _i < stateMachines_7.length; _i++) {
            var stateMachine = stateMachines_7[_i];
            _loop_6(stateMachine);
        }
        // Advance immediately so the release takes effect synchronously
        advanceAndDrain(0);
    };
    /**
     * Keeps the browser's context menu from opening where the content listens
     * to the secondary button, so a right click there goes to Rive alone.
     * Elsewhere the menu opens as usual.
     */
    var contextMenuCallback = function (event) {
        // The press may have moved or hidden its listener before this event, so
        // a right press Rive took keeps the menu closed even with nothing there now.
        if (_touchState.secondaryPressTaken) {
            _touchState.secondaryPressTaken = false;
            event.preventDefault();
            return;
        }
        var point = mapToArtboard(event.currentTarget.getBoundingClientRect(), [event])[0];
        if (stateMachines.some(function (stateMachine) {
            return stateMachine.listensToButtonAt(point.x, point.y, RivePointerButton.secondary);
        })) {
            event.preventDefault();
        }
    };
    /**
     * Forwards wheel and trackpad scrolling to the state machines. The page keeps
     * the wheel unless a scroll view actually moves, so it still scrolls when
     * Rive has nothing to scroll or a view sits at its edge.
     */
    var wheelMomentum = new _wheelMomentum__WEBPACK_IMPORTED_MODULE_0__.WheelMomentumDetector();
    var wheelCallback = function (event) {
        // Pinch zoom arrives as a ctrl+wheel and belongs to the page. A wheel that
        // can't be cancelled is part of a sequence the page is already scrolling;
        // taking it too would move both.
        if (event.ctrlKey || !event.cancelable) {
            wheelMomentum.reset();
            return;
        }
        // Read before the deltas: Firefox reports pixels once a delta has been
        // read first.
        var deltaMode = event.deltaMode;
        var deltaX = event.deltaX;
        var deltaY = event.deltaY;
        // Shift+wheel scrolls sideways. Most browsers already report it on the x
        // axis; a vertical-only view would decline it on y.
        if (event.shiftKey && !deltaX) {
            deltaX = deltaY;
            deltaY = 0;
        }
        var boundingRect = event.currentTarget.getBoundingClientRect();
        // A page is the canvas's visible size, the nearest the host can get to the
        // scroll view's own.
        var toPixelsX = deltaMode === WheelEvent.DOM_DELTA_LINE
            ? PIXELS_PER_LINE
            : deltaMode === WheelEvent.DOM_DELTA_PAGE
                ? boundingRect.width
                : 1;
        var toPixelsY = deltaMode === WheelEvent.DOM_DELTA_LINE
            ? PIXELS_PER_LINE
            : deltaMode === WheelEvent.DOM_DELTA_PAGE
                ? boundingRect.height
                : 1;
        // The DOM reports how far to scroll; the runtime wants how far content
        // travels.
        var scrollX = -deltaX * toPixelsX;
        var scrollY = -deltaY * toPixelsY;
        if (!scrollX && !scrollY) {
            return;
        }
        // Mapping both ends of the delta keeps only the scale of the fit.
        var _a = mapToArtboard(boundingRect, [
            { clientX: event.clientX, clientY: event.clientY },
            { clientX: event.clientX + scrollX, clientY: event.clientY + scrollY },
        ]), position = _a[0], moved = _a[1];
        // The DOM never says whether a pixel delta came from a trackpad, so it
        // counts as precise either way, as it does in the browser's own scrolling.
        var precise = deltaMode === WheelEvent.DOM_DELTA_PIXEL;
        var timeStamp = event.timeStamp / 1000;
        // Momentum bounces at the end of a scroll view; the fingers stretch it.
        var phase = SCROLL_PHASE_UPDATE;
        if (!precise) {
            wheelMomentum.reset();
        }
        else if (wheelMomentum.isMomentum(event, deltaX, deltaY)) {
            phase = SCROLL_PHASE_MOMENTUM;
        }
        // A latched state machine owns the rest of its gesture, even past its edge.
        var latched = stateMachines.filter(function (sm) { return sm.hasScrollLatch(); });
        var ordered = latched.concat(stateMachines.filter(function (sm) { return latched.indexOf(sm) === -1; }));
        var consumed = ordered.some(function (stateMachine) {
            return stateMachine.pointerScroll(position.x, position.y, moved.x - position.x, moved.y - position.y, phase, precise, timeStamp, 0) !== 0;
        });
        if (!consumed) {
            return;
        }
        event.preventDefault();
        // Advance now so the scroll lands on the next frame drawn.
        advanceAndDrain(0);
    };
    var callback = processEventCallback.bind(_this);
    canvas.addEventListener("mouseover", callback);
    canvas.addEventListener("mouseout", callback);
    canvas.addEventListener("mousemove", callback);
    canvas.addEventListener("mousedown", callback);
    canvas.addEventListener("mouseup", callback);
    canvas.addEventListener("touchmove", callback, {
        passive: isTouchScrollEnabled,
    });
    canvas.addEventListener("touchstart", callback, {
        passive: isTouchScrollEnabled,
    });
    canvas.addEventListener("touchend", callback);
    canvas.addEventListener("touchcancel", touchCancelCallback);
    canvas.addEventListener("contextmenu", contextMenuCallback);
    // Not passive, or preventDefault could not keep the page from scrolling.
    canvas.addEventListener("wheel", wheelCallback, { passive: false });
    return function () {
        canvas.removeEventListener("mouseover", callback);
        canvas.removeEventListener("mouseout", callback);
        canvas.removeEventListener("mousemove", callback);
        canvas.removeEventListener("mousedown", callback);
        canvas.removeEventListener("mouseup", callback);
        canvas.removeEventListener("touchmove", callback);
        canvas.removeEventListener("touchstart", callback);
        canvas.removeEventListener("touchend", callback);
        canvas.removeEventListener("touchcancel", touchCancelCallback);
        canvas.removeEventListener("contextmenu", contextMenuCallback);
        canvas.removeEventListener("wheel", wheelCallback);
    };
};


/***/ }),
/* 15 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WheelMomentumDetector: () => (/* binding */ WheelMomentumDetector)
/* harmony export */ });
// The runtime closes a scroll gesture after this long without events.
var GESTURE_GAP_MS = 100;
// Falls, and how far below the peak, before a stream counts as momentum.
var FALLING_EVENTS = 3;
var FALL_FROM_PEAK = 0.15;
// Rises in a row that mean fingers. One alone is two merged events.
var RISING_EVENTS = 2;
// Pixel deltas arrive rounded.
var JITTER = 1;
// Assumed slowest share momentum loses a second; a delta held longer is fingers.
var SLOWEST_DECAY = 0.6;
var HOLD_MARGIN = 1.5;
var SHORTEST_HOLD_MS = 50;
/** Tells the platform's momentum from the fingers in pixel wheel events. */
var WheelMomentumDetector = /** @class */ (function () {
    function WheelMomentumDetector() {
        this.lastTime = -Infinity;
        this.lastX = 0;
        this.lastY = 0;
        // The lowest delta since the last rise, and the peak it fell from.
        this.base = 0;
        this.peak = 0;
        this.falls = 0;
        this.rises = 0;
        this.heldSince = 0;
        this.momentum = false;
    }
    WheelMomentumDetector.prototype.reset = function () {
        this.lastTime = -Infinity;
        this.momentum = false;
    };
    WheelMomentumDetector.prototype.isMomentum = function (event, deltaX, deltaY) {
        // Browsers with WheelEvent.momentum know; the rest leave it to the deltas.
        if ("momentum" in event) {
            return event.momentum === true;
        }
        // Each axis rounds on its own, so the larger one is the size.
        var size = Math.max(Math.abs(deltaX), Math.abs(deltaY));
        var time = event.timeStamp;
        var newGesture = time - this.lastTime > GESTURE_GAP_MS ||
            deltaX * this.lastX + deltaY * this.lastY < 0;
        this.lastTime = time;
        this.lastX = deltaX;
        this.lastY = deltaY;
        if (newGesture) {
            this.restart(size, time);
            return false;
        }
        if (size > this.base + JITTER) {
            if (++this.rises >= RISING_EVENTS) {
                this.restart(size, time);
            }
            return this.momentum;
        }
        this.rises = 0;
        var longestHold = (HOLD_MARGIN * 1000) / (SLOWEST_DECAY * size);
        if (size < this.base) {
            this.falls++;
            this.base = size;
            this.heldSince = time;
        }
        else if (time - this.heldSince >
            Math.max(SHORTEST_HOLD_MS, longestHold)) {
            this.restart(size, time);
        }
        if (this.falls >= FALLING_EVENTS &&
            size <= this.peak - Math.max(2 * JITTER, FALL_FROM_PEAK * this.peak)) {
            this.momentum = true;
        }
        return this.momentum;
    };
    WheelMomentumDetector.prototype.restart = function (size, time) {
        this.base = this.peak = size;
        this.falls = this.rises = 0;
        this.heldSince = time;
        this.momentum = false;
    };
    return WheelMomentumDetector;
}());



/***/ }),
/* 16 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FocusSessionState: () => (/* binding */ FocusSessionState),
/* harmony export */   KeyboardInteractions: () => (/* binding */ KeyboardInteractions)
/* harmony export */ });
/* harmony import */ var _keyMap__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(17);
/* harmony import */ var _semantics_claimedKeyEvents__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(11);
/* harmony import */ var _textInputProxy__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(18);



/**
 * Defaults suppressed while typing (scroll/navigate/submit). Tab is traversal's; proxy
 * Space returns earlier as a printable.
 */
var EDITING_NAV_CODES = new Set([
    "Space",
    "ArrowLeft",
    "ArrowRight",
    "ArrowUp",
    "ArrowDown",
    "Backspace",
    "Delete",
    "Home",
    "End",
    "Enter",
    "NumpadEnter",
]);
/** A keystroke that types a character (not a Ctrl/Cmd shortcut). */
function isPrintable(event) {
    return event.key.length === 1 && !event.ctrlKey && !event.metaKey;
}
function isArrowKey(key) {
    return (key === _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.left || key === _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.right || key === _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.up || key === _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.down);
}
/**
 * Alt/Ctrl/Meta arrows are browser/OS shortcuts (Alt+Left = back, Cmd+Arrow, etc.).
 * Shift is allowed: it is the spatial-navigation chord in Vivaldi/Opera.
 */
function hasShortcutModifier(event) {
    return event.altKey || event.ctrlKey || event.metaKey;
}
/**
 * Tracks the relationship between DOM focus inside this Rive focus domain (canvas or semantic overlay)
 * and Rive's internal focus for the current focus session.
 *
 * NotFocused   — DOM focus left the domain, Rive released focus internally, or Tab walked
 *                off the end of the tree. Keyboard input isn't ours, so Tab is ignored and
 *                reaches the next page element.
 * EntryPending — DOM focus is inside the domain but Rive holds no node yet, so the next Tab
 *                enters the focus tree. Set by pointer focus on the canvas, by assistive technology (AT) focus landing
 *                in the overlay, and by keyboard focus whose entry attempt found no eligible node.
 * RiveFocused  — a Rive node holds focus. Tab/Shift+Tab route to the Rive focus manager and stay
 *                inside the domain until either Rive reports focus ended (pollFocusState) or
 *                Tab walks off the edge of the tree (focusNext()/focusPrevious() returns false and
 *                Rive no longer holds focus).
 *
 * Keyboard focus on the canvas enters the tree immediately: onCanvasFocus infers direction from
 * where focus came from and goes straight to RiveFocused when a node accepts.
 */
var FocusSessionState;
(function (FocusSessionState) {
    FocusSessionState["NotFocused"] = "notFocused";
    FocusSessionState["EntryPending"] = "entryPending";
    FocusSessionState["RiveFocused"] = "riveFocused";
})(FocusSessionState || (FocusSessionState = {}));
/**
 * Manages keyboard and DOM focus interactions for Rive's focus domain (<canvas>, semantic
 * overlay, text input proxy). Owns the proxy and the text input session state.
 * Because keyboard events can apply on either part of the domain, we need to track what events we should
 * handle/intercept, and when to release focus back to the page outside of the domain.
 *
 * Tracks the canvas focus session state (focusSessionState) and routes
 * Tab/Shift+Tab to the Rive state machine's focus manager. Exposes shared
 * state as properties so the Rive render loop can read them directly.
 */
var KeyboardInteractions = /** @class */ (function () {
    function KeyboardInteractions(_a) {
        var canvas = _a.canvas, stateMachine = _a.stateMachine, hasFocusNodes = _a.hasFocusNodes, getOverlayElement = _a.getOverlayElement, onInput = _a.onInput;
        var _this = this;
        var _b, _c;
        this.focusSessionState = FocusSessionState.NotFocused;
        /** Whether the canvas currently has browser DOM focus. */
        this.canvasHasFocus = false;
        /** After Tab exits the last Rive node, ignore keydowns until focus re-enters the focus domain. */
        this.focusDomainReleased = false;
        /** Overlay element currently wired with focusin/keydown listeners, if any. */
        this.currentOverlayElement = null;
        /** Codes whose keydown an overlay widget took, so their keyup is skipped too. */
        this.claimedKeyCodes = new Set();
        this.textInputSessionActive = false;
        /**
         * The proxy is always empty: copy Rive's selection; always preventDefault.
         */
        this.onCopy = function (event) {
            var _a;
            event.preventDefault();
            var selected = _this.mainSm.selectedText();
            if (selected)
                (_a = event.clipboardData) === null || _a === void 0 ? void 0 : _a.setData("text/plain", selected);
        };
        /**
         * Handles the canvas gaining browser focus. The behavior differs based on how focus was gained -
         *
         * Pointer-driven focus: the canvas now has focus but Rive holds nothing yet, so we move to EntryPending — this lets the
         * next Tab enter the focus tree even when the focus is pointer-driven
         *
         * Keyboard-driven focus: we enter the Rive focus tree immediately once canvas gains focus.
         * The direction is inferred from where focus came from: an element before the canvas in DOM order
         * means a forward Tab (focusNext), one after means a Shift+Tab (focusPrevious). :focus-visible
         * gates this so a click doesn't yank Rive focus to the first node on the focus event itself.
         */
        this.onCanvasFocus = function (event) {
            _this.onInput();
            _this.syncOverlayListener();
            _this.canvasHasFocus = true;
            _this.focusDomainReleased = false;
            if (_this.isInFocusDomain(event.relatedTarget) ||
                !_this.hasFocusNodes ||
                _this.mainSm.focusState().hasFocus) {
                return;
            }
            _this.focusSessionState = FocusSessionState.EntryPending;
            // Pointer focus waits for the user's next Tab (handled in onKeyDown). Keyboard focus enters now.
            if (!_this.isKeyboardDrivenFocus())
                return;
            var forward = _this.cameFromBeforeCanvas(event.relatedTarget);
            if (forward ? _this.mainSm.focusNext() : _this.mainSm.focusPrevious()) {
                _this.focusSessionState = FocusSessionState.RiveFocused;
            }
        };
        /**
         * Marks internal state that the canvas has lost DOM focus. Do not actually clear
         * Rive focus though if:
         * 1. DOM focus is still within Rive domain (i.e., semantic overlay)
         * 2. Document just lost focus (i.e. tab switching)
         *
         * When we're not in either of those buckets, it's safe to call `clearFocus()` on the SMI.
         */
        this.onCanvasBlur = function (event) {
            _this.onInput();
            // Must stay before the state reset because beginTextInputSession sets the session state and
            // then focuses the proxy, which synchronously blurs the canvas.
            if (_this.inputProxy.owns(event.relatedTarget))
                return;
            _this.focusSessionState = FocusSessionState.NotFocused;
            _this.canvasHasFocus = false;
            if (_this.blurStaysWithRive(event.relatedTarget))
                return;
            _this.mainSm.clearFocus();
        };
        /**
         * Assistive technology (AT) focus landing inside the overlay is DOM focus inside the Rive focus domain, so open a
         * session even when no Rive node holds focus yet. shouldRiveHandleKeyEvent treats NotFocused
         * as authoritative, so without this the overlay's Tab keydowns reach onKeyDown and get dropped
         * at that gate — the browser would move focus out of Rive instead of to the next focus node.
         */
        this.onOverlayFocusIn = function (event) {
            if (!_this.isInOverlay(event.target))
                return;
            _this.onInput();
            _this.focusDomainReleased = false;
            if (!_this.hasFocusNodes)
                return;
            if (_this.focusSessionState !== FocusSessionState.NotFocused)
                return;
            _this.focusSessionState = _this.mainSm.focusState().hasFocus
                ? FocusSessionState.RiveFocused
                : FocusSessionState.EntryPending;
        };
        /** Overlay listeners attach lazily, so the first focusin only ever lands here. */
        this.onFocusDomainHostFocusIn = function (event) {
            _this.syncOverlayListener();
            _this.onOverlayFocusIn(event);
            // Focus entering the proxy re-enters the focus domain, so clear any earlier Tab-out
            // release, or onKeyDown would drop the session's keystrokes.
            if (_this.inputProxy.owns(event.target)) {
                _this.focusDomainReleased = false;
            }
        };
        /**
         * Handles keydown events in the Rive focus domain. We route certain keys to different functions, with the following
         * fallback behavior:
         * 1. Tab/Shift+Tab - check if keyInput() takes this key, if not, call focusNext/Previous traversal if there are focus nodes
         * 2. Check - if a semantic overlay element's key handler claimed the event, don't intercept the key event further
         * 3. Send key to `keyInput()` on Rive state machine if applicable.
         * 4. If the keyInput returned false, and the key is directional arrow keys, call directional focus methods on state machine
         * 5. Printables: in a session the proxy's input event supplies text; otherwise textInput().
         *    A printable fires both keyInput and textInput even if a listener claims it.
         * @param event KeyboardEvent
         * @returns void
         */
        this.onKeyDown = function (event) {
            _this.onInput();
            _this.syncOverlayListener();
            // Keys that are part of an IME composition belong to the IME (candidate
            // navigation, commit). Safari reports the first one as keyCode 229 with
            // isComposing still false.
            if (event.isComposing || event.keyCode === 229)
                return;
            // After Tab exits the last Rive node, ignore keys until focus re-enters the focus domain.
            if (_this.focusDomainReleased)
                return;
            if (!_this.shouldRiveHandleKeyEvent(event))
                return;
            if (event.key === "Tab" && _this.hasFocusNodes) {
                // Tab listeners are matched per phase (down/repeat/up), as in the editor, so
                // each event is offered on its own; one that isn't claimed traverses.
                if (_this.mainSm.focusState().hasFocus &&
                    _this.mainSm.keyInput(_keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.tab, (0,_keyMap__WEBPACK_IMPORTED_MODULE_0__.modifiersFromEvent)(event), true, event.repeat)) {
                    event.preventDefault();
                    return;
                }
                var forward = !event.shiftKey;
                var focusMoved = forward ? _this.mainSm.focusNext() : _this.mainSm.focusPrevious();
                var focusState = _this.mainSm.focusState();
                // focusMoved is false both at a Stop edge (focus stays put) and after walking off
                // the tree (focus cleared), so hasFocus discerns Stop edge from Rive releasing focus
                if (focusMoved || focusState.hasFocus) {
                    // A Rive node holds focus — keep trapping Tab inside Rive.
                    _this.focusSessionState = FocusSessionState.RiveFocused;
                    event.preventDefault();
                }
                else {
                    // No more traversable nodes — release Tab to the page.
                    if (document.activeElement !== _this.canvas &&
                        _this.isInFocusDomain(document.activeElement)) {
                        // The browser's default Tab starts from the focused element; from an overlay element,
                        // the nearest stop backward is the canvas itself. Start it from the
                        // canvas instead, so a Shift+Tab goes to the proper element before Rive.
                        _this.canvas.focus({ preventScroll: true });
                    }
                    _this.focusSessionState = FocusSessionState.NotFocused;
                    _this.focusDomainReleased = true;
                    _this.canvasHasFocus = false;
                }
                _this.syncOverlayListener();
                return;
            }
            // A semantic overlay widget (roving radio/tab group, slider, Enter/Space activation)
            // already acted on this key at its target, so don't act on it twice.
            if ((0,_semantics_claimedKeyEvents__WEBPACK_IMPORTED_MODULE_1__.isKeyEventClaimed)(event)) {
                _this.claimedKeyCodes.add(event.code);
                return;
            }
            // A new unclaimed press: drop any claim whose keyup never arrived.
            _this.claimedKeyCodes.delete(event.code);
            var fromProxy = _this.textInputSessionActive && _this.inputProxy.owns(event.target);
            var expectsKeyboardInput = _this.mainSm.focusState().expectsKeyboardInput;
            // The focused node gets first refusal (a TextInput's caret, or a keyboard listener
            // on that key). Keys with no Rive equivalent map to null and aren't dispatched.
            var key = (0,_keyMap__WEBPACK_IMPORTED_MODULE_0__.keyboardEventToRiveKey)(event);
            var consumed = key !== null &&
                _this.mainSm.keyInput(key, (0,_keyMap__WEBPACK_IMPORTED_MODULE_0__.modifiersFromEvent)(event), true, event.repeat);
            // An arrow key with no consumed key input moves focus spatially. While a Rive node holds focus,
            // arrows never scroll the page
            if (!consumed && key !== null && isArrowKey(key) && !hasShortcutModifier(event)) {
                consumed =
                    _this.focusInDirection(key) || _this.mainSm.focusState().hasFocus;
            }
            if (isPrintable(event)) {
                // During a session the printable must reach the proxy: its input event is the
                // (IME- and dead-key-correct) text source, and C++ inserts nothing from keyInput.
                if (fromProxy)
                    return;
                // Session live but focus elsewhere in Rive: refocus the proxy so the default inserts there.
                if (_this.textInputSessionActive && _this.isInFocusDomain(event.target)) {
                    _this.inputProxy.focus();
                    return;
                }
                if (!_this.textInputSessionActive && expectsKeyboardInput) {
                    _this.mainSm.textInput(event.key);
                }
            }
            // Rive consumed it, or an unmodified editing key while typing (would scroll/submit).
            var typing = fromProxy || expectsKeyboardInput;
            if (consumed ||
                (typing && !hasShortcutModifier(event) && EDITING_NAV_CODES.has(event.code))) {
                event.preventDefault();
            }
        };
        this.onKeyUp = function (event) {
            _this.onInput();
            if (event.isComposing || event.keyCode === 229)
                return;
            if (_this.claimedKeyCodes.delete(event.code))
                return;
            if (_this.focusSessionState === FocusSessionState.NotFocused)
                return;
            var key = (0,_keyMap__WEBPACK_IMPORTED_MODULE_0__.keyboardEventToRiveKey)(event);
            if (key === null)
                return;
            _this.mainSm.keyInput(key, (0,_keyMap__WEBPACK_IMPORTED_MODULE_0__.modifiersFromEvent)(event), false, false);
        };
        this.canvas = canvas;
        this.onInput = onInput !== null && onInput !== void 0 ? onInput : (function () { });
        this.mainSm = stateMachine;
        this.hasFocusNodes = hasFocusNodes;
        this.getOverlayElement = getOverlayElement;
        this.focusDomainHost = (_b = canvas.parentElement) !== null && _b !== void 0 ? _b : document;
        canvas.addEventListener("focus", this.onCanvasFocus);
        canvas.addEventListener("blur", this.onCanvasBlur);
        canvas.addEventListener("keydown", this.onKeyDown);
        canvas.addEventListener("keyup", this.onKeyUp);
        this.focusDomainHost.addEventListener("focusin", this.onFocusDomainHostFocusIn);
        this.syncOverlayListener();
        this.inputProxy = new _textInputProxy__WEBPACK_IMPORTED_MODULE_2__.TextInputProxy({
            container: (_c = canvas.parentElement) !== null && _c !== void 0 ? _c : document.body,
            canvas: canvas,
            textInput: function (text) {
                _this.onInput();
                return _this.mainSm.textInput(text);
            },
            // Proxy keystrokes go through the same handlers as the canvas.
            onKeyDown: this.onKeyDown,
            onKeyUp: this.onKeyUp,
            onCopy: this.onCopy,
            onBlur: function (relatedTarget) { return _this.handleProxyBlur(relatedTarget); },
        });
    }
    KeyboardInteractions.prototype.isTextInputSessionActive = function () {
        return this.textInputSessionActive;
    };
    /** Session active and the proxy holds DOM focus. */
    KeyboardInteractions.prototype.isEditingHostFocused = function () {
        return this.textInputSessionActive && this.inputProxy.hasDomFocus();
    };
    /** @param focusProxy move DOM focus to the proxy; false leaves it where it is. */
    KeyboardInteractions.prototype.beginTextInputSession = function (focusProxy) {
        this.textInputSessionActive = true;
        this.focusSessionState = FocusSessionState.RiveFocused;
        if (focusProxy)
            this.inputProxy.focus();
    };
    /** @param fromBlur focus is already leaving; don't park it on the canvas. */
    KeyboardInteractions.prototype.endTextInputSession = function (fromBlur) {
        if (fromBlur === void 0) { fromBlur = false; }
        if (!this.textInputSessionActive)
            return;
        this.textInputSessionActive = false;
        this.inputProxy.endSession();
        if (fromBlur || !this.inputProxy.hasDomFocus())
            return;
        // Nothing took DOM focus from the proxy (e.g. semantics is off). Park it on the
        // canvas so keys keep reaching Rive; onCanvasFocus ignores focus from the input proxy.
        this.canvas.focus({ preventScroll: true });
    };
    /** Must run synchronously in the pointer gesture or mobile keyboards won't open. */
    KeyboardInteractions.prototype.summonForPointer = function () {
        if (this.textInputSessionActive)
            this.inputProxy.focus();
        else
            this.beginTextInputSession(true);
    };
    Object.defineProperty(KeyboardInteractions.prototype, "editingHost", {
        /** The text-input proxy, for the semantics layer to decorate while editing. */
        get: function () {
            return this.inputProxy;
        },
        enumerable: false,
        configurable: true
    });
    KeyboardInteractions.prototype.handleProxyBlur = function (relatedTarget) {
        this.onInput();
        // Teardown already in progress (endTextInputSession blurred the proxy).
        if (!this.textInputSessionActive)
            return;
        // Still in Rive or the document blurred: keep the session (pollFocusState tears down).
        if (this.blurStaysWithRive(relatedTarget))
            return;
        // Blurred out of Rive entirely: release C++ focus and end the session.
        this.mainSm.clearFocus();
        this.endTextInputSession(true);
        this.focusSessionState = FocusSessionState.NotFocused;
    };
    /**
     * Set the FocusSessionState. Useful for invoking a Rive "blur" without actually blurring from the <canvas>. This
     * helps put the DOM focus state on the canvas rather than the <body>, so the user doesn't lose the spot in page navigation
     *
     * @param state FocusSessionState enum
     */
    KeyboardInteractions.prototype.setFocusSessionState = function (state) {
        this.focusSessionState = state;
    };
    /**
     * Called by pollFocusState on the Rive instance when it observes hasFocus=true. Rive acquired
     * focus internally (e.g. via a listener action or state transition) without a DOM focus event,
     * so mark the session RiveFocused. This cannot resurrect a session that a DOM blur ended,
     * because onCanvasBlur clears Rive's focus alongside it.
     */
    KeyboardInteractions.prototype.notifyRiveFocused = function () {
        this.focusSessionState = FocusSessionState.RiveFocused;
    };
    /** Blur into the focus domain, or the whole document losing focus (tab/window switch). */
    KeyboardInteractions.prototype.blurStaysWithRive = function (relatedTarget) {
        return (this.isInFocusDomain(relatedTarget) ||
            (relatedTarget === null && !document.hasFocus()));
    };
    /** Arrow keys map to directional focus; anything else is not a focus move. */
    KeyboardInteractions.prototype.focusInDirection = function (key) {
        switch (key) {
            case _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.left:
                return this.mainSm.focusLeft();
            case _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.right:
                return this.mainSm.focusRight();
            case _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.up:
                return this.mainSm.focusUp();
            case _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.down:
                return this.mainSm.focusDown();
            default:
                return false;
        }
    };
    /**
     * Determine if Rive should handle keyboard input. If session state is `NotFocused` - no.
     * DOM focus stays parked on the canvas after Rive releases focus internally, and that Tab
     * has to reach the page rather than re-enter the tree.
     *
     * Otherwise, the event still has to belong to Rive:
     * 1. If the current DOM focus is in Rive domain (canvas or semantic overlay)
     * 2. If the target for the key input is for the semantic overlay, or the canvas
     */
    KeyboardInteractions.prototype.shouldRiveHandleKeyEvent = function (event) {
        if (this.focusSessionState === FocusSessionState.NotFocused)
            return false;
        var inFocusDomain = this.isInFocusDomain(document.activeElement) ||
            this.isInOverlay(event.target);
        var eventOnCanvas = event.target === this.canvas;
        return inFocusDomain || this.canvasHasFocus || eventOnCanvas;
    };
    /** DOM that counts as inside Rive for focus: canvas, overlay subtree, text-input proxy. */
    KeyboardInteractions.prototype.isInFocusDomain = function (target) {
        if (target === this.canvas)
            return true;
        if (this.inputProxy.owns(target))
            return true;
        return this.isInOverlay(target);
    };
    /** Overlay only (excludes the canvas) — the accessibility overlay subtree. */
    KeyboardInteractions.prototype.isInOverlay = function (target) {
        var _a, _b, _c;
        if (!(target instanceof Node))
            return false;
        return (_c = (_b = (_a = this.getOverlayElement) === null || _a === void 0 ? void 0 : _a.call(this)) === null || _b === void 0 ? void 0 : _b.contains(target)) !== null && _c !== void 0 ? _c : false;
    };
    KeyboardInteractions.prototype.syncOverlayListener = function () {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        var nextOverlayElement = (_b = (_a = this.getOverlayElement) === null || _a === void 0 ? void 0 : _a.call(this)) !== null && _b !== void 0 ? _b : null;
        if (nextOverlayElement === this.currentOverlayElement)
            return;
        (_c = this.currentOverlayElement) === null || _c === void 0 ? void 0 : _c.removeEventListener("focusin", this.onOverlayFocusIn);
        (_d = this.currentOverlayElement) === null || _d === void 0 ? void 0 : _d.removeEventListener("keydown", this.onKeyDown);
        (_e = this.currentOverlayElement) === null || _e === void 0 ? void 0 : _e.removeEventListener("keyup", this.onKeyUp);
        this.currentOverlayElement = nextOverlayElement;
        (_f = this.currentOverlayElement) === null || _f === void 0 ? void 0 : _f.addEventListener("focusin", this.onOverlayFocusIn);
        // Bubble phase, so a semantic widget's own key handler runs first and can claim
        // the key via claimKeyEvent (see onKeyDown).
        (_g = this.currentOverlayElement) === null || _g === void 0 ? void 0 : _g.addEventListener("keydown", this.onKeyDown);
        (_h = this.currentOverlayElement) === null || _h === void 0 ? void 0 : _h.addEventListener("keyup", this.onKeyUp);
    };
    /**
     * Whether the canvas currently matches :focus-visible — the browser's heuristic for keyboard-
     * (vs pointer-) driven focus. For older browser versions that don't support this selector, return false
     * so that we don't incorrectly assume pointer vs keyboard focus. Next tab would enter the focus tree in those edge cases.
     */
    KeyboardInteractions.prototype.isKeyboardDrivenFocus = function () {
        try {
            return this.canvas.matches(":focus-visible");
        }
        catch (_a) {
            return false;
        }
    };
    KeyboardInteractions.prototype.cameFromBeforeCanvas = function (from) {
        if (!from)
            return true;
        var position = this.canvas.compareDocumentPosition(from);
        if (position & Node.DOCUMENT_POSITION_PRECEDING)
            return true;
        if (position & Node.DOCUMENT_POSITION_FOLLOWING)
            return false;
        return true;
    };
    KeyboardInteractions.prototype.cleanup = function () {
        var _a, _b, _c;
        this.canvas.removeEventListener("focus", this.onCanvasFocus);
        this.canvas.removeEventListener("blur", this.onCanvasBlur);
        this.canvas.removeEventListener("keydown", this.onKeyDown);
        this.canvas.removeEventListener("keyup", this.onKeyUp);
        this.claimedKeyCodes.clear();
        this.focusDomainHost.removeEventListener("focusin", this.onFocusDomainHostFocusIn);
        (_a = this.currentOverlayElement) === null || _a === void 0 ? void 0 : _a.removeEventListener("focusin", this.onOverlayFocusIn);
        (_b = this.currentOverlayElement) === null || _b === void 0 ? void 0 : _b.removeEventListener("keydown", this.onKeyDown);
        (_c = this.currentOverlayElement) === null || _c === void 0 ? void 0 : _c.removeEventListener("keyup", this.onKeyUp);
        // Removing a focused element drops focus to <body> with no blur; park on the canvas.
        if (this.inputProxy.hasDomFocus()) {
            this.canvas.focus({ preventScroll: true });
        }
        this.inputProxy.cleanup();
        this.textInputSessionActive = false;
    };
    return KeyboardInteractions;
}());



/***/ }),
/* 17 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Key: () => (/* binding */ Key),
/* harmony export */   KeyModifiers: () => (/* binding */ KeyModifiers),
/* harmony export */   keyboardEventToRiveKey: () => (/* binding */ keyboardEventToRiveKey),
/* harmony export */   modifiersFromEvent: () => (/* binding */ modifiersFromEvent)
/* harmony export */ });
/*
 * Maps DOM keyboard events to the GLFW-style key codes and modifier bitmask
 * that StateMachineInstance.keyInput() expects. Values mirror `enum class Key`
 * and `enum class KeyModifiers` in rive-runtime focusable.hpp;
 * they are stable GLFW codes, so they live here as constants instead of an
 * embind enum.
 */
var __spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var Key = {
    space: 32,
    apostrophe: 39, // '
    comma: 44, // ,
    minus: 45, // -
    period: 46, // .
    slash: 47, // /
    key0: 48,
    key1: 49,
    key2: 50,
    key3: 51,
    key4: 52,
    key5: 53,
    key6: 54,
    key7: 55,
    key8: 56,
    key9: 57,
    semicolon: 59, // ;
    equal: 61, // =
    a: 65,
    b: 66,
    c: 67,
    d: 68,
    e: 69,
    f: 70,
    g: 71,
    h: 72,
    i: 73,
    j: 74,
    k: 75,
    l: 76,
    m: 77,
    n: 78,
    o: 79,
    p: 80,
    q: 81,
    r: 82,
    s: 83,
    t: 84,
    u: 85,
    v: 86,
    w: 87,
    x: 88,
    y: 89,
    z: 90,
    leftBracket: 91, // [
    backslash: 92, // \
    rightBracket: 93, // ]
    graveAccent: 96, // `
    world1: 161, // non-US #1
    world2: 162, // non-US #2
    escape: 256,
    enter: 257,
    tab: 258,
    backspace: 259,
    insert: 260,
    deleteKey: 261,
    right: 262,
    left: 263,
    down: 264,
    up: 265,
    pageUp: 266,
    pageDown: 267,
    home: 268,
    end: 269,
    capsLock: 280,
    scrollLock: 281,
    numLock: 282,
    printScreen: 283,
    pause: 284,
    f1: 290,
    f2: 291,
    f3: 292,
    f4: 293,
    f5: 294,
    f6: 295,
    f7: 296,
    f8: 297,
    f9: 298,
    f10: 299,
    f11: 300,
    f12: 301,
    f13: 302,
    f14: 303,
    f15: 304,
    f16: 305,
    f17: 306,
    f18: 307,
    f19: 308,
    f20: 309,
    f21: 310,
    f22: 311,
    f23: 312,
    f24: 313,
    f25: 314,
    kp0: 320,
    kp1: 321,
    kp2: 322,
    kp3: 323,
    kp4: 324,
    kp5: 325,
    kp6: 326,
    kp7: 327,
    kp8: 328,
    kp9: 329,
    kpDecimal: 330,
    kpDivide: 331,
    kpMultiply: 332,
    kpSubtract: 333,
    kpAdd: 334,
    kpEnter: 335,
    kpEqual: 336,
    leftShift: 340,
    leftControl: 341,
    leftAlt: 342,
    leftSuper: 343,
    rightShift: 344,
    rightControl: 345,
    rightAlt: 346,
    rightSuper: 347,
    menu: 348,
};
var KeyModifiers = {
    none: 0,
    shift: 1 << 0,
    ctrl: 1 << 1,
    alt: 1 << 2,
    meta: 1 << 3,
};
// Physical key (KeyboardEvent.code) to Rive key, by US-QWERTY position.
var CODE_TO_KEY = {
    // Modifiers are keys too (the editor sends them), and are also in the bitmask.
    ShiftLeft: Key.leftShift,
    ShiftRight: Key.rightShift,
    ControlLeft: Key.leftControl,
    ControlRight: Key.rightControl,
    AltLeft: Key.leftAlt,
    AltRight: Key.rightAlt,
    MetaLeft: Key.leftSuper,
    MetaRight: Key.rightSuper,
    KeyA: Key.a,
    KeyB: Key.b,
    KeyC: Key.c,
    KeyD: Key.d,
    KeyE: Key.e,
    KeyF: Key.f,
    KeyG: Key.g,
    KeyH: Key.h,
    KeyI: Key.i,
    KeyJ: Key.j,
    KeyK: Key.k,
    KeyL: Key.l,
    KeyM: Key.m,
    KeyN: Key.n,
    KeyO: Key.o,
    KeyP: Key.p,
    KeyQ: Key.q,
    KeyR: Key.r,
    KeyS: Key.s,
    KeyT: Key.t,
    KeyU: Key.u,
    KeyV: Key.v,
    KeyW: Key.w,
    KeyX: Key.x,
    KeyY: Key.y,
    KeyZ: Key.z,
    Digit0: Key.key0,
    Digit1: Key.key1,
    Digit2: Key.key2,
    Digit3: Key.key3,
    Digit4: Key.key4,
    Digit5: Key.key5,
    Digit6: Key.key6,
    Digit7: Key.key7,
    Digit8: Key.key8,
    Digit9: Key.key9,
    Numpad0: Key.kp0,
    Numpad1: Key.kp1,
    Numpad2: Key.kp2,
    Numpad3: Key.kp3,
    Numpad4: Key.kp4,
    Numpad5: Key.kp5,
    Numpad6: Key.kp6,
    Numpad7: Key.kp7,
    Numpad8: Key.kp8,
    Numpad9: Key.kp9,
    NumpadDecimal: Key.kpDecimal,
    NumpadDivide: Key.kpDivide,
    NumpadMultiply: Key.kpMultiply,
    NumpadSubtract: Key.kpSubtract,
    NumpadAdd: Key.kpAdd,
    NumpadEnter: Key.kpEnter,
    NumpadEqual: Key.kpEqual,
    Minus: Key.minus,
    Equal: Key.equal,
    BracketLeft: Key.leftBracket,
    BracketRight: Key.rightBracket,
    Backslash: Key.backslash,
    Semicolon: Key.semicolon,
    Quote: Key.apostrophe,
    Backquote: Key.graveAccent,
    Comma: Key.comma,
    Period: Key.period,
    Slash: Key.slash,
    IntlBackslash: Key.world1,
    IntlRo: Key.world2,
    Space: Key.space,
    Enter: Key.enter,
    Tab: Key.tab,
    Backspace: Key.backspace,
    Insert: Key.insert,
    Delete: Key.deleteKey,
    Escape: Key.escape,
    ArrowRight: Key.right,
    ArrowLeft: Key.left,
    ArrowDown: Key.down,
    ArrowUp: Key.up,
    PageUp: Key.pageUp,
    PageDown: Key.pageDown,
    Home: Key.home,
    End: Key.end,
    CapsLock: Key.capsLock,
    ScrollLock: Key.scrollLock,
    NumLock: Key.numLock,
    PrintScreen: Key.printScreen,
    Pause: Key.pause,
    ContextMenu: Key.menu,
    F1: Key.f1,
    F2: Key.f2,
    F3: Key.f3,
    F4: Key.f4,
    F5: Key.f5,
    F6: Key.f6,
    F7: Key.f7,
    F8: Key.f8,
    F9: Key.f9,
    F10: Key.f10,
    F11: Key.f11,
    F12: Key.f12,
    F13: Key.f13,
    F14: Key.f14,
    F15: Key.f15,
    F16: Key.f16,
    F17: Key.f17,
    F18: Key.f18,
    F19: Key.f19,
    F20: Key.f20,
    F21: Key.f21,
    F22: Key.f22,
    F23: Key.f23,
    F24: Key.f24,
    F25: Key.f25,
};
// Unshifted characters (event.key, lowercased) that name a Rive key.
var CHAR_TO_KEY = (function () {
    var map = {
        " ": Key.space,
        "'": Key.apostrophe,
        ",": Key.comma,
        "-": Key.minus,
        ".": Key.period,
        "/": Key.slash,
        ";": Key.semicolon,
        "=": Key.equal,
        "[": Key.leftBracket,
        "\\": Key.backslash,
        "]": Key.rightBracket,
        "`": Key.graveAccent,
    };
    for (var c = 0; c < 26; c++)
        map[String.fromCharCode(97 + c)] = Key.a + c;
    for (var d = 0; d <= 9; d++)
        map[String(d)] = Key.key0 + d;
    return map;
})();
// Non-printable event.key values; each shares its name with its code.
var NAMED_KEYS = new Set(__spreadArray([
    "Enter",
    "Tab",
    "Backspace",
    "Insert",
    "Delete",
    "Escape",
    "ArrowRight",
    "ArrowLeft",
    "ArrowDown",
    "ArrowUp",
    "PageUp",
    "PageDown",
    "Home",
    "End",
    "CapsLock",
    "ScrollLock",
    "NumLock",
    "PrintScreen",
    "Pause",
    "ContextMenu"
], Array.from({ length: 25 }, function (_, i) { return "F".concat(i + 1); }), true));
/**
 * Maps a KeyboardEvent to a Rive key, or null if Rive has no equivalent.
 *
 * Resolves the logical key: what the user's layout labels the key, ignoring
 * Shift, so a listener on "A" fires on AZERTY's A too. `event.key` is preferred;
 * `event.code` is the fallback when `key` isn't a plain unshifted character
 * (shifted symbols, Option/AltGr output, non-Latin letters, dead keys).
 * Digit-row and numpad keys skip the character lookup so AZERTY's digit row
 * still reports digits and numpad digits stay distinct from the digit row.
 */
function keyboardEventToRiveKey(event) {
    var _a, _b;
    var code = event.code, key = event.key;
    if (NAMED_KEYS.has(key)) {
        // NumpadEnter reports key "Enter"; keep it distinct.
        return code === "NumpadEnter" ? Key.kpEnter : (_a = CODE_TO_KEY[key]) !== null && _a !== void 0 ? _a : null;
    }
    if (!code.startsWith("Digit") && !code.startsWith("Numpad") && key) {
        var fromChar = CHAR_TO_KEY[key.toLowerCase()];
        if (fromChar !== undefined)
            return fromChar;
    }
    return (_b = CODE_TO_KEY[code]) !== null && _b !== void 0 ? _b : null;
}
function modifiersFromEvent(event) {
    var modifiers = KeyModifiers.none;
    if (event.shiftKey)
        modifiers |= KeyModifiers.shift;
    if (event.ctrlKey)
        modifiers |= KeyModifiers.ctrl;
    if (event.altKey)
        modifiers |= KeyModifiers.alt;
    if (event.metaKey)
        modifiers |= KeyModifiers.meta;
    return modifiers;
}


/***/ }),
/* 18 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TextInputProxy: () => (/* binding */ TextInputProxy)
/* harmony export */ });
/* harmony import */ var _canvasOffset__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(12);

// 16px: the smallest font size at which iOS Safari doesn't zoom on focus
var FONT_SIZE_PX = 16;
/** Capture-critical attributes decorate() must not touch. */
var PROTECTED_ATTRS = new Set([
    "type",
    "value",
    "style",
    "tabindex",
    "autocapitalize",
    "autocomplete",
    "autocorrect",
    "spellcheck",
]);
/**
 * Invisible per-instance <input> capturing IME/dead-key/paste text; focusable inside a
 * gesture to raise mobile keyboards. Always empty: C++ owns value and caret. Decorated
 * for AT only while it holds DOM focus.
 */
var TextInputProxy = /** @class */ (function () {
    function TextInputProxy(params) {
        var _this = this;
        // True between compositionstart/compositionend; we never commit mid-composition.
        this.composing = false;
        // Names set by decorate(), removed by resetDecoration().
        this.decoratedKeys = new Set();
        // Last written left/top, to skip no-op style writes.
        this.lastLeft = NaN;
        this.lastTop = NaN;
        /** Re-sync before input: the canvas may have scrolled since the session began. */
        this.reposition = function () { return _this.positionOverCanvas(); };
        this.onCompositionStart = function () {
            _this.composing = true;
        };
        this.onCompositionEnd = function () {
            _this.composing = false;
            // The composed text is now committed in element.value; forward it here. A
            // trailing `input` event (order varies by browser) then sees an empty field.
            _this.commit();
        };
        this.onInput = function () {
            if (_this.composing)
                return;
            _this.commit();
        };
        // An <input type=text> strips line breaks from its value, so forward the clipboard
        // text directly. Core's single-line fields strip them themselves.
        this.onPaste = function (event) {
            var _a;
            var text = (_a = event.clipboardData) === null || _a === void 0 ? void 0 : _a.getData("text/plain");
            if (!text)
                return;
            event.preventDefault();
            _this.params.textInput(text.replace(/\r\n?/g, "\n"));
        };
        this.onBlur = function (event) {
            _this.params.onBlur(event.relatedTarget);
        };
        this.params = params;
        this.element = this.createElement();
        this.positionOverCanvas();
        // Order vs. the overlay is unspecified; fine, Tab release starts from the canvas.
        this.params.container.appendChild(this.element);
    }
    // Registered first so it runs before the key handler inserts or moves the caret.
    TextInputProxy.prototype.listeners = function () {
        return [
            ["keydown", this.reposition],
            ["beforeinput", this.reposition],
            ["keydown", this.params.onKeyDown],
            ["keyup", this.params.onKeyUp],
            ["input", this.onInput],
            ["compositionstart", this.onCompositionStart],
            ["compositionend", this.onCompositionEnd],
            ["paste", this.onPaste],
            ["copy", this.params.onCopy],
            ["blur", this.onBlur],
        ];
    };
    TextInputProxy.prototype.createElement = function () {
        var el = document.createElement("input");
        el.type = "text";
        // Focusable but never in native tab order (Rive drives traversal synthetically),
        // and invisible without display:none (which would forbid focus).
        el.tabIndex = -1;
        el.setAttribute("aria-hidden", "true");
        // Always empty, so autocapitalize/autocorrect would misfire.
        el.setAttribute("autocapitalize", "off");
        el.setAttribute("autocomplete", "off");
        el.setAttribute("autocorrect", "off");
        el.spellcheck = false;
        // Over the canvas (not display:none) so iOS doesn't scroll-jump on keyboard open.
        // font-size must stay 16px or iOS Safari zooms on focus.
        el.style.cssText =
            "position:absolute;width:1px;height:1px;padding:0;margin:0;border:0;" +
                "outline:none;opacity:0;background:transparent;color:transparent;" +
                "caret-color:transparent;overflow:hidden;resize:none;z-index:0;" +
                // Focused programmatically only; must not swallow clicks
                "pointer-events:none;" +
                "font-size:".concat(FONT_SIZE_PX, "px;line-height:1;");
        for (var _i = 0, _a = this.listeners(); _i < _a.length; _i++) {
            var _b = _a[_i], type = _b[0], listener = _b[1];
            el.addEventListener(type, listener);
        }
        return el;
    };
    TextInputProxy.prototype.positionOverCanvas = function () {
        // Track the canvas (browsers scroll to the caret); clamp on-screen, one caret line box
        // (FONT_SIZE_PX) from the far edges, or the root scrolls to reveal it.
        var _a = (0,_canvasOffset__WEBPACK_IMPORTED_MODULE_0__.canvasOffset)(this.params.canvas), top = _a.top, left = _a.left;
        if (window.innerHeight > 0) {
            var r = this.params.canvas.getBoundingClientRect();
            top += clamp(r.top, 0, window.innerHeight - FONT_SIZE_PX) - r.top;
            left += clamp(r.left, 0, window.innerWidth - FONT_SIZE_PX) - r.left;
        }
        if (left !== this.lastLeft) {
            this.element.style.left = "".concat(left, "px");
            this.lastLeft = left;
        }
        if (top !== this.lastTop) {
            this.element.style.top = "".concat(top, "px");
            this.lastTop = top;
        }
    };
    /**
     * Forward the field's text to Rive and clear it.
     *
     * TODO: iOS won't autorepeat Backspace in an empty field (needs a text mirror).
     * */
    TextInputProxy.prototype.commit = function () {
        var text = this.element.value;
        if (!text)
            return;
        this.element.value = "";
        this.params.textInput(text);
    };
    /** Clear any transient value and decoration. Does not blur the element. */
    TextInputProxy.prototype.endSession = function () {
        this.element.value = "";
        // Browsers fire compositionend on blur, but a stuck flag would drop every
        // keystroke of the next session.
        this.composing = false;
        // Also covers blur-out, which bypasses the overlay.
        this.resetDecoration();
    };
    /** Must be called synchronously inside a gesture on iOS to raise the keyboard. */
    TextInputProxy.prototype.focus = function () {
        // Reposition first: iOS scrolls the focused input into view when the keyboard opens.
        this.positionOverCanvas();
        this.element.focus({ preventScroll: true });
    };
    TextInputProxy.prototype.hasDomFocus = function () {
        return document.activeElement === this.element;
    };
    TextInputProxy.prototype.owns = function (target) {
        return target === this.element;
    };
    /** See EditingHost.decorate. */
    TextInputProxy.prototype.decorate = function (attrs) {
        // aria-hidden outranks every attribute set below, so it must come off before this
        // element can stand in as the accessible element for the focused node.
        this.element.removeAttribute("aria-hidden");
        for (var _i = 0, _a = Object.entries(attrs); _i < _a.length; _i++) {
            var _b = _a[_i], name_1 = _b[0], value = _b[1];
            // Never override capture attrs.
            if (PROTECTED_ATTRS.has(name_1.toLowerCase()))
                continue;
            if (value === null) {
                this.element.removeAttribute(name_1);
                this.decoratedKeys.delete(name_1);
            }
            else {
                // Skip no-op writes: setting an attribute to the value it already has still
                // emits a mutation, and assistive tech is focused on this element mid-edit.
                if (this.element.getAttribute(name_1) !== value) {
                    this.element.setAttribute(name_1, value);
                }
                this.decoratedKeys.add(name_1);
            }
        }
    };
    /**
     * type=password for obscured fields so AT doesn't echo keys.
     * TODO: source "type" from Core, not semantics.
     */
    TextInputProxy.prototype.setSecure = function (secure) {
        var type = secure ? "password" : "text";
        if (this.element.type !== type)
            this.element.type = type;
    };
    /** Drop all decoration and return to the AT-invisible baseline. */
    TextInputProxy.prototype.resetDecoration = function () {
        var _this = this;
        this.setSecure(false);
        this.decoratedKeys.forEach(function (name) { return _this.element.removeAttribute(name); });
        this.decoratedKeys.clear();
        this.element.setAttribute("aria-hidden", "true");
    };
    TextInputProxy.prototype.cleanup = function () {
        for (var _i = 0, _a = this.listeners(); _i < _a.length; _i++) {
            var _b = _a[_i], type = _b[0], listener = _b[1];
            this.element.removeEventListener(type, listener);
        }
        this.element.remove();
    };
    return TextInputProxy;
}());

function clamp(v, min, max) {
    return Math.min(Math.max(v, min), Math.max(min, max));
}


/***/ }),
/* 19 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GamepadInteractions: () => (/* binding */ GamepadInteractions)
/* harmony export */ });
/* harmony import */ var _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(20);

// Standard mapping: 17 buttons, 4 stick axes, plus triggers mirrored onto axes 4/5.
var STANDARD_BUTTON_COUNT = 17;
var STANDARD_STICK_AXIS_COUNT = 4;
var LEFT_TRIGGER_BUTTON = 6;
var RIGHT_TRIGGER_BUTTON = 7;
// Consecutive rejected batches before giving up on a state machine.
var MAX_SUBMIT_FAILURES = 3;
function zeros(n) {
    var out = [];
    for (var i = 0; i < n; i++) {
        out.push(0);
    }
    return out;
}
function restState(pad) {
    return {
        deviceId: pad.deviceId,
        mapping: pad.mapping,
        buttons: zeros(pad.buttons.length),
        axes: zeros(pad.axes.length),
    };
}
function readNavigatorGamepads() {
    if (typeof navigator === "undefined" || !navigator.getGamepads) {
        return [];
    }
    try {
        return Array.prototype.slice.call(navigator.getGamepads());
    }
    catch (_a) {
        // Permissions-Policy or insecure-origin SecurityError.
        return [];
    }
}
function readButtons(pad, count) {
    var buttons = [];
    for (var i = 0; i < count; i++) {
        buttons.push(pad.buttons[i] ? pad.buttons[i].value : 0);
    }
    return buttons;
}
function toPadState(deviceId, pad) {
    var _a;
    if (pad.mapping !== "standard") {
        // Unknown layout: sent as reported, up to the core's caps.
        return {
            deviceId: deviceId,
            mapping: _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__.GamepadMappingKind.Unknown,
            buttons: readButtons(pad, Math.min(pad.buttons.length, _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__.GAMEPAD_MAX_BUTTONS)),
            axes: pad.axes.slice(0, _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__.GAMEPAD_MAX_AXES),
        };
    }
    var buttons = readButtons(pad, STANDARD_BUTTON_COUNT);
    var axes = [];
    for (var i = 0; i < STANDARD_STICK_AXIS_COUNT; i++) {
        axes.push((_a = pad.axes[i]) !== null && _a !== void 0 ? _a : 0);
    }
    axes.push(buttons[LEFT_TRIGGER_BUTTON], buttons[RIGHT_TRIGGER_BUTTON]);
    return { deviceId: deviceId, mapping: _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__.GamepadMappingKind.Standard, buttons: buttons, axes: axes };
}
/**
 * Page-wide gamepad reader shared by every Rive instance: one `getGamepads()` per frame,
 * device ids allocated once (monotonic from 1, never reused), and a single window listener.
 */
var GamepadSource = /** @class */ (function () {
    function GamepadSource() {
        var _this = this;
        // One per subscribed instance; the window listener lives while any remain.
        this.connectListeners = new Set();
        this.hasPads = false;
        this.nextDeviceId = 1;
        this.slots = {};
        this.cachedTime = NaN;
        this.cached = [];
        this.onConnected = function () {
            _this.hasPads = true;
            _this.connectListeners.forEach(function (listener) { return listener(); });
        };
    }
    GamepadSource.prototype.subscribe = function (onConnected) {
        this.connectListeners.add(onConnected);
        if (this.connectListeners.size > 1 || typeof window === "undefined") {
            return;
        }
        window.addEventListener("gamepadconnected", this.onConnected);
        // The event doesn't re-fire for pads exposed before we started listening.
        this.hasPads = readNavigatorGamepads().some(function (pad) { return !!pad; });
    };
    GamepadSource.prototype.unsubscribe = function (onConnected) {
        this.connectListeners.delete(onConnected);
        if (this.connectListeners.size > 0 || typeof window === "undefined") {
            return;
        }
        window.removeEventListener("gamepadconnected", this.onConnected);
        this.hasPads = false;
        this.cachedTime = NaN;
        this.cached = [];
    };
    Object.defineProperty(GamepadSource.prototype, "hasConnectedPads", {
        /** A pad was connected at the last read, or has connected since. */
        get: function () {
            return this.hasPads;
        },
        enumerable: false,
        configurable: true
    });
    /** Current pads; cached per rAF timestamp so instances share one read. */
    GamepadSource.prototype.read = function (time) {
        if (!this.hasPads) {
            return [];
        }
        if (time === this.cachedTime) {
            return this.cached;
        }
        var pads = [];
        // Rebuilt each read so emptied slots drop out.
        var slots = {};
        var gamepads = readNavigatorGamepads();
        for (var i = 0; i < gamepads.length; i++) {
            var pad = gamepads[i];
            if (!pad || !pad.connected) {
                continue;
            }
            var prev = this.slots[pad.index];
            var slot = prev && prev.id === pad.id
                ? prev
                : { deviceId: this.nextDeviceId++, id: pad.id };
            slots[pad.index] = slot;
            pads.push(toPadState(slot.deviceId, pad));
        }
        this.slots = slots;
        this.hasPads = pads.length > 0;
        this.cachedTime = time;
        this.cached = pads;
        return pads;
    };
    return GamepadSource;
}());
var gamepadSource = new GamepadSource();
/**
 * Per-Rive-instance gamepad bridge driving a single state machine. Tracks what that state
 * machine has been sent and submits only the difference, so after a pause it catches up
 * without duplicate connected events.
 */
var GamepadInteractions = /** @class */ (function () {
    function GamepadInteractions(params) {
        this.params = params;
        this.encoder = new _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__.GamepadBatchEncoder();
        // deviceId -> values last sent to `stateMachine`.
        this.lastSentPads = new Map();
        this.submitFailures = 0;
        gamepadSource.subscribe(params.onPadConnected);
    }
    Object.defineProperty(GamepadInteractions.prototype, "isPolling", {
        /** Whether pads need reading each frame: one is connected, or one still has to be disconnected. */
        get: function () {
            return (this.submitFailures < MAX_SUBMIT_FAILURES &&
                (gamepadSource.hasConnectedPads || this.lastSentPads.size > 0));
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Poll, diff and submit one batch. Call once per frame before advancing.
     * @returns true when a batch was sent to the state machine
     */
    GamepadInteractions.prototype.handleGamepadInputs = function (time, stateMachine) {
        if (!stateMachine) {
            return false;
        }
        if (stateMachine !== this.stateMachine) {
            // A new state machine knows no devices yet; resend connected records.
            this.stateMachine = stateMachine;
            this.lastSentPads.clear();
            this.submitFailures = 0;
        }
        if (!this.isPolling) {
            return false;
        }
        var pads = gamepadSource.read(time);
        if (this.params.requireFocus && !this.params.isFocusWithin()) {
            // Keep devices connected but release everything they hold.
            pads = pads.map(restState);
        }
        this.encoder.begin();
        this.encodeDiff(pads);
        if (this.encoder.isEmpty) {
            return false;
        }
        if (stateMachine.submitGamepadsFromBuffer(this.encoder.end())) {
            this.submitFailures = 0;
            return true;
        }
        // The core stops at the first bad record, so resend connected records next
        // frame rather than updates for devices it may never have seen.
        this.lastSentPads.clear();
        if (++this.submitFailures >= MAX_SUBMIT_FAILURES) {
            console.error("[Rive] Gamepad input was rejected by the state machine " +
                "".concat(MAX_SUBMIT_FAILURES, " times in a row; gamepad input is disabled for it."));
        }
        return false;
    };
    GamepadInteractions.prototype.dispose = function () {
        this.stateMachine = undefined;
        this.lastSentPads.clear();
        gamepadSource.unsubscribe(this.params.onPadConnected);
    };
    /** Writes records that bring `lastSentPads` up to `pads`, updating it as it goes. */
    GamepadInteractions.prototype.encodeDiff = function (pads) {
        var _this = this;
        var present = {};
        for (var i = 0; i < pads.length; i++) {
            var pad = pads[i];
            present[pad.deviceId] = true;
            var prev = this.lastSentPads.get(pad.deviceId);
            if (!prev) {
                // Connect at rest so inputs already held fire as updates.
                prev = restState(pad);
                this.encoder.connected(pad.deviceId, pad.mapping, prev.buttons, prev.axes);
                this.lastSentPads.set(pad.deviceId, prev);
            }
            this.encodeChanges(pad.deviceId, _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__.GamepadChangeKind.Button, prev.buttons, pad.buttons);
            this.encodeChanges(pad.deviceId, _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__.GamepadChangeKind.Axis, prev.axes, pad.axes);
        }
        this.lastSentPads.forEach(function (_, deviceId) {
            if (!present[deviceId]) {
                _this.encoder.disconnected(deviceId);
                _this.lastSentPads.delete(deviceId);
            }
        });
    };
    GamepadInteractions.prototype.encodeChanges = function (deviceId, kind, prev, next) {
        for (var i = 0; i < next.length; i++) {
            var value = next[i];
            if (value !== prev[i]) {
                this.encoder.update(deviceId, kind, i, value);
                prev[i] = value;
            }
        }
    };
    return GamepadInteractions;
}());



/***/ }),
/* 20 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GAMEPAD_BATCH_VERSION: () => (/* binding */ GAMEPAD_BATCH_VERSION),
/* harmony export */   GAMEPAD_MAX_AXES: () => (/* binding */ GAMEPAD_MAX_AXES),
/* harmony export */   GAMEPAD_MAX_BUTTONS: () => (/* binding */ GAMEPAD_MAX_BUTTONS),
/* harmony export */   GamepadBatchEncoder: () => (/* binding */ GamepadBatchEncoder),
/* harmony export */   GamepadChangeKind: () => (/* binding */ GamepadChangeKind),
/* harmony export */   GamepadMappingKind: () => (/* binding */ GamepadMappingKind),
/* harmony export */   GamepadRecordType: () => (/* binding */ GamepadRecordType)
/* harmony export */ });
/** Must match `rive::kGamepadBatchWireVersion` (runtime/include/rive/input/gamepad_batch.hpp). */
var GAMEPAD_BATCH_VERSION = 2;
var GAMEPAD_MAX_BUTTONS = 32;
var GAMEPAD_MAX_AXES = 16;
// Byte sizes of the wire fields/records.
var VERSION_SIZE = 4; // u32
var VALUE_SIZE = 4; // f32 button/axis value
// type(1) + deviceId(4) + mapping(1) + nButtons(1) + nAxes(1) + padding(1); values follow
var CONNECTED_HEADER_SIZE = 9;
// type(1) + deviceId(4) + nChanges(1) + kind(1) + index(1) + value(4)
// Always 12B because we send one change per event, but we could revisit to send larger updates.
var UPDATE_RECORD_SIZE = 12;
// type(1) + deviceId(4)
var DISCONNECTED_RECORD_SIZE = 5;
/** C++ `rive::GamepadRecordType`. */
var GamepadRecordType;
(function (GamepadRecordType) {
    GamepadRecordType[GamepadRecordType["Connected"] = 0] = "Connected";
    GamepadRecordType[GamepadRecordType["Update"] = 1] = "Update";
    GamepadRecordType[GamepadRecordType["Disconnected"] = 2] = "Disconnected";
})(GamepadRecordType || (GamepadRecordType = {}));
/** C++ `rive::GamepadInputChangeKind`. */
var GamepadChangeKind;
(function (GamepadChangeKind) {
    GamepadChangeKind[GamepadChangeKind["Button"] = 0] = "Button";
    GamepadChangeKind[GamepadChangeKind["Axis"] = 1] = "Axis";
})(GamepadChangeKind || (GamepadChangeKind = {}));
/** C++ `rive::GamepadMappingKind`. */
var GamepadMappingKind;
(function (GamepadMappingKind) {
    GamepadMappingKind[GamepadMappingKind["Standard"] = 0] = "Standard";
    GamepadMappingKind[GamepadMappingKind["Unknown"] = 1] = "Unknown";
})(GamepadMappingKind || (GamepadMappingKind = {}));
/**
 * Builds buffer to send to the state machine for gamepad input connection/updates/disconnect.
 *
 * Each `update` record carries a single change: the core
 * applies and dispatches records in order, so N single-change records in one batch behave like
 * N separate submits.
 *
 * `end()` returns a view into a reused scratch buffer, valid until the next `begin()`.
 */
var GamepadBatchEncoder = /** @class */ (function () {
    function GamepadBatchEncoder(initialCapacity) {
        if (initialCapacity === void 0) { initialCapacity = 256; }
        this.offset = 0;
        this.buffer = new ArrayBuffer(initialCapacity);
        this.view = new DataView(this.buffer);
        this.bytes = new Uint8Array(this.buffer);
    }
    GamepadBatchEncoder.prototype.begin = function () {
        this.offset = 0;
        this.ensure(VERSION_SIZE);
        this.writeU32(GAMEPAD_BATCH_VERSION);
    };
    Object.defineProperty(GamepadBatchEncoder.prototype, "isEmpty", {
        /** True when no records were written since `begin()`. */
        get: function () {
            return this.offset <= VERSION_SIZE;
        },
        enumerable: false,
        configurable: true
    });
    /** Set up buffer size/initialized values for a connected device */
    GamepadBatchEncoder.prototype.connected = function (deviceId, mapping, buttonValues, axes) {
        var nButtons = Math.min(buttonValues.length, GAMEPAD_MAX_BUTTONS);
        var nAxes = Math.min(axes.length, GAMEPAD_MAX_AXES);
        this.ensure(CONNECTED_HEADER_SIZE + (nButtons + nAxes) * VALUE_SIZE);
        this.writeU8(GamepadRecordType.Connected);
        this.writeI32(deviceId);
        this.writeU8(mapping);
        this.writeU8(nButtons);
        this.writeU8(nAxes);
        this.writeU8(0); // padding
        for (var i = 0; i < nButtons; i++) {
            this.writeF32(buttonValues[i]);
        }
        for (var i = 0; i < nAxes; i++) {
            this.writeF32(axes[i]);
        }
    };
    /**  */
    GamepadBatchEncoder.prototype.update = function (deviceId, kind, index, value) {
        this.ensure(UPDATE_RECORD_SIZE);
        this.writeU8(GamepadRecordType.Update);
        this.writeI32(deviceId);
        this.writeU8(1); // one change per record
        this.writeU8(kind);
        this.writeU8(index);
        this.writeF32(value);
    };
    GamepadBatchEncoder.prototype.disconnected = function (deviceId) {
        this.ensure(DISCONNECTED_RECORD_SIZE);
        this.writeU8(GamepadRecordType.Disconnected);
        this.writeI32(deviceId);
    };
    GamepadBatchEncoder.prototype.end = function () {
        return this.bytes.subarray(0, this.offset);
    };
    /** ---------------- Helper/private methods ---------------- */
    // The below write* methods write a value to the buffer and increment the offset position in our central buffer
    GamepadBatchEncoder.prototype.writeU8 = function (value) {
        this.view.setUint8(this.offset, value);
        this.offset += 1;
    };
    GamepadBatchEncoder.prototype.writeU32 = function (value) {
        this.view.setUint32(this.offset, value, true);
        this.offset += 4;
    };
    GamepadBatchEncoder.prototype.writeI32 = function (value) {
        this.view.setInt32(this.offset, value, true);
        this.offset += 4;
    };
    GamepadBatchEncoder.prototype.writeF32 = function (value) {
        this.view.setFloat32(this.offset, value, true);
        this.offset += 4;
    };
    // Increase the byte buffer size if necessary
    GamepadBatchEncoder.prototype.ensure = function (additional) {
        var required = this.offset + additional;
        if (required <= this.buffer.byteLength) {
            return;
        }
        var capacity = this.buffer.byteLength * 2;
        while (capacity < required) {
            capacity *= 2;
        }
        var grown = new ArrayBuffer(capacity);
        var grownBytes = new Uint8Array(grown);
        grownBytes.set(this.bytes.subarray(0, this.offset));
        this.buffer = grown;
        this.view = new DataView(grown);
        this.bytes = grownBytes;
    };
    return GamepadBatchEncoder;
}());



/***/ }),
/* 21 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BLANK_URL: () => (/* binding */ BLANK_URL),
/* harmony export */   sanitizeUrl: () => (/* binding */ sanitizeUrl)
/* harmony export */ });
// Reference: https://github.com/braintree/sanitize-url/tree/main
var invalidProtocolRegex = /^([^\w]*)(javascript|data|vbscript)/im;
var htmlEntitiesRegex = /&#(\w+)(^\w|;)?/g;
var htmlCtrlEntityRegex = /&(newline|tab);/gi;
var ctrlCharactersRegex = /[\u0000-\u001F\u007F-\u009F\u2000-\u200D\uFEFF]/gim;
var urlSchemeRegex = /^.+(:|&colon;)/gim;
var relativeFirstCharacters = [".", "/"];
var BLANK_URL = "about:blank";
function isRelativeUrlWithoutProtocol(url) {
    return relativeFirstCharacters.indexOf(url[0]) > -1;
}
// adapted from https://stackoverflow.com/a/29824550/2601552
function decodeHtmlCharacters(str) {
    var removedNullByte = str.replace(ctrlCharactersRegex, "");
    return removedNullByte.replace(htmlEntitiesRegex, function (match, dec) {
        return String.fromCharCode(dec);
    });
}
function sanitizeUrl(url) {
    if (!url) {
        return BLANK_URL;
    }
    var sanitizedUrl = decodeHtmlCharacters(url)
        .replace(htmlCtrlEntityRegex, "")
        .replace(ctrlCharactersRegex, "")
        .trim();
    if (!sanitizedUrl) {
        return BLANK_URL;
    }
    if (isRelativeUrlWithoutProtocol(sanitizedUrl)) {
        return sanitizedUrl;
    }
    var urlSchemeParseResults = sanitizedUrl.match(urlSchemeRegex);
    if (!urlSchemeParseResults) {
        return sanitizedUrl;
    }
    var urlScheme = urlSchemeParseResults[0];
    if (invalidProtocolRegex.test(urlScheme)) {
        return BLANK_URL;
    }
    return sanitizedUrl;
}


/***/ }),
/* 22 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AudioAssetWrapper: () => (/* binding */ AudioAssetWrapper),
/* harmony export */   AudioWrapper: () => (/* binding */ AudioWrapper),
/* harmony export */   CustomFileAssetLoaderWrapper: () => (/* binding */ CustomFileAssetLoaderWrapper),
/* harmony export */   FileAssetWrapper: () => (/* binding */ FileAssetWrapper),
/* harmony export */   FileFinalizer: () => (/* binding */ FileFinalizer),
/* harmony export */   FontAssetWrapper: () => (/* binding */ FontAssetWrapper),
/* harmony export */   FontWrapper: () => (/* binding */ FontWrapper),
/* harmony export */   ImageAssetWrapper: () => (/* binding */ ImageAssetWrapper),
/* harmony export */   ImageWrapper: () => (/* binding */ ImageWrapper),
/* harmony export */   createFinalization: () => (/* binding */ createFinalization),
/* harmony export */   finalizationRegistry: () => (/* binding */ finalizationRegistry)
/* harmony export */ });
var __extends = (undefined && undefined.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var FileFinalizer = /** @class */ (function () {
    function FileFinalizer(file, session) {
        if (session === void 0) { session = null; }
        this.selfUnref = false;
        this._file = file;
        this._session = session;
    }
    FileFinalizer.prototype.unref = function () {
        if (this._file) {
            this._file.unref();
        }
        // After the file, never before: the file's resources belong to the session.
        if (this._session) {
            this._session.delete();
            this._session = null;
        }
    };
    // Disarms the GC path for a file cleanup() already released.
    FileFinalizer.prototype.release = function () {
        this._file = null;
        this._session = null;
    };
    return FileFinalizer;
}());
var ObjectFinalizer = /** @class */ (function () {
    function ObjectFinalizer(finalizableObject) {
        this._finalizableObject = finalizableObject;
    }
    ObjectFinalizer.prototype.unref = function () {
        this._finalizableObject.unref();
    };
    return ObjectFinalizer;
}());
var AssetWrapper = /** @class */ (function () {
    function AssetWrapper() {
        this.selfUnref = false;
    }
    AssetWrapper.prototype.unref = function () { };
    return AssetWrapper;
}());
var ImageWrapper = /** @class */ (function (_super) {
    __extends(ImageWrapper, _super);
    function ImageWrapper(image) {
        var _this = _super.call(this) || this;
        _this._nativeImage = image;
        return _this;
    }
    Object.defineProperty(ImageWrapper.prototype, "nativeImage", {
        get: function () {
            return this._nativeImage;
        },
        enumerable: false,
        configurable: true
    });
    ImageWrapper.prototype.unref = function () {
        if (this.selfUnref) {
            this._nativeImage.unref();
        }
    };
    return ImageWrapper;
}(AssetWrapper));
var AudioWrapper = /** @class */ (function (_super) {
    __extends(AudioWrapper, _super);
    function AudioWrapper(audio) {
        var _this = _super.call(this) || this;
        _this._nativeAudio = audio;
        return _this;
    }
    Object.defineProperty(AudioWrapper.prototype, "nativeAudio", {
        get: function () {
            return this._nativeAudio;
        },
        enumerable: false,
        configurable: true
    });
    AudioWrapper.prototype.unref = function () {
        if (this.selfUnref) {
            this._nativeAudio.unref();
        }
    };
    return AudioWrapper;
}(AssetWrapper));
var FontWrapper = /** @class */ (function (_super) {
    __extends(FontWrapper, _super);
    function FontWrapper(font) {
        var _this = _super.call(this) || this;
        _this._nativeFont = font;
        return _this;
    }
    Object.defineProperty(FontWrapper.prototype, "nativeFont", {
        get: function () {
            return this._nativeFont;
        },
        enumerable: false,
        configurable: true
    });
    FontWrapper.prototype.unref = function () {
        if (this.selfUnref) {
            this._nativeFont.unref();
        }
    };
    return FontWrapper;
}(AssetWrapper));
var CustomFileAssetLoaderWrapper = /** @class */ (function () {
    function CustomFileAssetLoaderWrapper(runtime, loaderCallback, session) {
        if (session === void 0) { session = null; }
        this._assetLoaderCallback = loaderCallback;
        this._session = session;
        this.assetLoader = new runtime.CustomFileAssetLoader({
            loadContents: this.loadContents.bind(this),
        });
    }
    CustomFileAssetLoaderWrapper.prototype.loadContents = function (asset, bytes) {
        var assetWrapper;
        if (asset.isImage) {
            assetWrapper = new ImageAssetWrapper(asset, this._session);
        }
        else if (asset.isAudio) {
            assetWrapper = new AudioAssetWrapper(asset, this._session);
        }
        else if (asset.isFont) {
            assetWrapper = new FontAssetWrapper(asset, this._session);
        }
        else {
            return false;
        }
        return this._assetLoaderCallback(assetWrapper, bytes);
    };
    return CustomFileAssetLoaderWrapper;
}());
/**
 * Rive class representing a FileAsset with relevant metadata fields to describe
 * an asset associated wtih the Rive File
 */
var FileAssetWrapper = /** @class */ (function () {
    function FileAssetWrapper(nativeAsset, session) {
        if (session === void 0) { session = null; }
        this._nativeFileAsset = nativeAsset;
        this._session = session;
    }
    FileAssetWrapper.prototype.decode = function (bytes) {
        // The session travels with the asset so a deferred file's assets are
        // session-typed without the caller needing to know the file's rendering mode.
        this._nativeFileAsset.decode(bytes, this._session);
    };
    Object.defineProperty(FileAssetWrapper.prototype, "name", {
        get: function () {
            return this._nativeFileAsset.name;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(FileAssetWrapper.prototype, "fileExtension", {
        get: function () {
            return this._nativeFileAsset.fileExtension;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(FileAssetWrapper.prototype, "uniqueFilename", {
        get: function () {
            return this._nativeFileAsset.uniqueFilename;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(FileAssetWrapper.prototype, "isAudio", {
        get: function () {
            return this._nativeFileAsset.isAudio;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(FileAssetWrapper.prototype, "isImage", {
        get: function () {
            return this._nativeFileAsset.isImage;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(FileAssetWrapper.prototype, "isFont", {
        get: function () {
            return this._nativeFileAsset.isFont;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(FileAssetWrapper.prototype, "cdnUuid", {
        get: function () {
            return this._nativeFileAsset.cdnUuid;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(FileAssetWrapper.prototype, "nativeFileAsset", {
        get: function () {
            return this._nativeFileAsset;
        },
        enumerable: false,
        configurable: true
    });
    return FileAssetWrapper;
}());
/**
 * Rive class extending the FileAsset that exposes a `setRenderImage()` API with a
 * decoded Image (via the `decodeImage()` API) to set a new Image on the Rive FileAsset
 */
var ImageAssetWrapper = /** @class */ (function (_super) {
    __extends(ImageAssetWrapper, _super);
    function ImageAssetWrapper() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    ImageAssetWrapper.prototype.setRenderImage = function (image) {
        this._nativeFileAsset.setRenderImage(image.nativeImage);
    };
    return ImageAssetWrapper;
}(FileAssetWrapper));
/**
 * Rive class extending the FileAsset that exposes a `setAudioSource()` API with a
 * decoded Audio (via the `decodeAudio()` API) to set a new Audio on the Rive FileAsset
 */
var AudioAssetWrapper = /** @class */ (function (_super) {
    __extends(AudioAssetWrapper, _super);
    function AudioAssetWrapper() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    AudioAssetWrapper.prototype.setAudioSource = function (audio) {
        this._nativeFileAsset.setAudioSource(audio.nativeAudio);
    };
    return AudioAssetWrapper;
}(FileAssetWrapper));
/**
 * Rive class extending the FileAsset that exposes a `setFont()` API with a
 * decoded Font (via the `decodeFont()` API) to set a new Font on the Rive FileAsset
 */
var FontAssetWrapper = /** @class */ (function (_super) {
    __extends(FontAssetWrapper, _super);
    function FontAssetWrapper() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    FontAssetWrapper.prototype.setFont = function (font) {
        this._nativeFileAsset.setFont(font.nativeFont);
    };
    return FontAssetWrapper;
}(FileAssetWrapper));
var FakeFinalizationRegistry = /** @class */ (function () {
    function FakeFinalizationRegistry(_) {
    }
    FakeFinalizationRegistry.prototype.register = function (object) {
        object.selfUnref = true;
    };
    FakeFinalizationRegistry.prototype.unregister = function (_) { };
    return FakeFinalizationRegistry;
}());
var MyFinalizationRegistry = typeof FinalizationRegistry !== "undefined"
    ? FinalizationRegistry
    : FakeFinalizationRegistry;
var finalizationRegistry = new MyFinalizationRegistry(function (ob) {
    ob === null || ob === void 0 ? void 0 : ob.unref();
});
var createFinalization = function (target, finalizable) {
    var finalizer = new ObjectFinalizer(finalizable);
    finalizationRegistry.register(target, finalizer);
};



/***/ }),
/* 23 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RiveFont: () => (/* binding */ RiveFont)
/* harmony export */ });
/* harmony import */ var _runtimeLoader__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);

// Class to manage fallback fonts for Rive.
var RiveFont = /** @class */ (function () {
    // Class is never instantiated
    function RiveFont() {
    }
    /**
     * Set a callback to dynamically set a list of fallback fonts based on the missing glyph and/or style of the default font.
     * Set null to clear the callback.
     * @param fontCallback Callback to set a list of fallback fonts.
     */
    RiveFont.setFallbackFontCallback = function (fontCallback) {
        RiveFont._fallbackFontCallback = fontCallback !== null && fontCallback !== void 0 ? fontCallback : null;
        RiveFont._wireFallbackProc();
    };
    /**
     * Set the preferred languages (BCP 47 tags, most preferred first) that text
     * without a `language` of its own shapes and falls back with, like
     * `navigator.languages` is for a page. Pass nothing to follow
     * `navigator.languages`, which is also what happens until this is called,
     * including when the browser's languages change.
     * @param languages The languages to use, or nothing for the browser's.
     */
    RiveFont.setSystemLanguages = function (languages) {
        _runtimeLoader__WEBPACK_IMPORTED_MODULE_0__.RuntimeLoader.setSystemLanguages(languages !== null && languages !== void 0 ? languages : null);
    };
    // Get the pointer value to the Embind Font object from FontWrapper
    RiveFont._fontToPtr = function (fontWrapper) {
        var _a;
        if (fontWrapper == null)
            return null;
        var embindFont = fontWrapper.nativeFont;
        var ptr = (_a = embindFont === null || embindFont === void 0 ? void 0 : embindFont.ptr) === null || _a === void 0 ? void 0 : _a.call(embindFont);
        return ptr !== null && ptr !== void 0 ? ptr : null;
    };
    RiveFont._getFallbackPtr = function (fonts, index) {
        if (index < 0 || index >= fonts.length)
            return null;
        return RiveFont._fontToPtr(fonts[index]);
    };
    // Create the callback Rive expects to use for fallback fonts (regardless if set via a user-supplied static list, or callback)
    // 1. Ensure WASM is ready
    // 2. Bias for checking user callback over static list of fonts and pass it down to Rive to store as reference
    //    - When calling the user callback, check if we have any fonts left to check, and if not, return null to indicate there are no more fallbacks to try.
    //    - If the user callback returns an array of fonts, pass the pointer value to Rive of the font to try
    // 3. If no callback is provided, or the callback returns null, try the static list of fonts if they set any
    // 4. If no fallback method is set, return null.
    RiveFont._wireFallbackProc = function () {
        _runtimeLoader__WEBPACK_IMPORTED_MODULE_0__.RuntimeLoader.getInstance(function (rive) {
            var cb = RiveFont._fallbackFontCallback;
            if (cb) {
                rive.setFallbackFontCallback((function (missingGlyph, fallbackFontIndex, weight, languages) {
                    var fontsReturned = cb(missingGlyph, weight, languages !== null && languages !== void 0 ? languages : []);
                    if (fontsReturned) {
                        if (Array.isArray(fontsReturned)) {
                            return RiveFont._getFallbackPtr(fontsReturned, fallbackFontIndex);
                        }
                        // If the user callback only returns a single font, provide it to Rive the first time, otherwise if Rive
                        // calls back a second time, return null to indicate there are no more fallbacks to try.
                        return fallbackFontIndex === 0 ? RiveFont._fontToPtr(fontsReturned) : null;
                    }
                    return null;
                }));
            }
            else {
                rive.setFallbackFontCallback(null);
            }
        });
    };
    RiveFont._fallbackFontCallback = null;
    return RiveFont;
}());



/***/ })
/******/ 	]);
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Alignment: () => (/* binding */ Alignment),
/* harmony export */   DataEnum: () => (/* binding */ DataEnum),
/* harmony export */   DataType: () => (/* binding */ DataType),
/* harmony export */   DeprecationKeys: () => (/* binding */ DeprecationKeys),
/* harmony export */   DrawOptimizationOptions: () => (/* binding */ DrawOptimizationOptions),
/* harmony export */   EventType: () => (/* binding */ EventType),
/* harmony export */   Fit: () => (/* binding */ Fit),
/* harmony export */   Layout: () => (/* binding */ Layout),
/* harmony export */   LoopType: () => (/* binding */ LoopType),
/* harmony export */   Rive: () => (/* binding */ Rive),
/* harmony export */   RiveEventType: () => (/* binding */ RiveEventType),
/* harmony export */   RiveFile: () => (/* binding */ RiveFile),
/* harmony export */   RiveFont: () => (/* reexport safe */ _utils__WEBPACK_IMPORTED_MODULE_3__.RiveFont),
/* harmony export */   RuntimeLoader: () => (/* reexport safe */ _runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.RuntimeLoader),
/* harmony export */   SemanticMode: () => (/* reexport safe */ _semantics__WEBPACK_IMPORTED_MODULE_2__.SemanticMode),
/* harmony export */   StateMachineInput: () => (/* binding */ StateMachineInput),
/* harmony export */   StateMachineInputType: () => (/* binding */ StateMachineInputType),
/* harmony export */   Testing: () => (/* binding */ Testing),
/* harmony export */   ViewModel: () => (/* binding */ ViewModel),
/* harmony export */   ViewModelInstance: () => (/* binding */ ViewModelInstance),
/* harmony export */   ViewModelInstanceArtboard: () => (/* binding */ ViewModelInstanceArtboard),
/* harmony export */   ViewModelInstanceAssetFont: () => (/* binding */ ViewModelInstanceAssetFont),
/* harmony export */   ViewModelInstanceAssetImage: () => (/* binding */ ViewModelInstanceAssetImage),
/* harmony export */   ViewModelInstanceBoolean: () => (/* binding */ ViewModelInstanceBoolean),
/* harmony export */   ViewModelInstanceColor: () => (/* binding */ ViewModelInstanceColor),
/* harmony export */   ViewModelInstanceEnum: () => (/* binding */ ViewModelInstanceEnum),
/* harmony export */   ViewModelInstanceList: () => (/* binding */ ViewModelInstanceList),
/* harmony export */   ViewModelInstanceNumber: () => (/* binding */ ViewModelInstanceNumber),
/* harmony export */   ViewModelInstanceString: () => (/* binding */ ViewModelInstanceString),
/* harmony export */   ViewModelInstanceTrigger: () => (/* binding */ ViewModelInstanceTrigger),
/* harmony export */   ViewModelInstanceValue: () => (/* binding */ ViewModelInstanceValue),
/* harmony export */   decodeAudio: () => (/* binding */ decodeAudio),
/* harmony export */   decodeFont: () => (/* binding */ decodeFont),
/* harmony export */   decodeImage: () => (/* binding */ decodeImage)
/* harmony export */ });
/* harmony import */ var _animation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1);
/* harmony import */ var _runtimeLoader__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(3);
/* harmony import */ var _semantics__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(13);
var __extends = (undefined && undefined.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __assign = (undefined && undefined.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (undefined && undefined.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};




var RiveError = /** @class */ (function (_super) {
    __extends(RiveError, _super);
    function RiveError() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.isHandledError = true;
        return _this;
    }
    return RiveError;
}(Error));


// #regions helpers
var resolveErrorMessage = function (error) {
    return error && error.isHandledError
        ? error.message
        : "Problem loading file; may be corrupt!";
};
// #region layout
// Fit options for the canvas
var Fit;
(function (Fit) {
    Fit["Cover"] = "cover";
    Fit["Contain"] = "contain";
    Fit["Fill"] = "fill";
    Fit["FitWidth"] = "fitWidth";
    Fit["FitHeight"] = "fitHeight";
    Fit["None"] = "none";
    Fit["ScaleDown"] = "scaleDown";
    Fit["Layout"] = "layout";
})(Fit || (Fit = {}));
// Alignment options for the canvas
var Alignment;
(function (Alignment) {
    Alignment["Center"] = "center";
    Alignment["TopLeft"] = "topLeft";
    Alignment["TopCenter"] = "topCenter";
    Alignment["TopRight"] = "topRight";
    Alignment["CenterLeft"] = "centerLeft";
    Alignment["CenterRight"] = "centerRight";
    Alignment["BottomLeft"] = "bottomLeft";
    Alignment["BottomCenter"] = "bottomCenter";
    Alignment["BottomRight"] = "bottomRight";
})(Alignment || (Alignment = {}));
// Drawing optimization options
var DrawOptimizationOptions;
(function (DrawOptimizationOptions) {
    DrawOptimizationOptions["AlwaysDraw"] = "alwaysDraw";
    DrawOptimizationOptions["DrawOnChanged"] = "drawOnChanged";
})(DrawOptimizationOptions || (DrawOptimizationOptions = {}));
// Alignment options for Rive animations in a HTML canvas
var Layout = /** @class */ (function () {
    function Layout(params) {
        var _a, _b, _c, _d, _e, _f, _g;
        this.fit = (_a = params === null || params === void 0 ? void 0 : params.fit) !== null && _a !== void 0 ? _a : Fit.Contain;
        this.alignment = (_b = params === null || params === void 0 ? void 0 : params.alignment) !== null && _b !== void 0 ? _b : Alignment.Center;
        this.layoutScaleFactor = (_c = params === null || params === void 0 ? void 0 : params.layoutScaleFactor) !== null && _c !== void 0 ? _c : 1;
        this.minX = (_d = params === null || params === void 0 ? void 0 : params.minX) !== null && _d !== void 0 ? _d : 0;
        this.minY = (_e = params === null || params === void 0 ? void 0 : params.minY) !== null && _e !== void 0 ? _e : 0;
        this.maxX = (_f = params === null || params === void 0 ? void 0 : params.maxX) !== null && _f !== void 0 ? _f : 0;
        this.maxY = (_g = params === null || params === void 0 ? void 0 : params.maxY) !== null && _g !== void 0 ? _g : 0;
    }
    // Alternative constructor to build a Layout from an interface/object
    Layout.new = function (_a) {
        var fit = _a.fit, alignment = _a.alignment, minX = _a.minX, minY = _a.minY, maxX = _a.maxX, maxY = _a.maxY;
        warnOnce(DeprecationKeys.legacyConstructors, "This function is deprecated: please use `new Layout({})` instead");
        return new Layout({ fit: fit, alignment: alignment, minX: minX, minY: minY, maxX: maxX, maxY: maxY });
    };
    /**
     * Makes a copy of the layout, replacing any specified parameters
     */
    Layout.prototype.copyWith = function (_a) {
        var fit = _a.fit, alignment = _a.alignment, layoutScaleFactor = _a.layoutScaleFactor, minX = _a.minX, minY = _a.minY, maxX = _a.maxX, maxY = _a.maxY;
        return new Layout({
            fit: fit !== null && fit !== void 0 ? fit : this.fit,
            alignment: alignment !== null && alignment !== void 0 ? alignment : this.alignment,
            layoutScaleFactor: layoutScaleFactor !== null && layoutScaleFactor !== void 0 ? layoutScaleFactor : this.layoutScaleFactor,
            minX: minX !== null && minX !== void 0 ? minX : this.minX,
            minY: minY !== null && minY !== void 0 ? minY : this.minY,
            maxX: maxX !== null && maxX !== void 0 ? maxX : this.maxX,
            maxY: maxY !== null && maxY !== void 0 ? maxY : this.maxY,
        });
    };
    // Returns fit for the Wasm runtime format
    Layout.prototype.runtimeFit = function (rive) {
        if (this.cachedRuntimeFit)
            return this.cachedRuntimeFit;
        var fit;
        if (this.fit === Fit.Cover)
            fit = rive.Fit.cover;
        else if (this.fit === Fit.Contain)
            fit = rive.Fit.contain;
        else if (this.fit === Fit.Fill)
            fit = rive.Fit.fill;
        else if (this.fit === Fit.FitWidth)
            fit = rive.Fit.fitWidth;
        else if (this.fit === Fit.FitHeight)
            fit = rive.Fit.fitHeight;
        else if (this.fit === Fit.ScaleDown)
            fit = rive.Fit.scaleDown;
        else if (this.fit === Fit.Layout)
            fit = rive.Fit.layout;
        else
            fit = rive.Fit.none;
        this.cachedRuntimeFit = fit;
        return fit;
    };
    // Returns alignment for the Wasm runtime format
    Layout.prototype.runtimeAlignment = function (rive) {
        if (this.cachedRuntimeAlignment)
            return this.cachedRuntimeAlignment;
        var alignment;
        if (this.alignment === Alignment.TopLeft)
            alignment = rive.Alignment.topLeft;
        else if (this.alignment === Alignment.TopCenter)
            alignment = rive.Alignment.topCenter;
        else if (this.alignment === Alignment.TopRight)
            alignment = rive.Alignment.topRight;
        else if (this.alignment === Alignment.CenterLeft)
            alignment = rive.Alignment.centerLeft;
        else if (this.alignment === Alignment.CenterRight)
            alignment = rive.Alignment.centerRight;
        else if (this.alignment === Alignment.BottomLeft)
            alignment = rive.Alignment.bottomLeft;
        else if (this.alignment === Alignment.BottomCenter)
            alignment = rive.Alignment.bottomCenter;
        else if (this.alignment === Alignment.BottomRight)
            alignment = rive.Alignment.bottomRight;
        else
            alignment = rive.Alignment.center;
        this.cachedRuntimeAlignment = alignment;
        return alignment;
    };
    return Layout;
}());

// #endregion
// #region runtime

// #endregion
// #region state machines
/**
 * @deprecated State machine inputs are deprecated and will be removed in a
 * future major version: please use data binding properties instead. See
 * {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}
 * for how to migrate.
 */
var StateMachineInputType;
(function (StateMachineInputType) {
    StateMachineInputType[StateMachineInputType["Number"] = 56] = "Number";
    StateMachineInputType[StateMachineInputType["Trigger"] = 58] = "Trigger";
    StateMachineInputType[StateMachineInputType["Boolean"] = 59] = "Boolean";
})(StateMachineInputType || (StateMachineInputType = {}));
/**
 * An input for a state machine
 * @deprecated State machine inputs are deprecated and will be removed in a
 * future major version: please use data binding properties instead. See
 * {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}
 * for how to migrate.
 */
var StateMachineInput = /** @class */ (function () {
    function StateMachineInput(type, runtimeInput, onChange) {
        this.type = type;
        this.runtimeInput = runtimeInput;
        this.onChange = onChange;
    }
    Object.defineProperty(StateMachineInput.prototype, "name", {
        /**
         * Returns the name of the input
         */
        get: function () {
            return this.runtimeInput.name;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(StateMachineInput.prototype, "value", {
        /**
         * Returns the current value of the input
         */
        get: function () {
            return this.runtimeInput.value;
        },
        /**
         * Sets the value of the input
         */
        set: function (value) {
            var _a;
            this.runtimeInput.value = value;
            (_a = this.onChange) === null || _a === void 0 ? void 0 : _a.call(this);
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Fires a trigger; does nothing on Number or Boolean input types
     */
    StateMachineInput.prototype.fire = function () {
        var _a;
        if (this.type === StateMachineInputType.Trigger) {
            this.runtimeInput.fire();
            (_a = this.onChange) === null || _a === void 0 ? void 0 : _a.call(this);
        }
    };
    /**
     * Deletes the input
     */
    StateMachineInput.prototype.delete = function () {
        this.runtimeInput = null;
    };
    return StateMachineInput;
}());

/**
 * @deprecated Subscribing to Rive Events at runtime is deprecated and will be removed in a future major
 * version: please use data binding instead. See
 * {@link https://rive.app/docs/runtimes/web/rive-events} for how to migrate.
 */
var RiveEventType;
(function (RiveEventType) {
    RiveEventType[RiveEventType["General"] = 128] = "General";
    RiveEventType[RiveEventType["OpenUrl"] = 131] = "OpenUrl";
})(RiveEventType || (RiveEventType = {}));
var BaseArtboard = /** @class */ (function () {
    function BaseArtboard(_isBindableArtboard) {
        this.isBindableArtboard = false;
        this.isBindableArtboard = _isBindableArtboard;
    }
    return BaseArtboard;
}());
var Artboard = /** @class */ (function (_super) {
    __extends(Artboard, _super);
    function Artboard(artboard, _file) {
        var _this = _super.call(this, false) || this;
        _this.nativeArtboard = artboard;
        _this.file = _file;
        return _this;
    }
    return Artboard;
}(BaseArtboard));
var BindableArtboard = /** @class */ (function (_super) {
    __extends(BindableArtboard, _super);
    function BindableArtboard(artboard) {
        var _this = _super.call(this, true) || this;
        _this.selfUnref = false;
        _this.nativeArtboard = artboard;
        return _this;
    }
    Object.defineProperty(BindableArtboard.prototype, "viewModel", {
        set: function (value) {
            this.nativeViewModel = value.nativeInstance;
        },
        enumerable: false,
        configurable: true
    });
    BindableArtboard.prototype.destroy = function () {
        var _a;
        if (this.selfUnref) {
            this.nativeArtboard.unref();
            (_a = this.nativeViewModel) === null || _a === void 0 ? void 0 : _a.unref();
        }
    };
    return BindableArtboard;
}(BaseArtboard));
var StateMachine = /** @class */ (function () {
    /**
     * @constructor
     * @param stateMachine runtime state machine object
     * @param instance runtime state machine instance object
     */
    function StateMachine(stateMachine, runtime, playing, artboard, onInputChange) {
        this.stateMachine = stateMachine;
        this.playing = playing;
        this.artboard = artboard;
        this.onInputChange = onInputChange;
        /**
         * Caches the inputs from the runtime
         */
        this.inputs = [];
        this.instance = new runtime.StateMachineInstance(stateMachine, artboard);
        this.initInputs(runtime);
    }
    Object.defineProperty(StateMachine.prototype, "hasFocusNodes", {
        /**
         * Whether this state machine has focus nodes
         */
        get: function () {
            return this.instance.hasFocusNodes();
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(StateMachine.prototype, "name", {
        get: function () {
            return this.stateMachine.name;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(StateMachine.prototype, "statesChanged", {
        /**
         * Returns a list of state names that have changed on this frame
         */
        get: function () {
            var names = [];
            for (var i = 0; i < this.instance.stateChangedCount(); i++) {
                names.push(this.instance.stateChangedNameByIndex(i));
            }
            return names;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Advances the state machine instance by a given time.
     * @param time - the time to advance the animation by in seconds
     */
    StateMachine.prototype.advance = function (time) {
        this.instance.advance(time);
    };
    /**
     * Advances the state machine instance by a given time and apply changes to artboard.
     * @param time - the time to advance the animation by in seconds
     * @returns false once the state machine has nothing left to animate
     */
    StateMachine.prototype.advanceAndApply = function (time) {
        return this.instance.advanceAndApply(time);
    };
    /**
     * Enables semantic tree tracking for this state machine instance.
     */
    StateMachine.prototype.enableSemantics = function () {
        this.instance.enableSemantics();
    };
    /**
     * Returns the incremental semantic diff since the last call, or null
     * if semantics is not enabled or nothing changed.
     */
    StateMachine.prototype.drainSemanticsDiff = function () {
        return this.instance.drainSemanticsDiff();
    };
    /**
     * Fire a semantic action (tap, increase, decrease) on a node.
     * @param nodeId - The semantic node ID to target
     * @param actionType - 0 = tap, 1 = increase, 2 = decrease
     */
    StateMachine.prototype.fireSemanticAction = function (nodeId, actionType) {
        var _a;
        (_a = this.onInputChange) === null || _a === void 0 ? void 0 : _a.call(this);
        this.instance.fireSemanticAction(nodeId, actionType);
    };
    /**
     * When tools that enable accessible experiences traverse elements with focus,
     * we should call this method to focus the semantic node. It will also trigger
     * focus on any Focus listeners for this node
     * @param nodeId ID of the Semantic Node to focus
     * @returns boolean - True if focus was set, false otherwise
     */
    StateMachine.prototype.focusSemanticNode = function (nodeId) {
        var _a;
        (_a = this.onInputChange) === null || _a === void 0 ? void 0 : _a.call(this);
        return this.instance.focusSemanticNode(nodeId);
    };
    /**
     * Returns the number of events reported from the last advance call
     * @returns Number of events reported
     */
    StateMachine.prototype.reportedEventCount = function () {
        return this.instance.reportedEventCount();
    };
    /**
     * Returns a RiveEvent object emitted from the last advance call at the given index
     * of a list of potentially multiple events. If an event at the index is not found,
     * undefined is returned.
     * @param i index of the event reported in a list of potentially multiple events
     * @returns RiveEvent or extended RiveEvent object returned, or undefined
     */
    StateMachine.prototype.reportedEventAt = function (i) {
        return this.instance.reportedEventAt(i);
    };
    /**
     * Fetches references to the state machine's inputs and caches them
     * @param runtime an instance of the runtime; needed for the SMIInput types
     */
    StateMachine.prototype.initInputs = function (runtime) {
        // Fetch the inputs from the runtime if we don't have them
        for (var i = 0; i < this.instance.inputCount(); i++) {
            var input = this.instance.input(i);
            this.inputs.push(this.mapRuntimeInput(input, runtime));
        }
    };
    /**
     * Maps a runtime input to it's appropriate type
     * @param input
     */
    StateMachine.prototype.mapRuntimeInput = function (input, runtime) {
        if (input.type === runtime.SMIInput.bool) {
            return new StateMachineInput(StateMachineInputType.Boolean, input.asBool(), this.onInputChange);
        }
        else if (input.type === runtime.SMIInput.number) {
            return new StateMachineInput(StateMachineInputType.Number, input.asNumber(), this.onInputChange);
        }
        else if (input.type === runtime.SMIInput.trigger) {
            return new StateMachineInput(StateMachineInputType.Trigger, input.asTrigger(), this.onInputChange);
        }
    };
    /**
     * Deletes the backing Wasm state machine instance; once this is called, this
     * state machine is no more.
     */
    StateMachine.prototype.cleanup = function () {
        this.inputs.forEach(function (input) {
            input.delete();
        });
        this.inputs.length = 0;
        this.instance.delete();
    };
    StateMachine.prototype.bindViewModelInstance = function (viewModelInstance) {
        if (viewModelInstance.runtimeInstance != null) {
            this.instance.bindViewModelInstance(viewModelInstance.runtimeInstance);
        }
    };
    /**
     * Get metadata about the state of focus if applicable for this state machine.
     * @returns FocusState - { hasFocus: boolean, expectsKeyboardInput: boolean, expectsTextInput: boolean }
     */
    StateMachine.prototype.focusState = function () {
        return this.instance.focusState();
    };
    /**
     * Clear focus from the Rive focus node tree.
     */
    StateMachine.prototype.clearFocus = function () {
        var _a;
        (_a = this.onInputChange) === null || _a === void 0 ? void 0 : _a.call(this);
        this.instance.clearFocus();
    };
    return StateMachine;
}());
// #endregion
// #region animator
/**
 * Manages animation
 */
var Animator = /** @class */ (function () {
    /**
     * Constructs a new animator
     * @constructor
     * @param runtime Rive runtime; needed to instance animations & state machines
     * @param artboard the artboard that holds all animations and state machines
     * @param animations optional list of animations
     * @param stateMachines optional list of state machines
     */
    function Animator(runtime, artboard, eventManager, animations, stateMachines) {
        if (animations === void 0) { animations = []; }
        if (stateMachines === void 0) { stateMachines = []; }
        this.runtime = runtime;
        this.artboard = artboard;
        this.eventManager = eventManager;
        this.animations = animations;
        this.stateMachines = stateMachines;
    }
    /**
     * Adds animations and state machines by their names. If names are shared
     * between animations & state machines, then the first one found will be
     * created. Best not to use the same names for these in your Rive file.
     * @param animatable the name(s) of animations and state machines to add
     * @returns a list of names of the playing animations and state machines
     */
    Animator.prototype.add = function (animatables, playing, fireEvent, semanticsActive) {
        if (fireEvent === void 0) { fireEvent = true; }
        if (semanticsActive === void 0) { semanticsActive = false; }
        animatables = mapToStringArray(animatables);
        // If animatables is empty, play or pause everything
        if (animatables.length === 0) {
            this.animations.forEach(function (a) { return (a.playing = playing); });
            this.stateMachines.forEach(function (m) { return (m.playing = playing); });
        }
        else {
            // Play/pause already instanced items, or create new instances
            var instancedAnimationNames = this.animations.map(function (a) { return a.name; });
            var instancedMachineNames = this.stateMachines.map(function (m) { return m.name; });
            for (var i = 0; i < animatables.length; i++) {
                var aIndex = instancedAnimationNames.indexOf(animatables[i]);
                var mIndex = instancedMachineNames.indexOf(animatables[i]);
                if (aIndex >= 0 || mIndex >= 0) {
                    if (aIndex >= 0) {
                        // Animation is instanced, play/pause it
                        this.animations[aIndex].playing = playing;
                    }
                    else {
                        // State machine is instanced, play/pause it
                        this.stateMachines[mIndex].playing = playing;
                    }
                }
                else {
                    // Try to create a new animation instance
                    var anim = this.artboard.animationByName(animatables[i]);
                    if (anim) {
                        var newAnimation = new _animation__WEBPACK_IMPORTED_MODULE_0__.Animation(anim, this.artboard, this.runtime, playing);
                        // Display the first frame of the specified animation
                        newAnimation.advance(0);
                        newAnimation.apply(1.0);
                        this.animations.push(newAnimation);
                    }
                    else {
                        // Try to create a new state machine instance
                        var sm = this.artboard.stateMachineByName(animatables[i]);
                        if (sm) {
                            var newStateMachine = new StateMachine(sm, this.runtime, playing, this.artboard, this.onInputChange);
                            if (semanticsActive) {
                                newStateMachine.enableSemantics();
                            }
                            this.stateMachines.push(newStateMachine);
                        }
                    }
                }
            }
        }
        // Fire play/paused events for animations
        if (fireEvent) {
            if (playing) {
                this.eventManager.fire({
                    type: EventType.Play,
                    data: this.playing,
                });
            }
            else {
                this.eventManager.fire({
                    type: EventType.Pause,
                    data: this.paused,
                });
            }
        }
        return playing ? this.playing : this.paused;
    };
    /**
     * Adds linear animations by their names.
     * @param animatables the name(s) of animations to add
     * @param playing whether animations should play on instantiation
     */
    Animator.prototype.initLinearAnimations = function (animatables, playing, isFallingBackFromStateMachines) {
        if (isFallingBackFromStateMachines === void 0) { isFallingBackFromStateMachines = false; }
        // Play/pause already instanced items, or create new instances
        // This validation is kept to maintain compatibility with current behavior.
        // But given that it this is called during artboard initialization
        // it should probably be safe to remove.
        var instancedAnimationNames = this.animations.map(function (a) { return a.name; });
        for (var i = 0; i < animatables.length; i++) {
            var aIndex = instancedAnimationNames.indexOf(animatables[i]);
            if (aIndex >= 0) {
                this.animations[aIndex].playing = playing;
            }
            else {
                // Try to create a new animation instance
                var anim = this.artboard.animationByName(animatables[i]);
                if (anim) {
                    var newAnimation = new _animation__WEBPACK_IMPORTED_MODULE_0__.Animation(anim, this.artboard, this.runtime, playing);
                    // Display the first frame of the specified animation
                    newAnimation.advance(0);
                    newAnimation.apply(1.0);
                    this.animations.push(newAnimation);
                }
                else if (isFallingBackFromStateMachines) { // Throw LoadError if we cannot load the state machine name at all
                    var smInitializationMessage = "State Machine with name ".concat(animatables[i], " not found");
                    throw new RiveError(smInitializationMessage);
                }
                else {
                    console.error("Animation with name ".concat(animatables[i], " not found."));
                }
            }
        }
    };
    /**
     * Adds state machines by their names.
     * @param animatables the name(s) of state machines to add
     * @param playing whether state machines should play on instantiation
     */
    Animator.prototype.initStateMachines = function (animatables, playing, semanticsActive) {
        // Play/pause already instanced items, or create new instances
        // This validation is kept to maintain compatibility with current behavior.
        // But given that it this is called during artboard initialization
        // it should probably be safe to remove.
        var instancedStateMachineNames = this.stateMachines.map(function (a) { return a.name; });
        for (var i = 0; i < animatables.length; i++) {
            var aIndex = instancedStateMachineNames.indexOf(animatables[i]);
            if (aIndex >= 0) {
                this.stateMachines[aIndex].playing = playing;
            }
            else {
                // Try to create a new state machine instance
                var sm = this.artboard.stateMachineByName(animatables[i]);
                if (sm) {
                    var newStateMachine = new StateMachine(sm, this.runtime, playing, this.artboard, this.onInputChange);
                    if (semanticsActive) {
                        newStateMachine.enableSemantics();
                    }
                    this.stateMachines.push(newStateMachine);
                }
                else {
                    console.warn("State Machine with name ".concat(animatables[i], " not found. Falling back to find an animation with the same name."));
                    // TODO: Remove this fallback in next major release as it complicates initialization.
                    // In order to maintain compatibility with current behavior, if a state machine is not found
                    // we look for an animation with the same name
                    this.initLinearAnimations([animatables[i]], playing, true);
                }
            }
        }
    };
    /**
     * Play the named animations/state machines
     * @param animatables the names of the animations/machines to play; plays all if empty
     * @returns a list of the playing items
     */
    Animator.prototype.play = function (animatables) {
        return this.add(animatables, true);
    };
    /**
     * Advance state machines if they are paused after initialization
     */
    Animator.prototype.advanceIfPaused = function () {
        this.stateMachines.forEach(function (sm) {
            if (!sm.playing) {
                sm.advanceAndApply(0);
            }
        });
    };
    /**
     * Pauses named animations and state machines, or everything if nothing is
     * specified
     * @param animatables names of the animations and state machines to pause
     * @returns a list of names of the animations and state machines paused
     */
    Animator.prototype.pause = function (animatables) {
        return this.add(animatables, false);
    };
    /**
     * Set time of named animations
     * @param animations names of the animations to scrub
     * @param value time scrub value, a floating point number to which the playhead is jumped
     * @returns a list of names of the animations that were scrubbed
     */
    Animator.prototype.scrub = function (animatables, value) {
        var forScrubbing = this.animations.filter(function (a) {
            return animatables.includes(a.name);
        });
        forScrubbing.forEach(function (a) { return (a.scrubTo = value); });
        return forScrubbing.map(function (a) { return a.name; });
    };
    Object.defineProperty(Animator.prototype, "playing", {
        /**
         * Returns a list of names of all animations and state machines currently
         * playing
         */
        get: function () {
            return this.animations
                .filter(function (a) { return a.playing; })
                .map(function (a) { return a.name; })
                .concat(this.stateMachines.filter(function (m) { return m.playing; }).map(function (m) { return m.name; }));
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Animator.prototype, "paused", {
        /**
         * Returns a list of names of all animations and state machines currently
         * paused
         */
        get: function () {
            return this.animations
                .filter(function (a) { return !a.playing; })
                .map(function (a) { return a.name; })
                .concat(this.stateMachines.filter(function (m) { return !m.playing; }).map(function (m) { return m.name; }));
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Stops and removes all named animations and state machines
     * @param animatables animations and state machines to remove
     * @returns a list of names of removed items
     */
    Animator.prototype.stop = function (animatables) {
        var _this = this;
        animatables = mapToStringArray(animatables);
        // If nothing's specified, wipe them out, all of them
        var removedNames = [];
        // Stop everything
        if (animatables.length === 0) {
            removedNames = this.animations
                .map(function (a) { return a.name; })
                .concat(this.stateMachines.map(function (m) { return m.name; }));
            // Clean up before emptying the arrays
            this.animations.forEach(function (a) { return a.cleanup(); });
            this.stateMachines.forEach(function (m) { return m.cleanup(); });
            // Empty out the arrays
            this.animations.splice(0, this.animations.length);
            this.stateMachines.splice(0, this.stateMachines.length);
        }
        else {
            // Remove only the named animations/state machines
            var animationsToRemove = this.animations.filter(function (a) {
                return animatables.includes(a.name);
            });
            animationsToRemove.forEach(function (a) {
                a.cleanup();
                _this.animations.splice(_this.animations.indexOf(a), 1);
            });
            var machinesToRemove = this.stateMachines.filter(function (m) {
                return animatables.includes(m.name);
            });
            machinesToRemove.forEach(function (m) {
                m.cleanup();
                _this.stateMachines.splice(_this.stateMachines.indexOf(m), 1);
            });
            removedNames = animationsToRemove
                .map(function (a) { return a.name; })
                .concat(machinesToRemove.map(function (m) { return m.name; }));
        }
        this.eventManager.fire({
            type: EventType.Stop,
            data: removedNames,
        });
        // Return the list of animations removed
        return removedNames;
    };
    Object.defineProperty(Animator.prototype, "isPlaying", {
        /**
         * Returns true if at least one animation is active
         */
        get: function () {
            return (this.animations.reduce(function (acc, curr) { return acc || curr.playing; }, false) ||
                this.stateMachines.reduce(function (acc, curr) { return acc || curr.playing; }, false));
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Animator.prototype, "isPaused", {
        /**
         * Returns true if all animations are paused and there's at least one animation
         */
        get: function () {
            return (!this.isPlaying &&
                (this.animations.length > 0 || this.stateMachines.length > 0));
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Animator.prototype, "isStopped", {
        /**
         * Returns true if there are no playing or paused animations/state machines
         */
        get: function () {
            return this.animations.length === 0 && this.stateMachines.length === 0;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * If there are no animations or state machines, add the first one found
     * @returns the name of the animation or state machine instanced
     */
    Animator.prototype.atLeastOne = function (playing, fireEvent, semanticsActive) {
        if (fireEvent === void 0) { fireEvent = true; }
        if (semanticsActive === void 0) { semanticsActive = false; }
        var instancedName;
        if (this.animations.length === 0 && this.stateMachines.length === 0) {
            if (this.artboard.animationCount() > 0) {
                // Warn only when the v3 default would actually change what plays
                if (this.artboard.stateMachineCount() > 0) {
                    warnOnce(DeprecationKeys.defaultStateMachine, "No `stateMachine` was specified, so the artboard's first linear animation is playing by default. " +
                        "In the next major version, the artboard's state machine will be played by default instead when one exists. " +
                        "Pass the `stateMachine` parameter to adopt that behavior now.");
                }
                // Add the first animation
                this.add([(instancedName = this.artboard.animationByIndex(0).name)], playing, fireEvent);
            }
            else if (this.artboard.stateMachineCount() > 0) {
                // Add the first state machine
                this.add([(instancedName = this.artboard.stateMachineByIndex(0).name)], playing, fireEvent, semanticsActive);
            }
        }
        return instancedName;
    };
    /**
     * Checks if any animations have looped and if so, fire the appropriate event
     */
    Animator.prototype.handleLooping = function () {
        for (var _i = 0, _a = this.animations.filter(function (a) { return a.playing; }); _i < _a.length; _i++) {
            var animation = _a[_i];
            // Emit if the animation looped
            if (animation.loopValue === 0 && animation.loopCount) {
                animation.loopCount = 0;
                // This is a one-shot; if it has ended, delete the instance
                this.stop(animation.name);
            }
            else if (animation.loopValue === 1 && animation.loopCount) {
                this.eventManager.fire({
                    type: EventType.Loop,
                    data: { animation: animation.name, type: LoopType.Loop },
                });
                animation.loopCount = 0;
            }
            // Wasm indicates a loop at each time the animation
            // changes direction, so a full loop/lap occurs every
            // two loop counts
            else if (animation.loopValue === 2 && animation.loopCount > 1) {
                this.eventManager.fire({
                    type: EventType.Loop,
                    data: { animation: animation.name, type: LoopType.PingPong },
                });
                animation.loopCount = 0;
            }
        }
    };
    /**
     * Checks if states have changed in state machines and fires a statechange
     * event
     */
    Animator.prototype.handleStateChanges = function () {
        var statesChanged = [];
        for (var _i = 0, _a = this.stateMachines.filter(function (sm) { return sm.playing; }); _i < _a.length; _i++) {
            var stateMachine = _a[_i];
            statesChanged.push.apply(statesChanged, stateMachine.statesChanged);
        }
        if (statesChanged.length > 0) {
            this.eventManager.fire({
                type: EventType.StateChange,
                data: statesChanged,
            });
        }
    };
    Animator.prototype.handleAdvancing = function (time) {
        this.eventManager.fire({
            type: EventType.Advance,
            data: time,
        });
    };
    return Animator;
}());
// #endregion
// #region events
/**
 * Supported event types triggered in Rive
 */
var EventType;
(function (EventType) {
    EventType["Load"] = "load";
    EventType["LoadError"] = "loaderror";
    EventType["Play"] = "play";
    EventType["Pause"] = "pause";
    EventType["Stop"] = "stop";
    /**
     * @deprecated Loop events are deprecated and will be removed in a future
     * major version: they are only reported for linear animation playback, which
     * is deprecated. Use a state machine to control playback and data binding to
     * react to changes instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide} for how
     * to migrate.
     */
    EventType["Loop"] = "loop";
    EventType["Draw"] = "draw";
    EventType["Advance"] = "advance";
    /**
     * @deprecated Subscribing to state change events at runtime is deprecated
     * and will be removed in a future major version: use data binding (view model
     * property observers) or state machine actions to react to changes from your
     * graphic instead. See
     * {@link https://rive.app/docs/editor/state-machine/states#actions} for more details.
     */
    EventType["StateChange"] = "statechange";
    /**
     * @deprecated Subscribing to Rive Events at runtime is deprecated and will be removed in a future
     * major version: please use data binding instead. See
     * {@link https://rive.app/docs/runtimes/web/rive-events} for how to migrate.
     */
    EventType["RiveEvent"] = "riveevent";
    EventType["AudioStatusChange"] = "audiostatuschange";
})(EventType || (EventType = {}));
var riveEventsDeprecationWarning = "Subscribing to Rive Events at runtime is deprecated and will be removed in a future major version: " +
    "please use data binding instead. See " +
    "https://rive.app/docs/runtimes/web/rive-events for how to migrate.";
var stateMachineInputsDeprecationWarning = "State machine inputs are deprecated and will be removed in a future major version: " +
    "please use data binding properties instead. See " +
    "https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs for how to migrate.";
var textRunsDeprecationWarning = "Text run APIs are deprecated and will be removed in a future major version: " +
    "please use data binding instead. See " +
    "https://rive.app/docs/editor/data-binding/migration-guide#updating-text-runs-at-runtime for how to migrate.";
var loopEventsDeprecationWarning = "Loop events are deprecated and will be removed in a future major version: " +
    "they are only reported for linear animation playback, which is deprecated. " +
    "Use a state machine to control playback and data binding to react to changes instead. See " +
    "https://rive.app/docs/editor/data-binding/migration-guide for how to migrate.";
var stateChangeEventsDeprecationWarning = "Subscribing to state change events at runtime is deprecated and will be removed in a future major version: " +
    "use data binding (view model property observers) or state machine actions to react to " +
    "changes from your graphic instead. See " +
    "https://rive.app/docs/editor/state-machine/states#actions for how to migrate.";
/**
 * The deprecations this runtime warns about. Each warning prints its own id, so
 * the value can be copied straight out of the console into
 * {@link Rive.suppressDeprecationWarnings}.
 */
var DeprecationKeys = {
    animationNames: "animation-names",
    animationsParam: "animations-param",
    defaultStateMachine: "default-state-machine",
    legacyConstructors: "legacy-constructors",
    legacyUnsubscribe: "legacy-unsubscribe",
    loopEvents: "loop-events",
    namesArray: "names-array",
    riveEvents: "rive-events",
    scrub: "scrub",
    stateChangeEvents: "state-change-events",
    stateMachineInputs: "state-machine-inputs",
    stateMachinesParam: "state-machines-param",
    textRuns: "text-runs",
};
// Derived from `DeprecationKeys`
var deprecationIds = new Set(Object.keys(DeprecationKeys).map(function (name) { return DeprecationKeys[name]; }));
// Deprecations that a consumer has opted out of. Kept at module scope so
// `warnOnce` can read it without referencing the `Rive` class
var suppressedDeprecations = new Set();
/** @internal Backing store for `Rive.suppressDeprecationWarnings`. */
var setSuppressedDeprecations = function (ids) {
    suppressedDeprecations.clear();
    if (!Array.isArray(ids)) {
        console.warn("[Rive] `suppressDeprecationWarnings` expects an array of deprecation ids, " +
            "received ".concat(typeof ids, ". Nothing was suppressed."));
        return;
    }
    for (var _i = 0, ids_1 = ids; _i < ids_1.length; _i++) {
        var id = ids_1[_i];
        if (deprecationIds.has(id)) {
            suppressedDeprecations.add(id);
        }
    }
};
// Deprecation warnings already emitted; each is logged at most once per page
// session to avoid flooding the console when many instances are created.
var emittedWarnings = new Set();
/**
 * Logs a deprecation warning at most once per page session, unless its id has
 * been passed to `Rive.suppressDeprecationWarnings`.
 */
var warnOnce = function (id, message) {
    if (suppressedDeprecations.has(id)) {
        return;
    }
    var key = "".concat(id, ":").concat(message);
    if (emittedWarnings.has(key)) {
        return;
    }
    emittedWarnings.add(key);
    console.warn("[Rive: ".concat(id, "] ").concat(message, "\n") +
        "To suppress this warning, set Rive.suppressDeprecationWarnings = [\"".concat(id, "\"]"));
};
/**
 * Warns that a playback-control method received an array of names; the next
 * major version restricts these parameters to a single string, since playing
 * multiple animations or state machines at once will not be supported.
 */
var warnIfNamesArray = function (names, methodName) {
    if (Array.isArray(names)) {
        warnOnce(DeprecationKeys.namesArray, "Passing an array of names to `".concat(methodName, "()` is deprecated: in the next major version this parameter will be a single string, and playing multiple animations or state machines at once will not be supported."));
    }
};
/**
 * Warns that a playback-control method received linear animation names;
 * name-based control remains supported for state machines only, so
 * user-specified linear animation names are going away in a future major
 * version.
 */
var warnDeprecatedAnimationNames = function (methodName) {
    warnOnce(DeprecationKeys.animationNames, "Passing linear animation names to `".concat(methodName, "()` is deprecated and will be removed in a future major version: ") +
        "Pass a single state machine name to control playback instead.");
};
/**
 * Looping types: one-shot, loop, and ping-pong
 * @deprecated Loop events are deprecated and will be removed in a future major
 * version: they are only reported for linear animation playback, which is
 * deprecated. Use a state machine to control playback and data binding to
 * react to changes instead.
 */
var LoopType;
(function (LoopType) {
    LoopType["OneShot"] = "oneshot";
    LoopType["Loop"] = "loop";
    LoopType["PingPong"] = "pingpong";
})(LoopType || (LoopType = {}));
// Manages Rive events and listeners
var EventManager = /** @class */ (function () {
    function EventManager(listeners) {
        if (listeners === void 0) { listeners = []; }
        this.listeners = listeners;
    }
    // Gets listeners of specified type
    EventManager.prototype.getListeners = function (type) {
        return this.listeners.filter(function (e) { return e.type === type; });
    };
    // Adds a listener
    EventManager.prototype.add = function (listener) {
        if (!this.listeners.includes(listener)) {
            this.listeners.push(listener);
        }
    };
    /**
     * Removes a listener
     * @param listener the listener with the callback to be removed
     */
    EventManager.prototype.remove = function (listener) {
        // We can't simply look for the listener as it'll be a different instance to
        // one originally subscribed. Find all the listeners of the right type and
        // then check their callbacks which should match.
        for (var i = 0; i < this.listeners.length; i++) {
            var currentListener = this.listeners[i];
            if (currentListener.type === listener.type) {
                if (currentListener.callback === listener.callback) {
                    this.listeners.splice(i, 1);
                    break;
                }
            }
        }
    };
    /**
     * Clears all listeners of specified type, or every listener if no type is
     * specified
     * @param type the type of listeners to clear, or all listeners if not
     * specified
     */
    EventManager.prototype.removeAll = function (type) {
        var _this = this;
        if (!type) {
            this.listeners.splice(0, this.listeners.length);
        }
        else {
            this.listeners
                .filter(function (l) { return l.type === type; })
                .forEach(function (l) { return _this.remove(l); });
        }
    };
    // Fires an event
    EventManager.prototype.fire = function (event) {
        var eventListeners = this.getListeners(event.type);
        eventListeners.forEach(function (listener) { return listener.callback(event); });
    };
    return EventManager;
}());
// Manages a queue of tasks
var TaskQueueManager = /** @class */ (function () {
    function TaskQueueManager(eventManager) {
        this.eventManager = eventManager;
        this.queue = [];
    }
    // Adds a task top the queue
    TaskQueueManager.prototype.add = function (task) {
        this.queue.push(task);
    };
    // Processes all tasks in the queue
    TaskQueueManager.prototype.process = function () {
        while (this.queue.length > 0) {
            var task = this.queue.shift();
            if (task === null || task === void 0 ? void 0 : task.action) {
                task.action();
            }
            if (task === null || task === void 0 ? void 0 : task.event) {
                this.eventManager.fire(task.event);
            }
        }
    };
    return TaskQueueManager;
}());
// #endregion
// #region Audio
var SystemAudioStatus;
(function (SystemAudioStatus) {
    SystemAudioStatus[SystemAudioStatus["AVAILABLE"] = 0] = "AVAILABLE";
    SystemAudioStatus[SystemAudioStatus["UNAVAILABLE"] = 1] = "UNAVAILABLE";
})(SystemAudioStatus || (SystemAudioStatus = {}));
// Class to handle audio context availability and status changes
var AudioManager = /** @class */ (function (_super) {
    __extends(AudioManager, _super);
    function AudioManager() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this._started = false;
        _this._enabled = false;
        _this._status = SystemAudioStatus.UNAVAILABLE;
        return _this;
    }
    AudioManager.prototype.delay = function (time) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve) { return setTimeout(resolve, time); })];
            });
        });
    };
    AudioManager.prototype.timeout = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (_, reject) { return setTimeout(reject, 50); })];
            });
        });
    };
    // Alerts animations on status changes and removes the listeners to avoid alerting twice.
    AudioManager.prototype.reportToListeners = function () {
        this.fire({ type: EventType.AudioStatusChange });
        this.removeAll();
    };
    /**
     * The audio context has been resolved.
     * Alert any listeners that we can now play audio.
     * Rive will now play audio at the configured volume.
     */
    AudioManager.prototype.enableAudio = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                if (!this._enabled) {
                    this._enabled = true;
                    this._status = SystemAudioStatus.AVAILABLE;
                    this.reportToListeners();
                }
                return [2 /*return*/];
            });
        });
    };
    /**
     * Check if we are able to play audio.
     *
     * We currently check the audio context, when resume() returns before a timeout we know that the
     * audio context is running and we can enable audio.
     */
    AudioManager.prototype.testAudio = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (!(this._status === SystemAudioStatus.UNAVAILABLE &&
                            this._audioContext !== null)) return [3 /*break*/, 4];
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, Promise.race([this._audioContext.resume(), this.timeout()])];
                    case 2:
                        _b.sent();
                        this.enableAudio();
                        return [3 /*break*/, 4];
                    case 3:
                        _a = _b.sent();
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Establish audio for use with rive.
     * We both test if we can use audio intermittently and listen for user interaction.
     * The aim is to enable audio playback as soon as the browser allows this.
     */
    AudioManager.prototype._establishAudio = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!!this._started) return [3 /*break*/, 5];
                        this._started = true;
                        if (!(typeof window == "undefined")) return [3 /*break*/, 1];
                        this.enableAudio();
                        return [3 /*break*/, 5];
                    case 1:
                        this._audioContext = new AudioContext();
                        this.listenForUserAction();
                        _a.label = 2;
                    case 2:
                        if (!(this._status === SystemAudioStatus.UNAVAILABLE)) return [3 /*break*/, 5];
                        return [4 /*yield*/, this.testAudio()];
                    case 3:
                        _a.sent();
                        return [4 /*yield*/, this.delay(1000)];
                    case 4:
                        _a.sent();
                        return [3 /*break*/, 2];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    AudioManager.prototype.listenForUserAction = function () {
        var _this = this;
        // NOTE: AudioContexts are ready immediately if requested in a ui callback
        // we *could* re request one in this listener.
        var _clickListener = function () { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                // note this has "better" results than calling `await this.testAudio()`
                // as we force audio to be enabled in the current thread, rather than chancing
                // the thread to be passed over for some other async context
                this.enableAudio();
                return [2 /*return*/];
            });
        }); };
        // NOTE: we should test this on mobile/pads
        document.addEventListener("pointerdown", _clickListener, {
            once: true,
        });
    };
    /**
     * Establish the audio context for rive, this lets rive know that we can play audio.
     */
    AudioManager.prototype.establishAudio = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this._establishAudio();
                return [2 /*return*/];
            });
        });
    };
    Object.defineProperty(AudioManager.prototype, "systemVolume", {
        get: function () {
            if (this._status === SystemAudioStatus.UNAVAILABLE) {
                // We do an immediate test to avoid depending on the delay of the running test
                this.testAudio();
                return 0;
            }
            return 1;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AudioManager.prototype, "status", {
        get: function () {
            return this._status;
        },
        enumerable: false,
        configurable: true
    });
    return AudioManager;
}(EventManager));
var audioManager = new AudioManager();
var FakeResizeObserver = /** @class */ (function () {
    function FakeResizeObserver() {
    }
    FakeResizeObserver.prototype.observe = function () { };
    FakeResizeObserver.prototype.unobserve = function () { };
    FakeResizeObserver.prototype.disconnect = function () { };
    return FakeResizeObserver;
}());
var MyResizeObserver = globalThis.ResizeObserver || FakeResizeObserver;
/**
 * This class takes care of any observers that will be attached to an animation.
 * It should be treated as a singleton because observers are much more performant
 * when used for observing multiple elements by a single instance.
 */
var ObjectObservers = /** @class */ (function () {
    function ObjectObservers() {
        var _this = this;
        this._elementsMap = new Map();
        /**
         * Resize observers trigger both when the element changes its size and also when the
         * element is added or removed from the document.
         */
        this._onObservedEntry = function (entry) {
            var observed = _this._elementsMap.get(entry.target);
            // An entry queued before remove() can still arrive after it.
            if (observed) {
                observed.onResize(entry.target.clientWidth == 0 || entry.target.clientHeight == 0);
            }
            else {
                _this._resizeObserver.unobserve(entry.target);
            }
        };
        this._onObserved = function (entries) {
            entries.forEach(_this._onObservedEntry);
        };
        this._resizeObserver = new MyResizeObserver(this._onObserved);
    }
    // Adds an observable element
    ObjectObservers.prototype.add = function (element, onResize) {
        var observed = {
            onResize: onResize,
            element: element,
        };
        this._elementsMap.set(element, observed);
        this._resizeObserver.observe(element);
        return observed;
    };
    // Removes an observable element
    ObjectObservers.prototype.remove = function (observed) {
        this._resizeObserver.unobserve(observed.element);
        this._elementsMap.delete(observed.element);
    };
    return ObjectObservers;
}());
var observers = new ObjectObservers();
// #endregion
// #region Rive
var nextRiveInstanceId = 0;
// Instances whose requestAnimationFrame stopped because they settled.
var settledInstances = new Set();
// Live instances created with enableSettling.
var settlingEnabledInstanceCount = 0;
// Bumped by every asset change. The change has no owning instance to wake, so
// draw() compares this to its frame-start value and doesn't settle if it moved.
var assetGeneration = 0;
/**
 * Resolves which animation/state machine names playback should start with.
 * The `stateMachine` parameter takes priority; the deprecated plural
 * `animations`/`stateMachines` parameters apply only when it
 * is not provided.
 */
var resolveStartingPlayback = function (_a) {
    var stateMachine = _a.stateMachine, animations = _a.animations, stateMachines = _a.stateMachines;
    if (animations !== undefined) {
        warnOnce(DeprecationKeys.animationsParam, "The `animations` parameter is deprecated and will be removed in a future major version: please use the `stateMachine` parameter to play a state machine instead.");
    }
    if (stateMachines !== undefined) {
        warnOnce(DeprecationKeys.stateMachinesParam, "The `stateMachines` parameter is deprecated: please use `stateMachine` with a single state machine name instead.");
    }
    if (stateMachine) {
        return {
            startingAnimationNames: [],
            startingStateMachineNames: [stateMachine],
        };
    }
    return {
        startingAnimationNames: mapToStringArray(animations),
        startingStateMachineNames: mapToStringArray(stateMachines),
    };
};
var RiveFile = /** @class */ (function () {
    function RiveFile(params) {
        // Allow the runtime to automatically load assets hosted in Rive's runtime.
        this.enableRiveAssetCDN = true;
        // Decode parts of the file on first use instead of at import.
        this.deferDecoding = false;
        // When true, emits performance.mark/measure entries during RiveFile load.
        this.enablePerfMarks = false;
        this.referenceCount = 0;
        this.destroyed = false;
        this.selfUnref = false;
        this.bindableArtboards = [];
        // Deferred rendering was requested; the session may still be null if this
        // build has no deferred support.
        this.deferred = false;
        // The session this file imported through, null when immediate. Owned here:
        // it has to outlive the file, so it is deleted after the file is released.
        this.session = null;
        // Attaching is once per session: a detached session can never replay again,
        // so a claimed file re-imports for the next instance implicitly. Mirrors the native
        // latch (WebGL2DeferredSession::everBound, C2DDeferredSession::claim).
        this._sessionClaimed = false;
        // Releasing this file has to be deterministic once a session owns its
        // resources, so the finalizer is disarmed rather than left to GC.
        this.fileFinalizer = null;
        this.boundElsewhereWarned = false;
        this.src = params.src;
        this.buffer = params.buffer;
        this.deferred = !!params.enableGPUCanvas;
        if (params.assetLoader)
            this.assetLoader = params.assetLoader;
        this.enableRiveAssetCDN =
            typeof params.enableRiveAssetCDN == "boolean"
                ? params.enableRiveAssetCDN
                : true;
        this.deferDecoding = !!params.deferDecoding;
        this.cloud = params.cloud && (0,_runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.cloudOptions)(params.cloud);
        this.enablePerfMarks = !!params.enablePerfMarks;
        if (this.enablePerfMarks)
            _runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.RuntimeLoader.enablePerfMarks = true;
        // New event management system
        this.eventManager = new EventManager();
        if (params.onLoad)
            this.on(EventType.Load, params.onLoad);
        if (params.onLoadError)
            this.on(EventType.LoadError, params.onLoadError);
    }
    RiveFile.prototype.releaseFile = function () {
        var _a, _b;
        // Release here rather than leaving it to the finalization registry. The
        // native file frees GL-backed resources when its last reference goes, and
        // callers reach this with the renderer's context current; a finalizer runs
        // with none, so those deletes would silently do nothing.
        (_a = this.fileFinalizer) === null || _a === void 0 ? void 0 : _a.release();
        (_b = this.file) === null || _b === void 0 ? void 0 : _b.unref();
        this.fileFinalizer = null;
        this.file = null;
    };
    RiveFile.prototype.releaseSession = function () {
        var _a;
        // Known limitation: cleanup() on a file an instance is still drawing
        // deletes the session under it. A RiveFile's creator holds no reference of
        // its own, so their cleanup() can take the count to zero.
        (_a = this.session) === null || _a === void 0 ? void 0 : _a.delete();
        this.session = null;
    };
    RiveFile.prototype.releaseBindableArtboards = function () {
        this.bindableArtboards.forEach(function (bindableArtboard) {
            return bindableArtboard.destroy();
        });
    };
    RiveFile.prototype.initData = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _a, error_1, loader, loaderWrapper, _b, error_2, fileFinalizer;
            var _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        if (!(this.src && !this.buffer)) return [3 /*break*/, 4];
                        _d.label = 1;
                    case 1:
                        _d.trys.push([1, 3, , 4]);
                        _a = this;
                        return [4 /*yield*/, loadRiveFile(this.src)];
                    case 2:
                        _a.buffer = _d.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        error_1 = _d.sent();
                        if (error_1 instanceof Error) {
                            throw error_1;
                        }
                        throw new RiveError(RiveFile.fileLoadErrorMessage);
                    case 4:
                        if (this.destroyed) {
                            return [2 /*return*/];
                        }
                        if (this.deferred && this.session === null) {
                            this.session = RiveFile.makeDeferredSession(this.runtime);
                        }
                        if (this.assetLoader) {
                            loaderWrapper = new _utils__WEBPACK_IMPORTED_MODULE_3__.CustomFileAssetLoaderWrapper(this.runtime, this.assetLoader, this.session);
                            loader = loaderWrapper.assetLoader;
                        }
                        // Load the Rive file
                        if (this.enablePerfMarks)
                            performance.mark('rive:file-load:start');
                        _d.label = 5;
                    case 5:
                        _d.trys.push([5, 7, , 8]);
                        _b = this;
                        return [4 /*yield*/, this.runtime.load(new Uint8Array(this.buffer), loader, this.enableRiveAssetCDN, this.session, this.deferDecoding, _runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.RuntimeLoader.addFileCloud(this.runtime, (_c = this.cloud) !== null && _c !== void 0 ? _c : null))];
                    case 6:
                        _b.file = _d.sent();
                        return [3 /*break*/, 8];
                    case 7:
                        error_2 = _d.sent();
                        // The finalizer that would reclaim the session is only registered once
                        // the import succeeds, so a failed load has to release it here.
                        this.releaseSession();
                        throw error_2;
                    case 8:
                        if (this.enablePerfMarks) {
                            performance.mark('rive:file-load:end');
                            performance.measure('rive:file-load', 'rive:file-load:start', 'rive:file-load:end');
                        }
                        if (this.destroyed) {
                            this.releaseFile();
                            this.releaseSession();
                            return [2 /*return*/];
                        }
                        if (this.file === null) {
                            // A malformed file resolves to null rather than rejecting. Release the
                            // session now: a finalizer for a file that does not exist would keep it
                            // alive until GC, or for as long as the caller holds the failed RiveFile.
                            this.releaseSession();
                            this.fireLoadError(RiveFile.fileLoadErrorMessage);
                            return [2 /*return*/];
                        }
                        fileFinalizer = new _utils__WEBPACK_IMPORTED_MODULE_3__.FileFinalizer(this.file, this.session);
                        this.fileFinalizer = fileFinalizer;
                        _utils__WEBPACK_IMPORTED_MODULE_3__.finalizationRegistry.register(this, fileFinalizer);
                        this.eventManager.fire({
                            type: EventType.Load,
                            data: this,
                        });
                        return [2 /*return*/];
                }
            });
        });
    };
    RiveFile.prototype.loadRiveFileBytes = function () {
        return __awaiter(this, void 0, void 0, function () {
            var bufferPromise;
            return __generator(this, function (_a) {
                if (this.enablePerfMarks)
                    performance.mark('rive:fetch-riv:start');
                bufferPromise = this.src
                    ? loadRiveFile(this.src)
                    : Promise.resolve(this.buffer);
                if (this.enablePerfMarks && this.src) {
                    bufferPromise.then(function () {
                        performance.mark('rive:fetch-riv:end');
                        performance.measure('rive:fetch-riv', 'rive:fetch-riv:start', 'rive:fetch-riv:end');
                    });
                }
                return [2 /*return*/, bufferPromise];
            });
        });
    };
    RiveFile.prototype.loadRuntime = function () {
        return __awaiter(this, void 0, void 0, function () {
            var runtimePromise;
            return __generator(this, function (_a) {
                if (this.enablePerfMarks)
                    performance.mark('rive:await-wasm:start');
                runtimePromise = _runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.RuntimeLoader.awaitInstance();
                if (this.enablePerfMarks) {
                    runtimePromise.then(function () {
                        performance.mark('rive:await-wasm:end');
                        performance.measure('rive:await-wasm', 'rive:await-wasm:start', 'rive:await-wasm:end');
                    });
                }
                return [2 /*return*/, runtimePromise];
            });
        });
    };
    RiveFile.prototype.init = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _a, bufferResolved, runtimeResolved, error_3;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        // If no source file url specified, it's a bust
                        if (!this.src && !this.buffer) {
                            this.fireLoadError(RiveFile.missingErrorMessage);
                            return [2 /*return*/];
                        }
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 4, , 5]);
                        return [4 /*yield*/, Promise.all([this.loadRiveFileBytes(), this.loadRuntime()])];
                    case 2:
                        _a = _b.sent(), bufferResolved = _a[0], runtimeResolved = _a[1];
                        if (this.destroyed) {
                            return [2 /*return*/];
                        }
                        // .riv file buffer and WASM runtime instance
                        this.buffer = bufferResolved;
                        this.runtime = runtimeResolved;
                        if (this.enablePerfMarks)
                            performance.mark('rive:init-data:start');
                        return [4 /*yield*/, this.initData()];
                    case 3:
                        _b.sent();
                        if (this.enablePerfMarks) {
                            performance.mark('rive:init-data:end');
                            performance.measure('rive:init-data', 'rive:init-data:start', 'rive:init-data:end');
                        }
                        return [3 /*break*/, 5];
                    case 4:
                        error_3 = _b.sent();
                        this.fireLoadError(error_3 instanceof Error ? error_3.message : RiveFile.fileLoadErrorMessage);
                        return [3 /*break*/, 5];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    RiveFile.prototype.fireLoadError = function (message) {
        this.eventManager.fire({
            type: EventType.LoadError,
            data: message,
        });
        throw new RiveError(message);
    };
    /**
     * Subscribe to Rive-generated events
     * @param type the type of event to subscribe to
     * @param callback callback to fire when the event occurs
     */
    RiveFile.prototype.on = function (type, callback) {
        this.eventManager.add({
            type: type,
            callback: callback,
        });
    };
    /**
     * Unsubscribes from a Rive-generated event
     * @param type the type of event to unsubscribe from
     * @param callback the callback to unsubscribe
     */
    RiveFile.prototype.off = function (type, callback) {
        this.eventManager.remove({
            type: type,
            callback: callback,
        });
    };
    RiveFile.prototype.cleanup = function () {
        this.referenceCount -= 1;
        if (this.referenceCount <= 0) {
            this.removeAllRiveEventListeners();
            this.releaseFile();
            this.releaseBindableArtboards();
            // Everything imported through the session is gone; the session can go.
            this.releaseSession();
            this.destroyed = true;
        }
    };
    // Deferred is only compiled into some runtime builds, so feature detect it
    // and degrade to an immediate import rather than failing the load.
    RiveFile.makeDeferredSession = function (runtime) {
        var _a, _b;
        var session = (_b = (_a = runtime.makeDeferredSession) === null || _a === void 0 ? void 0 : _a.call(runtime)) !== null && _b !== void 0 ? _b : null;
        if (session === null && !RiveFile.deferredUnsupportedWarned) {
            RiveFile.deferredUnsupportedWarned = true;
            console.warn("Rive: `enableGPUCanvas: true` was ignored because this runtime build has no GPU Canvas support; importing in immediate mode. Use a @rive-app/webgl2 or @rive-app/canvas build with deferred rendering compiled in.");
        }
        return session;
    };
    Object.defineProperty(RiveFile.prototype, "deferredSession", {
        /**
         * @internal The deferred session this file imported through, or null if it
         * was imported in immediate mode.
         */
        get: function () {
            return this.session;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(RiveFile.prototype, "deferredRequested", {
        /**
         * @internal Whether deferred was asked for, even when this build could not
         * honor it and imported immediate.
         */
        get: function () {
            return this.deferred;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(RiveFile.prototype, "sessionClaimed", {
        /**
         * @internal Whether this file's session has ever been attached to a renderer.
         * Attaching is once per session, so a claimed file re-imports for the next
         * instance even after the renderer it was bound to is gone.
         */
        get: function () {
            return this._sessionClaimed;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * @internal Marks this file's session as spent. There is no matching release:
     * a session that has been attached can never replay for another renderer.
     */
    RiveFile.prototype.claimSession = function () {
        this._sessionClaimed = true;
    };
    /**
     * @internal One warning per file however many instances collide on it.
     */
    RiveFile.prototype.warnBoundElsewhereOnce = function () {
        if (this.boundElsewhereWarned) {
            return;
        }
        this.boundElsewhereWarned = true;
        console.warn("Rive: this deferred RiveFile is already bound to another Rive instance's canvas, and a deferred session cannot span canvases. Re-importing the file for this instance (an extra parse of the retained buffer, no extra network request).");
    };
    /**
     * @internal Re-imports this file from its retained buffer into a mode of its
     * own. The copy is owned by whoever asked for it and never joins this file's
     * reference count.
     */
    RiveFile.prototype.reimport = function (deferred) {
        return __awaiter(this, void 0, void 0, function () {
            var copy;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        copy = new RiveFile({
                            buffer: this.buffer,
                            assetLoader: this.assetLoader,
                            enableRiveAssetCDN: this.enableRiveAssetCDN,
                            deferDecoding: this.deferDecoding,
                            cloud: this.cloud,
                            enablePerfMarks: this.enablePerfMarks,
                            enableGPUCanvas: deferred,
                        });
                        return [4 /*yield*/, copy.init()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, copy];
                }
            });
        });
    };
    /**
     * Unsubscribes all Rive listeners from an event type, or everything if no type is
     * given
     * @param type the type of event to unsubscribe from, or all types if
     * undefined
     */
    RiveFile.prototype.removeAllRiveEventListeners = function (type) {
        this.eventManager.removeAll(type);
    };
    RiveFile.prototype.getInstance = function () {
        if (this.file !== null) {
            this.referenceCount += 1;
            return this.file;
        }
    };
    RiveFile.prototype.destroyIfUnused = function () {
        if (this.referenceCount <= 0) {
            this.cleanup();
        }
    };
    RiveFile.prototype.createBindableArtboard = function (nativeBindableArtboard) {
        if (nativeBindableArtboard != null) {
            var bindableArtboard = new BindableArtboard(nativeBindableArtboard);
            (0,_utils__WEBPACK_IMPORTED_MODULE_3__.createFinalization)(bindableArtboard, bindableArtboard.nativeArtboard);
            this.bindableArtboards.push(bindableArtboard);
            return bindableArtboard;
        }
        return null;
    };
    /**
     * @deprecated This function is deprecated. For better stability and memory management
     * use `getBindableArtboard()` instead.
     * @param {string} name - The name of the artboard.
     * @returns {Artboard} The artboard to bind to.
     */
    RiveFile.prototype.getArtboard = function (name) {
        var nativeArtboard = this.file.artboardByName(name);
        if (nativeArtboard != null) {
            return new Artboard(nativeArtboard, this);
        }
    };
    RiveFile.prototype.getBindableArtboard = function (name) {
        var nativeArtboard = this.file.bindableArtboardByName(name);
        return this.createBindableArtboard(nativeArtboard);
    };
    RiveFile.prototype.getDefaultBindableArtboard = function () {
        var nativeArtboard = this.file.bindableArtboardDefault();
        return this.createBindableArtboard(nativeArtboard);
    };
    RiveFile.prototype.internalBindableArtboardFromArtboard = function (artboard) {
        var nativeBindableArtboard = this.file.internalBindableArtboardFromArtboard(artboard);
        return this.createBindableArtboard(nativeBindableArtboard);
    };
    RiveFile.prototype.viewModelByName = function (name) {
        var viewModel = this.file.viewModelByName(name);
        if (viewModel !== null) {
            return new ViewModel(viewModel);
        }
        return null;
    };
    /**
     * @returns the names of the file's global view models, in file order.
     */
    RiveFile.prototype.globalViewModelNames = function () {
        return this.file.globalViewModelNames();
    };
    // Error message for missing source or buffer
    RiveFile.missingErrorMessage = "Rive source file or data buffer required";
    // Error message for file load error
    RiveFile.fileLoadErrorMessage = "The file failed to load";
    // Deferred support is per build, so the warning is per page, not per file.
    RiveFile.deferredUnsupportedWarned = false;
    return RiveFile;
}());

var Rive = /** @class */ (function () {
    function Rive(params) {
        var _this = this;
        var _a, _b, _c, _d, _e, _f;
        // Tracks if a Rive file is loaded
        this.loaded = false;
        // Tracks if a Rive file is destroyed
        this.destroyed = false;
        // Reference of an object that handles any observers for the animation
        this._observed = null;
        /**
         * Tracks if a Rive file is loaded; we need this in addition to loaded as some
         * commands (e.g. contents) can be called as soon as the file is loaded.
         * However, playback commands need to be queued and run in order once initial
         * animations and autoplay has been sorted out. This applies to play, pause,
         * and start.
         */
        this.readyForPlaying = false;
        // Deferred rendering was requested for this instance. The file it renders
        // has the final say, since a file's mode is fixed at import.
        this.deferredRenderer = false;
        // Whether a deferred instance may hand its canvas to the replay worker.
        this.useReplayWorker = true;
        // Decides the context attributes on every init(); cleared if the renderer can't inkbleed.
        this._inkbleedCapable = false;
        this._inkbleed = false;
        // Whether this instance imported the file in `riveFile` (true) or the caller
        // supplied it (false). Only a file we imported may be released without a
        // matching getInstance(): a caller's file is theirs however this init ends.
        this.ownsRiveFile = false;
        // Runtime artboard
        this.artboard = null;
        // place to clear up pointer/touch event listeners
        this.eventCleanup = null;
        // Manages keyboard and DOM-focus interactions for the canvas.
        this._keyboardInteractions = null;
        // Polls game controllers and forwards input to the first playing state machine.
        this._gamepadInteractions = null;
        this.shouldDisableRiveListeners = false;
        this.shouldDisableGamepad = false;
        this._gamepadOptions = {
            requireFocus: false,
        };
        this.automaticallyHandleEvents = false;
        this.dispatchPointerExit = true;
        // Allow all pointers to be passed to the runtime
        this.enableMultiTouch = false;
        // Allow the runtime to automatically load assets hosted in Rive's runtime.
        this.enableRiveAssetCDN = true;
        // Forwarded to the file this instance imports itself.
        this.deferDecoding = false;
        this.semanticsMode = _semantics__WEBPACK_IMPORTED_MODULE_2__.SemanticMode.Disabled;
        this.semanticsOptions = {
            riveCanvasLabel: "Rive animation",
        };
        /** True when this instance may drain semantics and render the overlay. */
        this._semanticsActive = false;
        // Keep a local value of the set volume to update it asynchronously
        this._volume = 1;
        // Keep a local value of the set width to update it asynchronously
        this._artboardWidth = undefined;
        // Keep a local value of the set height to update it asynchronously
        this._artboardHeight = undefined;
        // Keep a local value of the device pixel ratio used in rendering and canvas/artboard resizing
        this._devicePixelRatioUsed = 1;
        // The canvas size the renderer shrank the canvas to, and by how much.
        this._sizeLimitedCanvas = null;
        // Whether the canvas element's size is 0
        this._hasZeroSize = false;
        // Whether a draw operation needs to be forced
        this._needsRedraw = false;
        // Canvas width and height. Values are lazily updated so they might
        // not be in sync with current canvas size.
        this._currentCanvasWidth = 0;
        this._currentCanvasHeight = 0;
        // Audio event listener
        this._audioEventListener = null;
        // draw method bound to the class
        this._boundDraw = null;
        // Page visibility handler — prevents state machine advancing / rAF from being invoked with large time delta
        // when the browser tab is switched back to after being hidden.
        this._pageVisibilityHandler = null;
        // True only when the page visibility handler itself cancelled an active frame.
        // Set by stopRendering(), cleared by startRendering(). Prevents the
        // visibilitychange handler from restarting a rendering loop the caller intentionally stopped.
        this._explicitlyStoppedRendering = false;
        this._enableSettling = false;
        // Bumped by every wake. draw() compares it to its frame-start value and
        // doesn't settle if a wake happened mid-frame (e.g. from a callback), since
        // that change wasn't advanced.
        this._wakeGeneration = 0;
        // Registered on bound view model instances so their writes restart this instance's loop.
        this._wakeFromViewModel = function () { return _this.wake(); };
        this._viewModelInstance = null;
        // User-provided global view model instances, keyed by their global view
        // model's name. Globals not present here are still driven by the default
        // instances the runtime seeds; the getter only surfaces instances the user
        // has explicitly set.
        this._globalViewModelInstances = new Map();
        this._dataEnums = null;
        this._tabIndex = null;
        this._prevHasFocus = false;
        this._prevWantsTextInputSession = false;
        // Pointer-down defers the proxy focus: mousedown's default would refocus the canvas and
        // touchstart isn't user activation; pointer-up focuses it.
        this._inPointerDownDrain = false;
        this._focusOptions = {
            allowFocusInterrupt: false,
        };
        // Tracks the semantic tree for the given graphic
        this._semanticTree = null;
        this._accessibilityOverlay = null;
        /**
         * True when an input to the accessibility overlay's artboard→canvas transform
         * (layout fit/alignment/bounds, devicePixelRatio, or layout scale) has changed
         * and the matrix must be recomputed on the next overlay update. Avoids calling
         * computeAlignment every frame when only the semantic tree changed.
         */
        this._overlayTransformDirty = true;
        // Module-level counter for unique instance IDs for semantic overlay containers
        this._instanceId = "".concat(nextRiveInstanceId++);
        this.drawOptimization = DrawOptimizationOptions.DrawOnChanged;
        // When true, emits performance.mark/measure entries for load and render.
        this.enablePerfMarks = false;
        // Durations to generate a frame for the last second. Used for performance profiling.
        this.durations = [];
        this.frameTimes = [];
        this.frameCount = 0;
        this.isTouchScrollEnabled = false;
        this.onCanvasResize = function (hasZeroSize) {
            var toggledDisplay = _this._hasZeroSize !== hasZeroSize;
            _this._hasZeroSize = hasZeroSize;
            if (!hasZeroSize) {
                if (toggledDisplay) {
                    _this.resizeDrawingSurfaceToCanvas();
                }
            }
            else if (!_this._layout.maxX || !_this._layout.maxY) {
                _this.resizeToCanvas();
            }
        };
        this.isEditingHostFocused = function () { var _a, _b; return (_b = (_a = _this._keyboardInteractions) === null || _a === void 0 ? void 0 : _a.isEditingHostFocused()) !== null && _b !== void 0 ? _b : false; };
        this.isFocusWithinCanvas = function () {
            var _a, _b, _c;
            if (typeof document === "undefined") {
                return false;
            }
            // Inside a shadow root, document.activeElement is the shadow host.
            var root = _this.canvas instanceof HTMLCanvasElement ? _this.canvas.getRootNode() : null;
            var active = (_a = (typeof ShadowRoot !== "undefined" && root instanceof ShadowRoot
                ? root.activeElement
                : null)) !== null && _a !== void 0 ? _a : document.activeElement;
            if (!active) {
                return false;
            }
            // Canvas, overlay and the text input proxy.
            if (_this._keyboardInteractions) {
                return _this._keyboardInteractions.isInFocusDomain(active);
            }
            if (active === _this.canvas) {
                return true;
            }
            var overlay = (_c = (_b = _this._accessibilityOverlay) === null || _b === void 0 ? void 0 : _b.getSemanticOverlayContainer()) !== null && _c !== void 0 ? _c : null;
            return !!overlay && overlay.contains(active);
        };
        // rAF time of the last frame; 0 makes the next frame start the clock.
        this.lastRenderTime = 0;
        // Tracks the current animation frame request
        this.frameRequestId = null;
        /**
         * Used be draw to track when a second of active rendering time has passed.
         * Used for debugging purposes
         */
        this.renderSecondTimer = 0;
        this._boundDraw = this.draw.bind(this);
        if (typeof document !== 'undefined') {
            this._pageVisibilityHandler = this._onPageVisibilityChange.bind(this);
            document.addEventListener('visibilitychange', this._pageVisibilityHandler);
        }
        this.canvas = params.canvas;
        if (params.canvas.constructor === HTMLCanvasElement) {
            this._observed = observers.add(this.canvas, this.onCanvasResize);
        }
        this._currentCanvasWidth = this.canvas.width;
        this._currentCanvasHeight = this.canvas.height;
        this.src = params.src;
        this.buffer = params.buffer;
        this.riveFile = params.riveFile;
        this.layout = (_a = params.layout) !== null && _a !== void 0 ? _a : new Layout();
        this.shouldDisableRiveListeners = !!params.shouldDisableRiveListeners;
        this.shouldDisableGamepad = !!params.shouldDisableGamepad;
        this._gamepadOptions = (_b = params.gamepadOptions) !== null && _b !== void 0 ? _b : this._gamepadOptions;
        this.isTouchScrollEnabled = !!params.isTouchScrollEnabled;
        if (params.automaticallyHandleEvents) {
            warnOnce(DeprecationKeys.riveEvents, "The `automaticallyHandleEvents` parameter is deprecated. " +
                riveEventsDeprecationWarning);
        }
        this.automaticallyHandleEvents = !!params.automaticallyHandleEvents;
        this.dispatchPointerExit =
            params.dispatchPointerExit === false
                ? params.dispatchPointerExit
                : this.dispatchPointerExit;
        this.enableMultiTouch = !!params.enableMultiTouch;
        this.drawOptimization = (_c = params.drawingOptions) !== null && _c !== void 0 ? _c : this.drawOptimization;
        this._enableSettling = !!params.enableSettling;
        if (this._enableSettling) {
            settlingEnabledInstanceCount++;
        }
        this.enableRiveAssetCDN =
            params.enableRiveAssetCDN === undefined
                ? true
                : params.enableRiveAssetCDN;
        this.deferDecoding = !!params.deferDecoding;
        this.cloud = params.cloud && (0,_runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.cloudOptions)(params.cloud);
        this.enablePerfMarks = !!params.enablePerfMarks;
        if (this.enablePerfMarks)
            _runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.RuntimeLoader.enablePerfMarks = true;
        this._focusOptions = (_d = params.focusOptions) !== null && _d !== void 0 ? _d : this._focusOptions;
        this._tabIndex = (_e = params.tabIndex) !== null && _e !== void 0 ? _e : null;
        this.deferredRenderer = !!params.enableGPUCanvas;
        this.useReplayWorker = (_f = params.useReplayWorker) !== null && _f !== void 0 ? _f : true;
        this._inkbleedCapable = !!params.enableInkbleed;
        this._inkbleed = this._inkbleedCapable;
        // New event management system
        this.eventManager = new EventManager();
        if (params.onLoad)
            this.on(EventType.Load, params.onLoad);
        if (params.onLoadError)
            this.on(EventType.LoadError, params.onLoadError);
        if (params.onPlay)
            this.on(EventType.Play, params.onPlay);
        if (params.onPause)
            this.on(EventType.Pause, params.onPause);
        if (params.onStop)
            this.on(EventType.Stop, params.onStop);
        if (params.onLoop)
            this.on(EventType.Loop, params.onLoop);
        if (params.onStateChange)
            this.on(EventType.StateChange, params.onStateChange);
        if (params.onAdvance)
            this.on(EventType.Advance, params.onAdvance);
        /**
         * @deprecated Use camelCase'd versions instead.
         */
        if (params.onload && !params.onLoad)
            this.on(EventType.Load, params.onload);
        if (params.onloaderror && !params.onLoadError)
            this.on(EventType.LoadError, params.onloaderror);
        if (params.onplay && !params.onPlay)
            this.on(EventType.Play, params.onplay);
        if (params.onpause && !params.onPause)
            this.on(EventType.Pause, params.onpause);
        if (params.onstop && !params.onStop)
            this.on(EventType.Stop, params.onstop);
        if (params.onloop && !params.onLoop)
            this.on(EventType.Loop, params.onloop);
        if (params.onstatechange && !params.onStateChange)
            this.on(EventType.StateChange, params.onstatechange);
        /**
         * Asset loading
         */
        if (params.assetLoader)
            this.assetLoader = params.assetLoader;
        // Hook up the task queue
        this.taskQueue = new TaskQueueManager(this.eventManager);
        this.init({
            src: this.src,
            buffer: this.buffer,
            riveFile: this.riveFile,
            autoplay: params.autoplay,
            autoBind: params.autoBind,
            stateMachine: params.stateMachine,
            animations: params.animations,
            stateMachines: params.stateMachines,
            artboard: params.artboard,
            useOffscreenRenderer: params.useOffscreenRenderer,
            tabIndex: params.tabIndex,
            semanticsMode: params.semanticsMode,
            semanticsOptions: params.semanticsOptions,
            enableGPUCanvas: this.deferredRenderer,
        });
    }
    Object.defineProperty(Rive, "suppressDeprecationWarnings", {
        /**
         * Deprecation warnings to silence, by {@link DeprecationId}. Each warning
         * prints the id needed to silence it, so you can copy it out of the console.
         *
         * ```ts
         * Rive.suppressDeprecationWarnings = ["rive-events", "text-runs"];
         * ```
         *
         * Assigning replaces the whole list.
         * There is no option to silence everything
         */
        get: function () {
            return Object.freeze(Array.from(suppressedDeprecations));
        },
        set: function (ids) {
            setSuppressedDeprecations(ids);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "canvasPixelRatio", {
        // Canvas pixels per CSS pixel: the device pixel ratio, times the renderer's
        // shrink while the canvas keeps the size it was shrunk to.
        get: function () {
            var _a, _b;
            var limited = this._sizeLimitedCanvas;
            var scale = limited &&
                limited.width === ((_a = this.canvas) === null || _a === void 0 ? void 0 : _a.width) &&
                limited.height === ((_b = this.canvas) === null || _b === void 0 ? void 0 : _b.height)
                ? limited.scale
                : 1;
            return this._devicePixelRatioUsed * scale;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "viewModelCount", {
        get: function () {
            return this.file.viewModelCount();
        },
        enumerable: false,
        configurable: true
    });
    // Alternative constructor to build a Rive instance from an interface/object
    Rive.new = function (params) {
        warnOnce(DeprecationKeys.legacyConstructors, "This function is deprecated: please use `new Rive({})` instead");
        return new Rive(params);
    };
    /**
     * @experimental Turns on semantics and the accessibility overlay for this
     * instance. Idempotent; safe to call before or after load. Use this to drive
     * a consumer-controlled accessibility toggle when constructed with the
     * default {@link SemanticMode.Disabled}.
     */
    Rive.prototype.enableSemantics = function () {
        this.wake();
        this.semanticsMode = _semantics__WEBPACK_IMPORTED_MODULE_2__.SemanticMode.Enabled;
        this.activateSemantics();
    };
    Rive.prototype.activateSemantics = function () {
        if (this._semanticsActive || this.semanticsMode === _semantics__WEBPACK_IMPORTED_MODULE_2__.SemanticMode.Disabled) {
            return;
        }
        this._semanticsActive = true;
        this.syncSemanticsOnStateMachines();
    };
    Rive.prototype.syncSemanticsOnStateMachines = function () {
        if (!this._semanticsActive || !this.animator) {
            return;
        }
        for (var _i = 0, _a = this.animator.stateMachines; _i < _a.length; _i++) {
            var stateMachine = _a[_i];
            stateMachine.enableSemantics();
        }
    };
    /**
     * Tears down the semantic tree and accessibility overlay. The overlay captures the
     * active state machine in its action closures, so it must not outlive the
     * instances it points at (reset/load delete them)
     */
    Rive.prototype.cleanupSemantics = function () {
        this._semanticTree = null;
        if (this._accessibilityOverlay) {
            this._accessibilityOverlay.destroy();
            this._accessibilityOverlay = null;
        }
    };
    // Event handler for when audio context becomes available
    Rive.prototype.onSystemAudioChanged = function () {
        this.volume = this._volume;
    };
    // Initializes the Rive object either from constructor or load()
    Rive.prototype.init = function (_a) {
        var _this = this;
        var _b, _c, _d, _e, _f;
        var src = _a.src, buffer = _a.buffer, riveFile = _a.riveFile, stateMachine = _a.stateMachine, animations = _a.animations, stateMachines = _a.stateMachines, artboard = _a.artboard, _g = _a.autoplay, autoplay = _g === void 0 ? false : _g, _h = _a.useOffscreenRenderer, useOffscreenRenderer = _h === void 0 ? false : _h, _j = _a.autoBind, autoBind = _j === void 0 ? false : _j, tabIndex = _a.tabIndex, semanticsMode = _a.semanticsMode, semanticsOptions = _a.semanticsOptions, enableGPUCanvas = _a.enableGPUCanvas;
        if (this.destroyed) {
            return;
        }
        // Validated before any state changes, so a call with no source leaves a
        // running instance untouched.
        if (!src && !buffer && !riveFile) {
            throw new RiveError(Rive.missingErrorMessage);
        }
        // Reload releases the outgoing file in the same order cleanup() uses:
        // artboard, then the renderer's session, then the file. The artboard goes
        // first because it holds an rcp<File> and its resources came from the
        // session about to be released. stop() has already deleted the animation
        // and state machine instances; reload deliberately skips cleanupInstances(),
        // which would also drop the event listeners load() keeps in place.
        if (this.artboard) {
            // Free GPU-backed resources with their own context current. No-op on
            // the canvas2d build.
            (_c = (_b = this.renderer) === null || _b === void 0 ? void 0 : _b.bindContext) === null || _c === void 0 ? void 0 : _c.call(_b);
            (_d = this.animator) === null || _d === void 0 ? void 0 : _d.stop();
            this.artboard.delete();
            this.artboard = null;
        }
        // Detach before the session is deleted: the handle dies with it.
        if (this.renderer) {
            (_f = (_e = this.renderer).detachSession) === null || _f === void 0 ? void 0 : _f.call(_e);
        }
        this.releaseCurrentRiveFile(/* isTeardown */ false);
        this.src = src;
        this.buffer = buffer;
        this.riveFile = riveFile;
        // initData flips this if it ends up importing the file itself.
        this.ownsRiveFile = false;
        // Sticky across reloads so a constructor-set flag survives; an explicit
        // `false` still turns it off.
        this.deferredRenderer = enableGPUCanvas !== null && enableGPUCanvas !== void 0 ? enableGPUCanvas : this.deferredRenderer;
        this._tabIndex = tabIndex !== null && tabIndex !== void 0 ? tabIndex : null;
        this.semanticsMode = semanticsMode !== null && semanticsMode !== void 0 ? semanticsMode : _semantics__WEBPACK_IMPORTED_MODULE_2__.SemanticMode.Disabled;
        this.semanticsOptions = semanticsOptions !== null && semanticsOptions !== void 0 ? semanticsOptions : this.semanticsOptions;
        // Names of the animations and state machines that should be initialized
        var _k = resolveStartingPlayback({
            stateMachine: stateMachine,
            animations: animations,
            stateMachines: stateMachines,
        }), startingAnimationNames = _k.startingAnimationNames, startingStateMachineNames = _k.startingStateMachineNames;
        // Ensure loaded is marked as false if loading new file
        this.loaded = false;
        this.readyForPlaying = false;
        this.lastRenderTime = 0;
        // Ensure the runtime is loaded. On WebGPU, also wait for a device, which
        // is replaced asynchronously after the last one was lost; a failure
        // surfaces when the renderer is made.
        _runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.RuntimeLoader.awaitInstance()
            .then(function (runtime) {
            return runtime.initWebGPU
                ? runtime.initWebGPU().then(function () { return runtime; }, function () { return runtime; })
                : runtime;
        })
            .then(function (runtime) {
            var _a, _b;
            if (_this.destroyed) {
                return;
            }
            _this.runtime = runtime;
            runtime.onAssetChange = Rive.wakeSettledInstances;
            _this.removeRiveListeners();
            // load() reinitializes without cleanupInstances(); drop any stale overlay
            // bound to the previous file's state machines (no-op on first construct).
            _this.cleanupSemantics();
            _this.deleteRiveRenderer();
            // Read before making the renderer: a WebGPU canvas with no size comes
            // back from it 1x1.
            var unsized = !(_this.canvas.width || _this.canvas.height);
            // Get the canvas where you want to render the animation and create a renderer
            if (_this.enablePerfMarks)
                performance.mark('rive:make-renderer:start');
            try {
                // Always immediate at creation; a deferred file attaches its session
                // to this renderer once the file has loaded.
                _this.renderer = _this.runtime.makeRenderer(_this.canvas, useOffscreenRenderer, {
                    inkbleed: _this._inkbleedCapable,
                    // An immediate file would only re-import for the worker.
                    replayWorker: _this.deferredRenderer &&
                        ((_b = (_a = _this.riveFile) === null || _a === void 0 ? void 0 : _a.deferredRequested) !== null && _b !== void 0 ? _b : true) &&
                        _this.useReplayWorker,
                    onCanvasSizeLimited: function (width, height) {
                        return _this.followRendererResize(width, height);
                    },
                    // Draws notice a restored context, so one has to be scheduled.
                    onContextRestored: function () {
                        _this.removeFromSettledInstances();
                        if (!_this._explicitlyStoppedRendering) {
                            _this.scheduleRendering();
                        }
                    },
                });
                if (!_this.renderer) {
                    throw new Error("Renderer is null, cannot render Rive on the canvas.");
                }
            }
            catch (e) {
                console.error(e);
                throw new RiveError(_this.runtime.initWebGPU
                    ? "Unable to create the renderer, your environment may not support WebGPU. Try the @rive-app/webgl2 runtime as an alternative."
                    : "Unable to create the renderer, your environment may not support WebGL. Try the @rive-app/canvas runtime as an alternative.");
            }
            if (_this._inkbleedCapable) {
                _this.applyInkbleed();
            }
            if (_this.enablePerfMarks) {
                performance.mark('rive:make-renderer:end');
                performance.measure('rive:make-renderer', 'rive:make-renderer:start', 'rive:make-renderer:end');
            }
            // Initial size adjustment based on devicePixelRatio if no width/height are
            // specified explicitly
            if (unsized) {
                _this.resizeDrawingSurfaceToCanvas();
            }
            // Load Rive data from a source uri or a data buffer
            _this.initData(artboard, startingAnimationNames, startingStateMachineNames, autoplay, autoBind)
                .then(function (hasInitialized) {
                if (hasInitialized) {
                    return _this.setupRiveListeners();
                }
            })
                .catch(function (e) {
                // initData already catches RiveErrors for load issues like artboard/state machine initialization
                // failures, so just console error and catch here so we don't double-fire the LoadError event
                console.error(e);
            });
        })
            .catch(function (e) {
            _this.eventManager.fire({ type: EventType.LoadError, data: e.message });
        });
    };
    /**
     * Setup Rive Listeners on the canvas
     * @param riveListenerOptions - Enables TouchEvent events on the canvas. Set to true to allow
     * touch scrolling on the canvas element on touch-enabled devices
     * i.e. { isTouchScrollEnabled: true }
     */
    Rive.prototype.setupRiveListeners = function (riveListenerOptions) {
        var _this = this;
        if (this.eventCleanup) {
            this.eventCleanup();
        }
        this.cleanupKeyboardInteractions();
        if (!this.shouldDisableRiveListeners) {
            var playingStateMachines = this.animator.stateMachines.filter(function (sm) { return sm.playing; });
            var activeStateMachines = playingStateMachines
                .filter(function (sm) { return _this.runtime.hasListeners(sm.instance); })
                .map(function (sm) { return sm.instance; });
            var touchScrollEnabledOption = this.isTouchScrollEnabled;
            var dispatchPointerExit = this.dispatchPointerExit;
            var enableMultiTouch = this.enableMultiTouch;
            if (riveListenerOptions &&
                "isTouchScrollEnabled" in riveListenerOptions) {
                touchScrollEnabledOption = riveListenerOptions.isTouchScrollEnabled;
            }
            this.eventCleanup = (0,_utils__WEBPACK_IMPORTED_MODULE_3__.registerTouchInteractions)({
                canvas: this.canvas,
                artboard: this.artboard,
                stateMachines: activeStateMachines,
                renderer: this.renderer,
                rive: this.runtime,
                fit: this._layout.runtimeFit(this.runtime),
                alignment: this._layout.runtimeAlignment(this.runtime),
                isTouchScrollEnabled: touchScrollEnabledOption,
                dispatchPointerExit: dispatchPointerExit,
                enableMultiTouch: enableMultiTouch,
                layoutScaleFactor: this._layout.layoutScaleFactor,
                advanceAndDrain: this.advanceAndDrainForPointer.bind(this),
                wake: this.wake.bind(this),
                summonKeyboard: this.summonKeyboardForGesture.bind(this),
                isTextProxyFocused: this.isEditingHostFocused,
            });
            this.ensureKeyboardInteractions();
            this.ensureGamepadInteractions();
        }
    };
    Object.defineProperty(Rive.prototype, "focusStateMachine", {
        // Assumes a single state machine drives focus.
        get: function () {
            return this.animator.stateMachines.find(function (sm) { return sm.playing && sm.hasFocusNodes; });
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Wire keyboard interactions when a playing state machine has focus nodes.
     * Called at listener setup and lazily each frame so late-bound bindable artboards work.
     */
    Rive.prototype.ensureKeyboardInteractions = function () {
        var _this = this;
        if (this._keyboardInteractions ||
            this.shouldDisableRiveListeners ||
            typeof window === "undefined" ||
            !(this.canvas instanceof HTMLCanvasElement)) {
            return;
        }
        var smWithFocusNodes = this.focusStateMachine;
        if (!smWithFocusNodes) {
            return;
        }
        var currentCanvasTabIndex = this.canvas.tabIndex;
        if (currentCanvasTabIndex === -1 || isNaN(currentCanvasTabIndex)) {
            this.canvas.tabIndex = (this._tabIndex !== null ? this._tabIndex : 0);
        }
        this._keyboardInteractions = new _utils__WEBPACK_IMPORTED_MODULE_3__.KeyboardInteractions({
            canvas: this.canvas,
            stateMachine: smWithFocusNodes.instance,
            hasFocusNodes: true,
            getOverlayElement: function () { var _a, _b; return (_b = (_a = _this._accessibilityOverlay) === null || _a === void 0 ? void 0 : _a.getSemanticOverlayContainer()) !== null && _b !== void 0 ? _b : null; },
            onInput: function () { return _this.wake(); },
        });
    };
    /** Runs inside touchend/mouseup so focusing the proxy raises the mobile keyboard. */
    Rive.prototype.summonKeyboardForGesture = function () {
        if (!this._keyboardInteractions)
            return;
        var activeSm = this.focusStateMachine;
        if (!activeSm)
            return;
        if (this.wantsTextInputSession(activeSm.focusState().expectsTextInput)) {
            this._keyboardInteractions.summonForPointer();
        }
    };
    /** expectsTextInput (not key listeners alone), and with semantics on a textField. */
    Rive.prototype.wantsTextInputSession = function (expectsTextInput) {
        var _a;
        if (!expectsTextInput)
            return false;
        var node = (_a = this._semanticTree) === null || _a === void 0 ? void 0 : _a.focusedNode();
        return node === undefined || node.role === _semantics__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.textField;
    };
    Rive.prototype.advanceAndDrainForPointer = function (elapsedTime, options) {
        this.wake();
        if (!(options === null || options === void 0 ? void 0 : options.pointerDown)) {
            this.advanceAndReportChanges(elapsedTime);
            return;
        }
        this._inPointerDownDrain = true;
        try {
            this.advanceAndReportChanges(elapsedTime);
        }
        finally {
            this._inPointerDownDrain = false;
        }
    };
    Rive.prototype.cleanupKeyboardInteractions = function () {
        var _a;
        if (this._keyboardInteractions) {
            this._keyboardInteractions.cleanup();
            this._keyboardInteractions = null;
        }
        this._prevWantsTextInputSession = false;
        (_a = this._accessibilityOverlay) === null || _a === void 0 ? void 0 : _a.releaseEditingHost(null, null);
    };
    // Survives play/pause/stop so the state machine only receives missed changes on resume.
    Rive.prototype.ensureGamepadInteractions = function () {
        var _this = this;
        if (this._gamepadInteractions ||
            this.shouldDisableGamepad ||
            this.shouldDisableRiveListeners) {
            return;
        }
        this._gamepadInteractions = new _utils__WEBPACK_IMPORTED_MODULE_3__.GamepadInteractions({
            requireFocus: !!this._gamepadOptions.requireFocus,
            isFocusWithin: this.isFocusWithinCanvas,
            onPadConnected: function () { return _this.wake(); },
        });
    };
    Rive.prototype.cleanupGamepadInteractions = function () {
        var _a;
        (_a = this._gamepadInteractions) === null || _a === void 0 ? void 0 : _a.dispose();
        this._gamepadInteractions = null;
    };
    /**
     * Remove Rive Listeners setup on the canvas
     */
    Rive.prototype.removeRiveListeners = function () {
        if (this.eventCleanup) {
            this.eventCleanup();
            this.eventCleanup = null;
        }
        this.cleanupKeyboardInteractions();
    };
    /**
     * If the instance has audio and the system audio is not ready
     * we hook the instance to the audio manager
     */
    Rive.prototype.initializeAudio = function () {
        var _this = this;
        var _a;
        // Initialize audio if needed
        if (audioManager.status == SystemAudioStatus.UNAVAILABLE) {
            if (this.file.hasAudio ||
                (((_a = this.artboard) === null || _a === void 0 ? void 0 : _a.hasAudio) && this._audioEventListener === null)) {
                this._audioEventListener = {
                    type: EventType.AudioStatusChange,
                    callback: function () { return _this.onSystemAudioChanged(); },
                };
                audioManager.add(this._audioEventListener);
                audioManager.establishAudio();
            }
        }
    };
    Rive.prototype.initArtboardSize = function () {
        if (!this.artboard)
            return;
        // Use preset values if they are not undefined
        this._artboardWidth = this.artboard.width =
            this._artboardWidth || this.artboard.width;
        this._artboardHeight = this.artboard.height =
            this._artboardHeight || this.artboard.height;
    };
    // Initializes runtime with Rive data and preps for playing.
    // Returns true for successful initialization.
    Rive.prototype.initData = function (artboardName, animationNames, stateMachineNames, autoplay, autoBind) {
        return __awaiter(this, void 0, void 0, function () {
            var riveFile, error_4, msg;
            var _a, _b, _c, _d, _e, _f;
            return __generator(this, function (_g) {
                switch (_g.label) {
                    case 0:
                        _g.trys.push([0, 8, , 9]);
                        // A caller-supplied riveFile is theirs to release; one we import here is
                        // ours, which matters if a deferred fallback replaces it below.
                        this.ownsRiveFile = this.riveFile == null;
                        if (!this.ownsRiveFile) return [3 /*break*/, 2];
                        riveFile = new RiveFile({
                            src: this.src,
                            buffer: this.buffer,
                            enableRiveAssetCDN: this.enableRiveAssetCDN,
                            deferDecoding: this.deferDecoding,
                            cloud: this.cloud,
                            assetLoader: this.assetLoader,
                            enablePerfMarks: this.enablePerfMarks,
                            // The instance owns this file, so its flag is the file's flag.
                            enableGPUCanvas: this.deferredRenderer,
                        });
                        this.riveFile = riveFile;
                        return [4 /*yield*/, riveFile.init()];
                    case 1:
                        _g.sent();
                        if (this.destroyed) {
                            // In the very unlikely scenario where the rive file created by this Rive is shared by
                            // another rive file, we only want to destroy it if this file is the only owner.
                            riveFile.destroyIfUnused();
                            return [2 /*return*/, false];
                        }
                        _g.label = 2;
                    case 2:
                        if (!(this.riveFile.deferredSession !== null ||
                            this.deferredRenderer ||
                            ((_b = (_a = this.renderer) === null || _a === void 0 ? void 0 : _a.replaysOnWorker) === null || _b === void 0 ? void 0 : _b.call(_a)) === true)) return [3 /*break*/, 7];
                        if (!(((_d = (_c = this.renderer) === null || _c === void 0 ? void 0 : _c.replaysOnWorker) === null || _d === void 0 ? void 0 : _d.call(_c)) === true)) return [3 /*break*/, 4];
                        return [4 /*yield*/, _runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.RuntimeLoader.awaitReplayCaps()];
                    case 3:
                        _g.sent();
                        _g.label = 4;
                    case 4:
                        if (!!this.destroyed) return [3 /*break*/, 6];
                        return [4 /*yield*/, this.resolveDeferredRendering()];
                    case 5:
                        _g.sent();
                        _g.label = 6;
                    case 6:
                        if (this.destroyed) {
                            // cleanup() ran during a re-import. Taking a reference now would
                            // resurrect a file this instance is never going to draw. Only ours
                            // to release — a caller-supplied file stays theirs.
                            if (this.ownsRiveFile) {
                                (_e = this.riveFile) === null || _e === void 0 ? void 0 : _e.destroyIfUnused();
                            }
                            return [2 /*return*/, false];
                        }
                        _g.label = 7;
                    case 7:
                        this.file = this.riveFile.getInstance();
                        this.reportDisplayScale();
                        // Initialize and draw frame
                        this.initArtboard(artboardName, animationNames, stateMachineNames, autoplay, autoBind);
                        // Initialize the artboard size
                        this.initArtboardSize();
                        // Check for audio
                        this.initializeAudio();
                        if (this.semanticsMode === _semantics__WEBPACK_IMPORTED_MODULE_2__.SemanticMode.Enabled) {
                            this.activateSemantics();
                        }
                        else if (this._semanticsActive) {
                            this.syncSemanticsOnStateMachines();
                        }
                        // Everything's set up, emit a load event
                        try {
                            this.loaded = true;
                            this.eventManager.fire({
                                type: EventType.Load,
                                data: (_f = this.src) !== null && _f !== void 0 ? _f : "buffer",
                            });
                        }
                        catch (e) {
                            // If any synchronous errors surface from the user-supplied onLoad callback,
                            // this will console.error the error but will not invoke LoadError (onLoadError).
                            // Notably, this will not interfere with Rive rendering
                            console.error(e);
                        }
                        // Only initialize paused state machines after the load event has been fired
                        // to allow users to initialize inputs and view models before the first advance
                        this.animator.advanceIfPaused();
                        // Flag ready for playback commands and clear the task queue; this order
                        // is important or it may infinitely recurse
                        this.readyForPlaying = true;
                        this.taskQueue.process();
                        this.drawFrame();
                        return [2 /*return*/, true];
                    case 8:
                        error_4 = _g.sent();
                        msg = resolveErrorMessage(error_4);
                        this.eventManager.fire({ type: EventType.LoadError, data: msg });
                        return [2 /*return*/, Promise.reject(msg)];
                    case 9: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Settles which rendering mode this Rive instance runs in. The file dictates: its rendering mode
     * is fixed at import, and an immediate renderer silently drops a deferred
     * file's resources. Every mismatch warns and degrades to something that
     * renders, so users shouldn't have a blank canvas. A fallback self-reimport replaces `this.riveFile`;
     * only a file this instance imported is released when that happens.
     */
    Rive.prototype.resolveDeferredRendering = function () {
        return __awaiter(this, void 0, void 0, function () {
            var file, ownsFile, renderer, session, deferredOnly, attached_1, attachSession, immediate, _a, copy, attached, fallback;
            var _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        file = this.riveFile;
                        ownsFile = this.ownsRiveFile;
                        renderer = this.renderer;
                        session = file.deferredSession;
                        deferredOnly = ((_b = renderer === null || renderer === void 0 ? void 0 : renderer.replaysOnWorker) === null || _b === void 0 ? void 0 : _b.call(renderer)) === true;
                        if (!(session === null)) return [3 /*break*/, 3];
                        if (!deferredOnly) return [3 /*break*/, 2];
                        console.warn("Rive: this canvas draws on the replay worker, which only replays GPU Canvas files. Re-importing the file with `enableGPUCanvas: true` for this instance.");
                        return [4 /*yield*/, this.attachDeferredCopy(file, renderer)];
                    case 1:
                        attached_1 = (_d.sent()).attached;
                        if (attached_1 && ownsFile) {
                            file.destroyIfUnused();
                        }
                        return [2 /*return*/];
                    case 2:
                        // No second warning when the file asked for deferred and the build
                        // could not honor it; the unsupported-build warning already fired, and
                        // telling the user to set a flag they set would mislead.
                        if (this.deferredRenderer && !file.deferredRequested) {
                            console.warn("Rive: `enableGPUCanvas: true` was ignored because this RiveFile was imported without it. The mode is fixed at import: construct the RiveFile with `enableGPUCanvas: true` to opt in.");
                        }
                        return [2 /*return*/];
                    case 3:
                        if (!this.deferredRenderer) {
                            console.warn("Rive: this RiveFile was imported with `enableGPUCanvas: true`, so this instance renders deferred even though `enableGPUCanvas` is false on the instance. An immediate renderer would drop the file's deferred resources and draw nothing.");
                        }
                        attachSession = renderer === null || renderer === void 0 ? void 0 : renderer.attachSession;
                        if (!(typeof attachSession !== "function")) return [3 /*break*/, 5];
                        // Offscreen renderers share one context across canvases, which a session
                        // cannot record for. An immediate copy of the file still renders.
                        console.warn("Rive: this renderer cannot replay a deferred session (`useOffscreenRenderer` is not supported with deferred rendering). Re-importing the file in immediate mode for this instance.");
                        return [4 /*yield*/, file.reimport(false)];
                    case 4:
                        immediate = _d.sent();
                        if (this.destroyed) {
                            // cleanup() ran while we were importing; nothing will use this copy.
                            immediate.destroyIfUnused();
                            return [2 /*return*/];
                        }
                        this.riveFile = immediate;
                        this.ownsRiveFile = true;
                        if (ownsFile) {
                            // Nothing else can reach the deferred import we just walked away from.
                            file.destroyIfUnused();
                        }
                        return [2 /*return*/];
                    case 5:
                        // Never re-offered once claimed, even if that renderer is gone: the
                        // resources the session's stream refers to died with it.
                        if (!file.sessionClaimed && attachSession.call(renderer, session)) {
                            file.claimSession();
                            return [2 /*return*/];
                        }
                        // Bound to another instance. Re-import from the retained buffer into a
                        // session of our own.
                        file.warnBoundElsewhereOnce();
                        return [4 /*yield*/, this.attachDeferredCopy(file, renderer)];
                    case 6:
                        _a = _d.sent(), copy = _a.copy, attached = _a.attached;
                        if (attached || this.destroyed) {
                            return [2 /*return*/];
                        }
                        if (deferredOnly) {
                            console.warn("Rive: could not attach the re-imported file's deferred session to this canvas, which draws on the replay worker and has no immediate fallback.");
                            return [2 /*return*/];
                        }
                        // The copy's session could not take this canvas either (this renderer
                        // already holds one). An immediate re-import still renders; a deferred file
                        // on an immediate renderer would drop its resources and draw nothing.
                        console.warn("Rive: could not attach the re-imported file's deferred session to this canvas; falling back to immediate rendering for this instance.");
                        // If a leftover session is why the attach failed, it would keep routing
                        // the immediate file's draws into its recorder, which drops them.
                        (_c = renderer.detachSession) === null || _c === void 0 ? void 0 : _c.call(renderer);
                        return [4 /*yield*/, file.reimport(false)];
                    case 7:
                        fallback = _d.sent();
                        // The deferred copy was only ever ours, so it always goes.
                        copy.destroyIfUnused();
                        if (this.destroyed) {
                            fallback.destroyIfUnused();
                            return [2 /*return*/];
                        }
                        this.riveFile = fallback;
                        this.ownsRiveFile = true;
                        if (ownsFile) {
                            file.destroyIfUnused();
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    // Reloads what this instance was playing. State the reload does not carry,
    // such as a view model instance bound by hand, starts over.
    Rive.prototype.reloadForRestoredContext = function () {
        // A copy re-imported for this instance kept no source to reload from.
        var riveFile = this.ownsRiveFile ? undefined : this.riveFile;
        if (!this.src && !this.buffer && !riveFile) {
            this.stopRendering();
            if (!Rive.replayContextLostWarned) {
                Rive.replayContextLostWarned = true;
                console.warn("Rive: the replay worker's WebGL context was restored, but this instance has no `src` or `buffer` to reload from, so its canvas stays blank.");
            }
            return;
        }
        this.load({
            src: this.src,
            buffer: this.buffer,
            riveFile: riveFile,
            artboard: this.activeArtboard,
            animations: this.playingAnimationNames.concat(this.pausedAnimationNames),
            stateMachines: this.playingStateMachineNames.concat(this.pausedStateMachineNames),
            autoplay: this.isPlaying,
            autoBind: this._viewModelInstance !== null,
            enableGPUCanvas: this.deferredRenderer,
        });
    };
    /**
     * Re-imports `file` deferred and attaches the copy's session to `renderer`.
     * The copy becomes this instance's file either way, unless the instance was
     * destroyed while it imported.
     */
    Rive.prototype.attachDeferredCopy = function (file, renderer) {
        return __awaiter(this, void 0, void 0, function () {
            var copy, copySession, attached;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, file.reimport(true)];
                    case 1:
                        copy = _b.sent();
                        if (this.destroyed) {
                            // The renderer was deleted while we imported; attaching to it would hand
                            // embind a deleted object.
                            copy.destroyIfUnused();
                            return [2 /*return*/, { copy: copy, attached: false }];
                        }
                        this.riveFile = copy;
                        this.ownsRiveFile = true;
                        copySession = copy.deferredSession;
                        attached = copySession !== null && ((_a = renderer.attachSession) === null || _a === void 0 ? void 0 : _a.call(renderer, copySession)) === true;
                        if (attached) {
                            copy.claimSession();
                        }
                        return [2 /*return*/, { copy: copy, attached: attached }];
                }
            });
        });
    };
    // Initialize for playback
    Rive.prototype.initArtboard = function (artboardName, animationNames, stateMachineNames, autoplay, autoBind) {
        var _this = this;
        if (!this.file) {
            return;
        }
        // Fetch the artboard
        var rootArtboard = artboardName
            ? this.file.artboardByName(artboardName)
            : this.file.defaultArtboard();
        // Check we have a working artboard
        if (!rootArtboard) {
            throw new RiveError("Invalid artboard name or no default artboard");
        }
        this.artboard = rootArtboard;
        rootArtboard.volume = this._volume * audioManager.systemVolume;
        // A new artboard has to be drawn, so a settled loop restarts.
        this.wake();
        // Initialize the animator
        this.animator = new Animator(this.runtime, this.artboard, this.eventManager);
        this.animator.onInputChange = function () { return _this.wake(); };
        // Initialize the animations; as loaded hasn't happened yet, we need to
        // suppress firing the play/pause events until the load event has fired. To
        // do this we tell the animator to suppress firing events, and add event
        // firing to the task queue.
        var instanceNames;
        if (animationNames.length > 0 || stateMachineNames.length > 0) {
            instanceNames = animationNames.concat(stateMachineNames);
            this.animator.initLinearAnimations(animationNames, autoplay);
            this.animator.initStateMachines(stateMachineNames, autoplay, this._semanticsActive);
        }
        else {
            instanceNames = [this.animator.atLeastOne(autoplay, false, this._semanticsActive)];
        }
        // Queue up firing the playback events
        this.taskQueue.add({
            event: {
                type: autoplay ? EventType.Play : EventType.Pause,
                data: instanceNames,
            },
        });
        if (autoBind) {
            // Set the main view model instance (if the artboard has one)...
            var viewModel = this.file.defaultArtboardViewModel(rootArtboard);
            if (viewModel !== null) {
                var runtimeInstance = viewModel.defaultInstance();
                if (runtimeInstance !== null) {
                    var viewModelInstance = new ViewModelInstance(runtimeInstance, null);
                    (0,_utils__WEBPACK_IMPORTED_MODULE_3__.createFinalization)(viewModelInstance, viewModelInstance.runtimeInstance);
                    this.setViewModelInstance(viewModelInstance);
                }
            }
            // ...and a default instance for each global view model (no longer
            // auto-created by the runtime), then apply everything in one rebind.
            for (var _i = 0, _a = this.file.globalViewModelNames(); _i < _a.length; _i++) {
                var name_1 = _a[_i];
                var globalViewModel = this.file.viewModelByName(name_1);
                if (globalViewModel !== null) {
                    var instance = new ViewModel(globalViewModel).defaultInstance();
                    if (instance !== null) {
                        this.setGlobalViewModelInstance(name_1, instance);
                    }
                }
            }
            this.bind();
        }
    };
    // Draws the current artboard frame
    Rive.prototype.drawFrame = function () {
        var _a, _b;
        // A settled instance resumes its loop from this frame, and a frame that
        // called this from a callback doesn't settle.
        this.removeFromSettledInstances();
        this._wakeGeneration++;
        if ((_a = document === null || document === void 0 ? void 0 : document.timeline) === null || _a === void 0 ? void 0 : _a.currentTime) {
            if (this.loaded && this.artboard && !this.frameRequestId) {
                this.draw(null);
                (_b = this.runtime) === null || _b === void 0 ? void 0 : _b.resolveAnimationFrame();
            }
        }
        else {
            this.scheduleRendering();
        }
    };
    // The renderer shrank the canvas from width x height because it can't draw
    // it at that size (WebGPU, past the device's texture limit). Bounds taken
    // from the canvas follow, so the artboard is laid out for the size drawn.
    Rive.prototype.followRendererResize = function (width, height) {
        // Measured against the size asked for, so repeated shrinks don't compound,
        // and along the longer side, where the fit's rounding matters least.
        this._sizeLimitedCanvas = {
            width: this.canvas.width,
            height: this.canvas.height,
            scale: Math.max(this.canvas.width, this.canvas.height) /
                Math.max(width, height),
        };
        this._overlayTransformDirty = true;
        this.reportDisplayScale();
        if (!this._layout) {
            return;
        }
        var _a = this._layout, minX = _a.minX, minY = _a.minY, maxX = _a.maxX, maxY = _a.maxY;
        if (minX === 0 && minY === 0 && maxX === width && maxY === height) {
            this.resizeToCanvas();
            this._currentCanvasWidth = this.canvas.width;
            this._currentCanvasHeight = this.canvas.height;
        }
    };
    Rive.prototype._canvasSizeChanged = function () {
        var changed = false;
        if (this.canvas) {
            if (this.canvas.width !== this._currentCanvasWidth) {
                this._currentCanvasWidth = this.canvas.width;
                changed = true;
            }
            if (this.canvas.height !== this._currentCanvasHeight) {
                this._currentCanvasHeight = this.canvas.height;
                changed = true;
            }
        }
        return changed;
    };
    // Content the artboard's change flag cannot see: ore and GPU canvas commands
    // scripts record straight into the session. Must be read before the renderer
    // clears — clearing marks the stream, so a later read is true every frame.
    Rive.prototype._deferredWorkPending = function () {
        var _a, _b, _c;
        return (_c = (_b = (_a = this.riveFile) === null || _a === void 0 ? void 0 : _a.deferredSession) === null || _b === void 0 ? void 0 : _b.recordedThisFrame()) !== null && _c !== void 0 ? _c : false;
    };
    /** Rive can move focus on its own, so reconcile the text session and DOM focus each frame. */
    Rive.prototype.pollFocusState = function () {
        this.ensureKeyboardInteractions();
        var ki = this._keyboardInteractions;
        var activeSm = ki ? this.focusStateMachine : undefined;
        if (!ki || !activeSm || !(this.canvas instanceof HTMLCanvasElement)) {
            this._prevHasFocus = false;
            this._prevWantsTextInputSession = false;
            return;
        }
        var _a = activeSm.focusState(), hasFocus = _a.hasFocus, expectsTextInput = _a.expectsTextInput;
        this.syncTextInputSession(ki, this.wantsTextInputSession(expectsTextInput));
        this.syncRiveFocus(ki, this.canvas, hasFocus);
    };
    /** Begin/end the text session on wantsSession edges; decorate the proxy while it has DOM focus. */
    Rive.prototype.syncTextInputSession = function (ki, wantsSession) {
        var host = ki.editingHost;
        var overlay = this._accessibilityOverlay;
        if (wantsSession) {
            var began = !this._prevWantsTextInputSession;
            if (began) {
                // In-domain or opted-in only; during pointer-down, pointer-up focuses instead.
                var focusProxy = !this._inPointerDownDrain &&
                    (ki.isInFocusDomain(document.activeElement) ||
                        !!this._focusOptions.allowFocusInterrupt);
                ki.beginTextInputSession(focusProxy);
            }
            // The <input> proxy stands in for the semantic DOM field only while it holds DOM focus.
            if (overlay && this._semanticTree) {
                if (host.hasDomFocus()) {
                    overlay.syncEditingHost(this._semanticTree, host, began || !overlay.hasEditingHost());
                }
                else if (overlay.hasEditingHost()) {
                    overlay.releaseEditingHost(this._semanticTree, host);
                }
            }
        }
        else if (this._prevWantsTextInputSession) {
            // Overlay hand-off first, ahead of endTextInputSession's park-on-canvas fallback.
            overlay === null || overlay === void 0 ? void 0 : overlay.releaseEditingHost(this._semanticTree, host);
            ki.endTextInputSession();
        }
        this._prevWantsTextInputSession = wantsSession;
    };
    /** Mirror Rive's hasFocus into the keyboard session state and, on opt-in, canvas focus. */
    Rive.prototype.syncRiveFocus = function (ki, canvas, hasFocus) {
        if (hasFocus) {
            ki.notifyRiveFocused();
            // Pull focus from outside Rive only with allowFocusInterrupt.
            if (!this._prevHasFocus) {
                if (!ki.isInFocusDomain(document.activeElement) &&
                    this._focusOptions.allowFocusInterrupt) {
                    canvas.focus();
                }
                this._prevHasFocus = true;
            }
        }
        else {
            this._prevHasFocus = false;
            // Rive released focus internally (e.g. a state change): drop the Tab trap so the next
            // Tab leaves the canvas.
            if (ki.focusSessionState === _utils__WEBPACK_IMPORTED_MODULE_3__.FocusSessionState.RiveFocused) {
                ki.setFocusSessionState(_utils__WEBPACK_IMPORTED_MODULE_3__.FocusSessionState.NotFocused);
            }
        }
    };
    /**
     * Handles important sequence of reporting Rive events, advancing the state machine or animation, and invoking various callbacks
     * due to state changes, view model property changes, etc.
     *
     * @param elapsedTime time to advance the state machine by
     * @param frameTime the rAF timestamp; omitted by pointer drains, which skip gamepad polling.
     * @returns false when only state machines are playing and none has anything left to animate
     */
    Rive.prototype.advanceAndReportChanges = function (elapsedTime, frameTime) {
        var _a, _b, _c, _d;
        // - Advance non-paused animations by the elapsed number of seconds
        // - Advance any animations that require scrubbing
        // - Advance to the first frame even when autoplay is false
        var activeAnimations = this.animator.animations
            .filter(function (a) { return a.playing || a.needsScrub; })
            // The scrubbed animations must be applied first to prevent weird artifacts
            // if the playing animations conflict with the scrubbed animating attribuates.
            .sort(function (first) { return (first.needsScrub ? -1 : 1); });
        for (var _i = 0, activeAnimations_1 = activeAnimations; _i < activeAnimations_1.length; _i++) {
            var animation = activeAnimations_1[_i];
            animation.advance(elapsedTime);
            if (animation.instance.didLoop) {
                animation.loopCount += 1;
            }
            animation.apply(1.0);
        }
        // - Advance non-paused state machines by the elapsed number of seconds
        // - Advance to the first frame even when autoplay is false
        var activeStateMachines = this.animator.stateMachines.filter(function (a) { return a.playing; });
        var needsAdvance = activeAnimations.length > 0 || activeStateMachines.length === 0;
        // Gamepad input lands before this frame's advance.
        // Also, frameTime is not passed for other places this function is called (i.e. after pointer events)
        if (frameTime !== undefined) {
            (_a = this._gamepadInteractions) === null || _a === void 0 ? void 0 : _a.handleGamepadInputs(frameTime, (_b = this.gamepadStateMachine) === null || _b === void 0 ? void 0 : _b.instance);
        }
        // Instrument the first 3 frames so the Performance timeline shows precise
        // per-call latency for advance, draw, and flush without polluting the trace.
        var _perfFrame = this.enablePerfMarks && this.frameCount < 3 ? this.frameCount : -1;
        for (var _e = 0, activeStateMachines_1 = activeStateMachines; _e < activeStateMachines_1.length; _e++) {
            var stateMachine = activeStateMachines_1[_e];
            // Check for events before the current frame's state machine advance
            var numEventsReported = stateMachine.reportedEventCount();
            if (numEventsReported) {
                for (var i = 0; i < numEventsReported; i++) {
                    var event_1 = stateMachine.reportedEventAt(i);
                    if (event_1) {
                        if (event_1.type === RiveEventType.OpenUrl) {
                            this.eventManager.fire({
                                type: EventType.RiveEvent,
                                data: event_1,
                            });
                            // Handle the event side effect if explicitly enabled
                            if (this.automaticallyHandleEvents) {
                                var newAnchorTag = document.createElement("a");
                                var _f = event_1, url = _f.url, target = _f.target;
                                var sanitizedUrl = (0,_utils__WEBPACK_IMPORTED_MODULE_3__.sanitizeUrl)(url);
                                url && newAnchorTag.setAttribute("href", sanitizedUrl);
                                target && newAnchorTag.setAttribute("target", target);
                                if (sanitizedUrl && sanitizedUrl !== _utils__WEBPACK_IMPORTED_MODULE_3__.BLANK_URL) {
                                    newAnchorTag.click();
                                }
                            }
                        }
                        else {
                            this.eventManager.fire({
                                type: EventType.RiveEvent,
                                data: event_1,
                            });
                        }
                    }
                }
            }
            if (_perfFrame >= 0)
                performance.mark("rive:sm-advance:start:f".concat(_perfFrame));
            if (stateMachine.advanceAndApply(elapsedTime) !== false) {
                needsAdvance = true;
            }
            if (_perfFrame >= 0) {
                performance.mark("rive:sm-advance:end:f".concat(_perfFrame));
                performance.measure("rive:sm-advance:f".concat(_perfFrame), "rive:sm-advance:start:f".concat(_perfFrame), "rive:sm-advance:end:f".concat(_perfFrame));
            }
            if (this._semanticsActive) {
                var diff = stateMachine.drainSemanticsDiff();
                if (diff) {
                    if (!this._semanticTree) {
                        this._semanticTree = new _semantics__WEBPACK_IMPORTED_MODULE_2__.SemanticTreeModel();
                    }
                    this._semanticTree.applyDiff(diff);
                }
            }
        }
        // Update the accessibility overlay after all state machines have
        // been advanced and their diffs applied to the tree model.
        if (this._semanticsActive &&
            this._semanticTree &&
            activeStateMachines.length > 0 &&
            this.canvas instanceof HTMLCanvasElement) {
            if (!this._accessibilityOverlay) {
                var mainSm_1 = activeStateMachines[0];
                this._accessibilityOverlay = new _semantics__WEBPACK_IMPORTED_MODULE_2__.AccessibilityOverlay({
                    canvas: this.canvas,
                    instanceId: this._instanceId,
                    semanticsOptions: this.semanticsOptions,
                    allowFocusInterrupt: this._focusOptions.allowFocusInterrupt,
                    isEditingHostFocused: this.isEditingHostFocused,
                    fireAction: function (nodeId, actionType) {
                        mainSm_1.fireSemanticAction(nodeId, actionType);
                    },
                    requestFocus: function (nodeId) {
                        return mainSm_1.focusSemanticNode(nodeId);
                    },
                    clearFocus: function () {
                        return mainSm_1.clearFocus();
                    },
                });
            }
            var overlayChange = (_c = this._accessibilityOverlay) === null || _c === void 0 ? void 0 : _c.needsUpdate(this._semanticTree);
            if (overlayChange || this._overlayTransformDirty) {
                // Only recompute the artboard→canvas transform when something that
                // affects it changed (canvas geometry or a layout/dpr input). When only
                // the semantic tree changed we pass null and reuse the existing CSS
                // transform on the overlay container.
                var forwardMat = null;
                if ((overlayChange === null || overlayChange === void 0 ? void 0 : overlayChange.layoutChanged) || this._overlayTransformDirty) {
                    var fit_1 = this._layout.runtimeFit(this.runtime);
                    var alignment = this._layout.runtimeAlignment(this.runtime);
                    forwardMat = this.runtime.computeAlignment(fit_1, alignment, {
                        minX: this._layout.minX,
                        minY: this._layout.minY,
                        maxX: this._layout.maxX,
                        maxY: this._layout.maxY,
                    }, this.artboard.bounds, this.canvasPixelRatio * this._layout.layoutScaleFactor);
                    this._overlayTransformDirty = false;
                }
                this._accessibilityOverlay.update(this._semanticTree, forwardMat, this.canvasPixelRatio, this.artboard.bounds, overlayChange);
                forwardMat === null || forwardMat === void 0 ? void 0 : forwardMat.delete();
            }
        }
        // For linear animations that have been applied to the artboard, advance it
        // by the elapsed time.
        if (this.animator.stateMachines.length == 0) {
            this.artboard.advance(elapsedTime);
        }
        // Check for any animations that looped
        this.animator.handleLooping();
        // Check for any state machines that had a state change
        this.animator.handleStateChanges();
        // Report advanced time
        this.animator.handleAdvancing(elapsedTime);
        // Poll focus state to see whether or not to blur or pull up a virtual keyboard for any change to a text input node.
        this.pollFocusState();
        // Reattaches after reset(), which doesn't rerun setupRiveListeners. Runs after the
        // advance so a new state machine has its initial focus before input arrives.
        this.ensureGamepadInteractions();
        // Handle callbacks for main view model property changes
        (_d = this._viewModelInstance) === null || _d === void 0 ? void 0 : _d.handleCallbacks();
        // Handle callbacks for global view model property changes
        this._globalViewModelInstances.forEach(function (instance) {
            if (instance) {
                instance.handleCallbacks();
            }
        });
        return needsAdvance;
    };
    /**
     * Draw rendering loop; renders animation frames at the correct time interval.
     * @param time the rAF timestamp, or null to draw now without advancing
     */
    Rive.prototype.draw = function (time, onSecond) {
        var _a, _b, _c, _d, _e, _f;
        // Clear the frameRequestId, as we're now rendering a fresh frame
        this.frameRequestId = null;
        // load() tears the artboard down and re-inits asynchronously; a frame
        // queued before that lands here with nothing to draw.
        if (!this.artboard) {
            return;
        }
        // While settled, a timed frame only polls gamepads; pad input or an
        // out-of-frame draw wakes.
        if (this.isInSettledInstances) {
            var padInput = time !== null &&
                !!((_a = this._gamepadInteractions) === null || _a === void 0 ? void 0 : _a.handleGamepadInputs(time, (_b = this.gamepadStateMachine) === null || _b === void 0 ? void 0 : _b.instance));
            if (time !== null && !padInput) {
                if (this.needsNextFrame) {
                    this.scheduleRendering();
                }
                return;
            }
            this.removeFromSettledInstances();
        }
        // The replay worker's context came back empty, so everything it held has
        // to be recorded again through a fresh renderer and session.
        if (((_d = (_c = this.renderer) === null || _c === void 0 ? void 0 : _c.contextRestored) === null || _d === void 0 ? void 0 : _d.call(_c)) === true) {
            this.reloadForRestoredContext();
            return;
        }
        // The replay worker has yet to take the canvas or is still on earlier
        // frames. Waiting keeps its queue bounded, and the frame that follows
        // advances by the whole wait, so playback keeps time.
        if (((_f = (_e = this.renderer) === null || _e === void 0 ? void 0 : _e.acceptsFrame) === null || _f === void 0 ? void 0 : _f.call(_e)) === false) {
            this.scheduleRendering();
            return;
        }
        var before = performance.now();
        // Instrument the first 3 frames so the Performance timeline shows precise
        // per-call latency for advance, draw, and flush without polluting the trace.
        var _perfFrame = this.enablePerfMarks && this.frameCount < 3 ? this.frameCount : -1;
        var batch = Rive.batchStart;
        if (time !== null && batch.time !== time) {
            batch.time = time;
            batch.now = before;
        }
        // A frame queued during a long task is stamped inside it: start at now.
        if (!this.lastRenderTime && time !== null) {
            this.lastRenderTime = Math.max(time, batch.now);
        }
        else if (time !== null && time < this.lastRenderTime) {
            // The now-seed can lead the next stamp by a vsync; restart, don't freeze.
            this.lastRenderTime = time;
        }
        // Out-of-frame draws keep the clock: timeline time is frozen per task.
        var frameTime = time === null ? this.lastRenderTime : Math.max(time, this.lastRenderTime);
        // Handle the onSecond callback
        this.renderSecondTimer += frameTime - this.lastRenderTime;
        if (this.renderSecondTimer > 5000) {
            this.renderSecondTimer = 0;
            onSecond === null || onSecond === void 0 ? void 0 : onSecond();
        }
        // Calculate the elapsed time between frames in seconds
        var elapsedTime = (frameTime - this.lastRenderTime) / 1000;
        this.lastRenderTime = frameTime;
        var wakeGenerationAtFrameStart = this._wakeGeneration;
        var assetGenerationAtFrameStart = assetGeneration;
        var needsAdvance = this.advanceAndReportChanges(elapsedTime, time);
        var renderer = this.renderer;
        // Don't draw on a 0-size canvas; redraw once it has area. The observer
        // flags zero size late, so also check the surface itself.
        var hasSurface = this.canvas.width > 0 && this.canvas.height > 0;
        // A 0-second advance always reports work, so only a timed frame can settle.
        // A frame that can't draw, or that saw a wake during its callbacks, keeps going.
        // Deferred work must be read before the renderer clears below.
        var settles = this._enableSettling &&
            time !== null &&
            elapsedTime > 0 &&
            hasSurface &&
            !needsAdvance &&
            this._wakeGeneration === wakeGenerationAtFrameStart &&
            assetGeneration === assetGenerationAtFrameStart &&
            !this._deferredWorkPending();
        if (!hasSurface) {
            this._needsRedraw = true;
        }
        if (!this._hasZeroSize && hasSurface) {
            // If there was no dirt on this frame, do not clear and draw. The deferred
            // term has to be read here, before `clear()` below: clearing opens the
            // session's recording window and marks its stream, so a read taken after
            // it reports every frame as dirty and nothing is ever skipped.
            if (this.drawOptimization == DrawOptimizationOptions.AlwaysDraw ||
                this.artboard.didChange() ||
                this._deferredWorkPending() ||
                this._needsRedraw ||
                this._canvasSizeChanged() ||
                this._needsFrames()) {
                // Canvas must be wiped to prevent artifacts
                renderer.clear();
                renderer.save();
                // Update the renderer alignment if necessary
                if (_perfFrame >= 0)
                    performance.mark("rive:align-renderer:start:f".concat(_perfFrame));
                this.alignRenderer();
                if (_perfFrame >= 0) {
                    performance.mark("rive:align-renderer:end:f".concat(_perfFrame));
                    performance.measure("rive:align-renderer:f".concat(_perfFrame), "rive:align-renderer:start:f".concat(_perfFrame), "rive:align-renderer:end:f".concat(_perfFrame));
                }
                if (_perfFrame >= 0)
                    performance.mark("rive:artboard-draw:start:f".concat(_perfFrame));
                this.artboard.draw(renderer);
                if (_perfFrame >= 0) {
                    performance.mark("rive:artboard-draw:end:f".concat(_perfFrame));
                    performance.measure("rive:artboard-draw:f".concat(_perfFrame), "rive:artboard-draw:start:f".concat(_perfFrame), "rive:artboard-draw:end:f".concat(_perfFrame));
                }
                renderer.restore();
                if (_perfFrame >= 0)
                    performance.mark("rive:renderer-flush:start:f".concat(_perfFrame));
                renderer.flush();
                if (_perfFrame >= 0) {
                    performance.mark("rive:renderer-flush:end:f".concat(_perfFrame));
                    performance.measure("rive:renderer-flush:f".concat(_perfFrame), "rive:renderer-flush:start:f".concat(_perfFrame), "rive:renderer-flush:end:f".concat(_perfFrame));
                }
                this._needsRedraw = false;
            }
        }
        // Add duration to create frame to durations array
        this.frameCount++;
        var after = performance.now();
        this.frameTimes.push(after);
        this.durations.push(after - before);
        while (this.frameTimes[0] <= after - 1000) {
            this.frameTimes.shift();
            this.durations.shift();
        }
        // Frames keep coming, paused or not, until replay is done with builds.
        var needsFrames = this._needsFrames();
        // Calling requestAnimationFrame will rerun draw() at the correct rate:
        // https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Basic_animations
        if (this.animator.isPlaying) {
            if (settles && !needsFrames) {
                this.addToSettledInstances();
                // A wake restarts from elapsedTime 0 instead of the time spent settled.
                this.lastRenderTime = 0;
            }
            if (this.needsNextFrame) {
                // Request a new rendering frame
                this.scheduleRendering();
            }
        }
        else if (this.animator.isPaused) {
            // Reset the end time so on playback it starts at the correct frame
            this.lastRenderTime = 0;
        }
        else if (this.animator.isStopped) {
            // Reset animation instances, artboard and time
            // TODO: implement this properly when we have instancing
            // this.initArtboard();
            // this.drawFrame();
            this.lastRenderTime = 0;
        }
        // With no surface nothing replays, so the resize that restores it redraws.
        var canReplay = hasSurface && !this._hasZeroSize;
        if (needsFrames && canReplay && !this._explicitlyStoppedRendering) {
            this.scheduleRendering();
        }
    };
    /**
     * Align the renderer
     */
    Rive.prototype.alignRenderer = function () {
        var _a = this, renderer = _a.renderer, runtime = _a.runtime, _layout = _a._layout, artboard = _a.artboard;
        // Align things up safe in the knowledge we can restore if changed
        renderer.align(_layout.runtimeFit(runtime), _layout.runtimeAlignment(runtime), {
            minX: _layout.minX,
            minY: _layout.minY,
            maxX: _layout.maxX,
            maxY: _layout.maxY,
        }, artboard.bounds, this.canvasPixelRatio * _layout.layoutScaleFactor);
    };
    Object.defineProperty(Rive.prototype, "fps", {
        get: function () {
            return this.durations.length;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "frameTime", {
        get: function () {
            if (this.durations.length === 0) {
                return 0;
            }
            return (this.durations.reduce(function (a, b) { return a + b; }, 0) / this.durations.length).toFixed(4);
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Cleans up all Wasm-generated objects that need to be manually destroyed:
     * artboard instances, animation instances, state machine instances,
     * renderer instance, file and runtime.
     *
     * Once this is called, you will need to initialise a new instance of the
     * Rive class
     */
    Rive.prototype.cleanup = function () {
        var _this = this;
        var _a, _b, _c, _d;
        if (this._enableSettling && !this.destroyed) {
            settlingEnabledInstanceCount--;
        }
        this.destroyed = true;
        this.removeFromSettledInstances();
        // Stop the renderer if it hasn't already been stopped.
        this.stopRendering();
        // Make the GL context backing this renderer current before any WASM teardown
        // that frees GPU resources. Binding here covers the artboard/file deletes;
        // deleteRiveRenderer() re-binds for the renderer's own delete. No-op on the
        // canvas2d build
        (_b = (_a = this.renderer) === null || _a === void 0 ? void 0 : _a.bindContext) === null || _b === void 0 ? void 0 : _b.call(_a);
        // Clean up any artboard, animation or state machine instances.
        this.cleanupInstances();
        // Remove from observer
        if (this._observed !== null) {
            observers.remove(this._observed);
        }
        this.removeRiveListeners();
        // The file and its session go before the renderer: the session's replay
        // state lives in the renderer's context. But the renderer must let go of
        // the session first — its detach handle dies with session.delete(), and a
        // later detach would pass embind a deleted object.
        if (this.renderer) {
            (_d = (_c = this.renderer).detachSession) === null || _d === void 0 ? void 0 : _d.call(_c);
        }
        this.releaseCurrentRiveFile(/* isTeardown */ true);
        this.riveFile = null;
        this.deleteRiveRenderer();
        if (this._audioEventListener !== null) {
            audioManager.remove(this._audioEventListener);
            this._audioEventListener = null;
        }
        if (this._pageVisibilityHandler) {
            document.removeEventListener('visibilitychange', this._pageVisibilityHandler);
            this._pageVisibilityHandler = null;
        }
        this.releaseViewModelInstance(this._viewModelInstance);
        this._viewModelInstance = null;
        this._globalViewModelInstances.forEach(function (instance) {
            return _this.releaseViewModelInstance(instance);
        });
        this._globalViewModelInstances.clear();
        this._dataEnums = null;
    };
    /**
     * Drops this instance's hold on `this.riveFile`. A reference taken through
     * getInstance() is given back; a file we imported but never referenced is
     * released outright so its session goes with it. A caller-supplied file we
     * never referenced is left alone.
     *
     * `isTeardown` distinguishes cleanup() from a reload. Teardown always hands
     * the reference back, as it always has. A reload must not do that for a
     * caller-supplied file: a RiveFile carries no reference for its creator, so
     * releasing here would take the last one and destroy a file the caller still
     * holds.
     */
    Rive.prototype.releaseCurrentRiveFile = function (isTeardown) {
        var _a, _b;
        if (this.file) {
            if (isTeardown || this.ownsRiveFile) {
                (_a = this.riveFile) === null || _a === void 0 ? void 0 : _a.cleanup();
            }
            this.file = null;
        }
        else if (this.ownsRiveFile) {
            (_b = this.riveFile) === null || _b === void 0 ? void 0 : _b.destroyIfUnused();
        }
    };
    /**
     * Cleans up the Renderer object. Only call this API if you no longer
     * need to render Rive content in your session.
     */
    Rive.prototype.deleteRiveRenderer = function () {
        var _a, _b;
        if (this.renderer) {
            // A session outliving this renderer has to stop pointing at it, and its
            // replay state has to drop while this context is still alive. No-op when
            // nothing was ever attached.
            (_b = (_a = this.renderer).detachSession) === null || _b === void 0 ? void 0 : _b.call(_a);
            this.renderer.delete();
        }
        this.renderer = null;
    };
    Object.defineProperty(Rive.prototype, "deferredRendererActive", {
        /**
         * @experimental This API is early and may encounter breaking behavior change without a major version bump
         *
         * Whether this instance is rendering through a deferred session. False whenever
         * a fallback ran, whatever was requested.
         */
        get: function () {
            var _a, _b, _c;
            return (_c = (_b = (_a = this.renderer) === null || _a === void 0 ? void 0 : _a.deferredActive) === null || _b === void 0 ? void 0 : _b.call(_a)) !== null && _c !== void 0 ? _c : false;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "pendingShaderBuilds", {
        /**
         * @experimental This API is early and may encounter breaking behavior change without a major version bump
         *
         * Pipelines this content made that are still building on WebGL; 0 where
         * builds don't run in the background or the context failed or was lost.
         * Else above 0 until a frame needing them draws, a lane's held frame aside.
         */
        get: function () {
            var _a, _b, _c;
            return (_c = (_b = (_a = this.renderer) === null || _a === void 0 ? void 0 : _a.pendingShaderBuilds) === null || _b === void 0 ? void 0 : _b.call(_a)) !== null && _c !== void 0 ? _c : 0;
        },
        enumerable: false,
        configurable: true
    });
    // Builds, a held frame's redraw, or GL cleanup still need frames.
    Rive.prototype._needsFrames = function () {
        var _a, _b, _c;
        return (_c = (_b = (_a = this.renderer) === null || _a === void 0 ? void 0 : _a.needsFrames) === null || _b === void 0 ? void 0 : _b.call(_a)) !== null && _c !== void 0 ? _c : false;
    };
    /**
     * Cleans up any Wasm-generated objects that need to be manually destroyed:
     * artboard instances, animation instances, state machine instances.
     *
     * Once this is called, things will need to be reinitialized or bad things
     * might happen.
     */
    Rive.prototype.cleanupInstances = function () {
        var _a;
        if (this.eventCleanup !== null) {
            this.eventCleanup();
        }
        this.cleanupKeyboardInteractions();
        this.cleanupGamepadInteractions();
        // Tear down semantics before deleting state machines — the overlay's action
        // closures point at instances that stop() is about to free.
        this.cleanupSemantics();
        // Delete all animation and state machine instances synchronously via the
        // animator
        (_a = this.animator) === null || _a === void 0 ? void 0 : _a.stop();
        if (this.artboard) {
            this.artboard.delete();
            this.artboard = null;
        }
    };
    /**
     * Tries to query the setup Artboard for a text run node with the given name.
     *
     * @param textRunName - Name of the text run node associated with a text object
     * @returns - TextValueRun node or undefined if the text run cannot be queried
     */
    Rive.prototype.retrieveTextRun = function (textRunName) {
        var _a;
        if (!textRunName) {
            console.warn("No text run name provided");
            return;
        }
        if (!this.artboard) {
            console.warn("Tried to access text run, but the Artboard is null");
            return;
        }
        var textRun = this.artboard.textRun(textRunName);
        if (!textRun) {
            console.warn("Could not access a text run with name '".concat(textRunName, "' in the '").concat((_a = this.artboard) === null || _a === void 0 ? void 0 : _a.name, "' Artboard. Note that you must rename a text run node in the Rive editor to make it queryable at runtime."));
            return;
        }
        return textRun;
    };
    /**
     * Returns a string from a given text run node name, or undefined if the text run
     * cannot be queried.
     *
     * @deprecated Text run APIs are deprecated: use data binding instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#updating-text-runs-at-runtime}
     * for how to migrate.
     * @param textRunName - Name of the text run node associated with a text object
     * @returns - String value of the text run node or undefined
     */
    Rive.prototype.getTextRunValue = function (textRunName) {
        warnOnce(DeprecationKeys.textRuns, textRunsDeprecationWarning);
        var textRun = this.retrieveTextRun(textRunName);
        return textRun ? textRun.text : undefined;
    };
    /**
     * Sets a text value for a given text run node name if possible
     *
     * @deprecated Text run APIs are deprecated: use data binding instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#updating-text-runs-at-runtime}
     * for how to migrate.
     * @param textRunName - Name of the text run node associated with a text object
     * @param textRunValue - String value to set on the text run node
     */
    Rive.prototype.setTextRunValue = function (textRunName, textRunValue) {
        this.wake();
        warnOnce(DeprecationKeys.textRuns, textRunsDeprecationWarning);
        var textRun = this.retrieveTextRun(textRunName);
        if (textRun) {
            textRun.text = textRunValue;
        }
    };
    /**
     * Warns when playback-control names match linear animations in the
     * Animator's instanced context; state machine playback remain supported.
     *
     * Remove for v3 release
     */
    Rive.prototype.warnIfLinearAnimationNames = function (names, methodName) {
        if (this.animator &&
            this.animator.animations.some(function (a) { return names.includes(a.name); })) {
            warnDeprecatedAnimationNames(methodName);
        }
    };
    /**
     * Plays specified animations or state machines; if none specified, it
     * unpauses everything.
     * @param animationNames Animation or state machine name(s) to play.
     *
     * Deprecated usage: passing linear animation names (control playback with a
     * state machine instead) and passing an array of names (this parameter
     * becomes a single string in the next major version).
     */
    Rive.prototype.play = function (animationNames, autoplay) {
        var _this = this;
        warnIfNamesArray(animationNames, "play");
        var names = mapToStringArray(animationNames);
        // If the file's not loaded, queue up the play
        if (!this.readyForPlaying) {
            this.taskQueue.add({
                action: function () { return _this.play(animationNames, autoplay); },
            });
            return;
        }
        this.animator.play(names);
        this.warnIfLinearAnimationNames(names, "play");
        this.syncSemanticsOnStateMachines();
        if (this.eventCleanup) {
            this.eventCleanup();
        }
        this.cleanupKeyboardInteractions();
        this.setupRiveListeners();
        this.startRendering();
    };
    /**
     * Pauses specified animations or state machines; if none specified, pauses
     * all.
     * @param animationNames Animation or state machine name(s) to pause.
     *
     * Deprecated usage: passing linear animation names (control playback with a
     * state machine instead) and passing an array of names (this parameter
     * becomes a single string in the next major version).
     */
    Rive.prototype.pause = function (animationNames) {
        var _this = this;
        warnIfNamesArray(animationNames, "pause");
        var names = mapToStringArray(animationNames);
        // If the file's not loaded, early out, nothing to pause
        if (!this.readyForPlaying) {
            this.taskQueue.add({
                action: function () { return _this.pause(animationNames); },
            });
            return;
        }
        if (this.eventCleanup) {
            this.eventCleanup();
        }
        this.cleanupKeyboardInteractions();
        this.animator.pause(names);
        this.removeFromSettledInstancesIfNotPlaying();
        this.warnIfLinearAnimationNames(names, "pause");
    };
    /**
     * Scrubs specified animations to the given time; if none specified, scrubs
     * all of them.
     * @deprecated `scrub()` will be removed in a future major version: use a
     * state machine to control playback instead
     */
    Rive.prototype.scrub = function (animationNames, value) {
        var _this = this;
        warnOnce(DeprecationKeys.scrub, "`scrub()` is deprecated and will be removed in a future major version: " +
            "use a state machine to control playback instead.");
        var names = mapToStringArray(animationNames);
        // If the file's not loaded, early out, nothing to pause
        if (!this.readyForPlaying) {
            this.taskQueue.add({
                action: function () { return _this.scrub(animationNames, value); },
            });
            return;
        }
        // Scrub the animation time; we draw a single frame here so that if
        // nothing's currently playing, the scrubbed animation is still rendered/
        this.animator.scrub(names, value || 0);
        this.drawFrame();
    };
    /**
     * Stops specified animations or state machines; if none specified, stops
     * them all.
     * @param animationNames Animation or state machine name(s) to stop.
     *
     * Deprecated usage: passing linear animation names (control playback with a
     * state machine instead) and passing an array of names (this parameter
     * becomes a single string in the next major version).
     */
    Rive.prototype.stop = function (animationNames) {
        var _this = this;
        warnIfNamesArray(animationNames, "stop");
        var names = mapToStringArray(animationNames);
        // If the file's not loaded, early out, nothing to pause
        if (!this.readyForPlaying) {
            this.taskQueue.add({
                action: function () { return _this.stop(animationNames); },
            });
            return;
        }
        this.warnIfLinearAnimationNames(names, "stop");
        // If there is no artboard, this.animator will be undefined
        if (this.animator) {
            this.animator.stop(names);
        }
        if (this.eventCleanup) {
            this.eventCleanup();
        }
        this.cleanupKeyboardInteractions();
        this.cleanupSemantics();
        this.removeFromSettledInstancesIfNotPlaying();
    };
    /**
     * Resets the animation
     * @param artboard the name of the artboard, or default if none given
     * @param stateMachine the name of the state machine for playback
     * @param autoplay whether to autoplay when reset, defaults to false
     *
     */
    Rive.prototype.reset = function (params) {
        var _a, _b;
        // Get the current artboard, animations, state machines, and playback states
        var artBoardName = params === null || params === void 0 ? void 0 : params.artboard;
        var _c = resolveStartingPlayback({
            stateMachine: params === null || params === void 0 ? void 0 : params.stateMachine,
            animations: params === null || params === void 0 ? void 0 : params.animations,
            stateMachines: params === null || params === void 0 ? void 0 : params.stateMachines,
        }), animationNames = _c.startingAnimationNames, stateMachineNames = _c.startingStateMachineNames;
        var autoplay = (_a = params === null || params === void 0 ? void 0 : params.autoplay) !== null && _a !== void 0 ? _a : false;
        var autoBind = (_b = params === null || params === void 0 ? void 0 : params.autoBind) !== null && _b !== void 0 ? _b : false;
        // Stop everything and clean up
        this.cleanupInstances();
        // Reinitialize an artboard instance with the state
        this.initArtboard(artBoardName, animationNames, stateMachineNames, autoplay, autoBind);
        // Only drain the task queue once playback commands can execute; tasks
        // queued before then re-add themselves in a loop.
        if (this.readyForPlaying) {
            this.taskQueue.process();
        }
    };
    // Loads a new Rive file, keeping listeners in place
    Rive.prototype.load = function (params) {
        // Before stop(), so a call with no source leaves playback running.
        if (!params.src && !params.buffer && !params.riveFile) {
            throw new RiveError(Rive.missingErrorMessage);
        }
        // Stop all animations
        this.stop();
        // Reinitialize
        this.init(params);
    };
    Object.defineProperty(Rive.prototype, "layout", {
        /**
         * Returns the current layout. Note that layout should be treated as
         * immutable. If you want to change the layout, create a new one use the
         * layout setter
         */
        get: function () {
            return this._layout;
        },
        // Sets a new layout
        set: function (layout) {
            this.wake();
            this._layout = layout;
            this.reportDisplayScale();
            // Fit/alignment/bounds feed the overlay transform.
            this._overlayTransformDirty = true;
            // If the maxX or maxY are 0, then set them to the canvas width and height
            if (!layout.maxX || !layout.maxY) {
                this.resizeToCanvas();
            }
            if (this.loaded && !this.animator.isPlaying) {
                this.drawFrame();
            }
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Sets the layout bounds to the current canvas size; this is typically called
     * when the canvas is resized
     */
    Rive.prototype.resizeToCanvas = function () {
        this.wake();
        this._layout = this.layout.copyWith({
            minX: 0,
            minY: 0,
            maxX: this.canvas.width,
            maxY: this.canvas.height,
        });
        // Layout bounds feed the overlay transform.
        this._overlayTransformDirty = true;
    };
    /**
     * Accounts for devicePixelRatio as a multiplier to render the size of the canvas drawing surface.
     * Uses the size of the backing canvas to set new width/height attributes. Need to re-render
     * and resize the layout to match the new drawing surface afterwards.
     * Useful function for consumers to include in a window resize listener.
     *
     * This method will set the {@link devicePixelRatioUsed} property.
     *
     * Optionally, you can provide a {@link customDevicePixelRatio} to provide a
     * custom value.
     */
    Rive.prototype.resizeDrawingSurfaceToCanvas = function (customDevicePixelRatio) {
        if (this.canvas instanceof HTMLCanvasElement && !!window) {
            var _a = this.canvas.getBoundingClientRect(), width = _a.width, height = _a.height;
            var dpr = customDevicePixelRatio || window.devicePixelRatio || 1;
            this.canvas.width = dpr * width;
            this.canvas.height = dpr * height;
            // After sizing, so the scale it reports reads the canvas's new size.
            this.devicePixelRatioUsed = dpr;
            this._needsRedraw = true;
            this.resizeToCanvas();
            if (this.layout.fit === Fit.Layout && this.artboard) {
                var scaleFactor = this._layout.layoutScaleFactor;
                this.artboard.width = width / scaleFactor;
                this.artboard.height = height / scaleFactor;
            }
            this.drawFrame();
        }
    };
    Object.defineProperty(Rive.prototype, "source", {
        // Returns the animation source, which may be undefined
        get: function () {
            return this.src;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "activeArtboard", {
        /**
         * Returns the name of the active artboard
         */
        get: function () {
            return this.artboard ? this.artboard.name : "";
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "semanticTree", {
        /**
         * Returns the semantic tree model when semantics are enabled, or null.
         * The overlay and external consumers use this to inspect the
         * current state of the semantic tree.
         */
        get: function () {
            return this._semanticTree;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "accessibilityOverlay", {
        /**
         * Returns the accessibility overlay when semantics are enabled, or null.
         * External consumers can use this to inspect the
         * current state of the accessibility overlay for this instance.
         */
        get: function () {
            return this._accessibilityOverlay;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "animationNames", {
        // Returns a list of animation names on the chosen artboard
        get: function () {
            // If the file's not loaded, we got nothing to return
            if (!this.loaded || !this.artboard) {
                return [];
            }
            var animationNames = [];
            for (var i = 0; i < this.artboard.animationCount(); i++) {
                animationNames.push(this.artboard.animationByIndex(i).name);
            }
            return animationNames;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "stateMachineNames", {
        /**
         * Returns a list of state machine names from the current artboard
         */
        get: function () {
            // If the file's not loaded, we got nothing to return
            if (!this.loaded || !this.artboard) {
                return [];
            }
            var stateMachineNames = [];
            for (var i = 0; i < this.artboard.stateMachineCount(); i++) {
                stateMachineNames.push(this.artboard.stateMachineByIndex(i).name);
            }
            return stateMachineNames;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Returns the inputs for the specified instanced state machine, or an empty
     * list if the name is invalid or the state machine is not instanced. Returns
     * undefined if the file is not loaded yet.
     *
     * @deprecated State machine inputs are deprecated: use data binding
     * properties instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}
     * for how to migrate.
     * @param name the state machine name
     * @returns the inputs for the named state machine or undefined
     */
    Rive.prototype.stateMachineInputs = function (name) {
        warnOnce(DeprecationKeys.stateMachineInputs, stateMachineInputsDeprecationWarning);
        // If the file's not loaded, early out, nothing to pause
        if (!this.loaded) {
            return;
        }
        var stateMachine = this.animator.stateMachines.find(function (m) { return m.name === name; });
        return stateMachine === null || stateMachine === void 0 ? void 0 : stateMachine.inputs;
    };
    // Returns the input with the provided name at the given path
    Rive.prototype.retrieveInputAtPath = function (name, path) {
        if (!name) {
            console.warn("No input name provided for path '".concat(path, "'"));
            return;
        }
        if (!this.artboard) {
            console.warn("Tried to access input: '".concat(name, "', at path: '").concat(path, "', but the Artboard is null"));
            return;
        }
        var input = this.artboard.inputByPath(name, path);
        if (!input) {
            console.warn("Could not access an input with name: '".concat(name, "', at path:'").concat(path, "'"));
            return;
        }
        return input;
    };
    /**
     * Set the boolean input with the provided name at the given path with value
     * @deprecated State machine inputs are deprecated: use data binding
     * properties instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}
     * for how to migrate.
     * @param input the state machine input name
     * @param value the value to set the input to
     * @param path the path the input is located at an artboard level
     */
    Rive.prototype.setBooleanStateAtPath = function (inputName, value, path) {
        this.wake();
        warnOnce(DeprecationKeys.stateMachineInputs, stateMachineInputsDeprecationWarning);
        var input = this.retrieveInputAtPath(inputName, path);
        if (!input)
            return;
        if (input.type === StateMachineInputType.Boolean) {
            input.asBool().value = value;
        }
        else {
            console.warn("Input with name: '".concat(inputName, "', at path:'").concat(path, "' is not a boolean"));
        }
    };
    /**
     * Set the number input with the provided name at the given path with value
     * @deprecated State machine inputs are deprecated: use data binding
     * properties instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}
     * for how to migrate.
     * @param input the state machine input name
     * @param value the value to set the input to
     * @param path the path the input is located at an artboard level
     */
    Rive.prototype.setNumberStateAtPath = function (inputName, value, path) {
        this.wake();
        warnOnce(DeprecationKeys.stateMachineInputs, stateMachineInputsDeprecationWarning);
        var input = this.retrieveInputAtPath(inputName, path);
        if (!input)
            return;
        if (input.type === StateMachineInputType.Number) {
            input.asNumber().value = value;
        }
        else {
            console.warn("Input with name: '".concat(inputName, "', at path:'").concat(path, "' is not a number"));
        }
    };
    /**
     * Fire the trigger with the provided name at the given path
     * @deprecated State machine inputs are deprecated: use data binding
     * properties instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}
     * for how to migrate.
     * @param input the state machine input name
     * @param path the path the input is located at an artboard level
     */
    Rive.prototype.fireStateAtPath = function (inputName, path) {
        this.wake();
        warnOnce(DeprecationKeys.stateMachineInputs, stateMachineInputsDeprecationWarning);
        var input = this.retrieveInputAtPath(inputName, path);
        if (!input)
            return;
        if (input.type === StateMachineInputType.Trigger) {
            input.asTrigger().fire();
        }
        else {
            console.warn("Input with name: '".concat(inputName, "', at path:'").concat(path, "' is not a trigger"));
        }
    };
    // Returns the TextValueRun object for the provided name at the given path
    Rive.prototype.retrieveTextAtPath = function (name, path) {
        if (!name) {
            console.warn("No text name provided for path '".concat(path, "'"));
            return;
        }
        if (!path) {
            console.warn("No path provided for text '".concat(name, "'"));
            return;
        }
        if (!this.artboard) {
            console.warn("Tried to access text: '".concat(name, "', at path: '").concat(path, "', but the Artboard is null"));
            return;
        }
        var text = this.artboard.textByPath(name, path);
        if (!text) {
            console.warn("Could not access text with name: '".concat(name, "', at path:'").concat(path, "'"));
            return;
        }
        return text;
    };
    /**
     * Retrieves the text value for a specified text run at a given path
     * @param textName The name of the text run
     * @param path The path to the text run within the artboard
     * @returns The text value of the text run, or undefined if not found
     *
     * @example
     * // Get the text value for a text run named "title" at one nested artboard deep
     * const titleText = riveInstance.getTextRunValueAtPath("title", "artboard1");
     *
     * @example
     * // Get the text value for a text run named "subtitle" within a nested group two artboards deep
     * const subtitleText = riveInstance.getTextRunValueAtPath("subtitle", "group/nestedGroup");
     *
     * @remarks
     * If the text run cannot be found at the specified path, a warning will be logged to the console.
     *
     * @deprecated Text run APIs are deprecated: use data binding instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#updating-text-runs-at-runtime}
     * for how to migrate.
     */
    Rive.prototype.getTextRunValueAtPath = function (textName, path) {
        warnOnce(DeprecationKeys.textRuns, textRunsDeprecationWarning);
        var run = this.retrieveTextAtPath(textName, path);
        if (!run) {
            console.warn("Could not get text with name: '".concat(textName, "', at path:'").concat(path, "'"));
            return;
        }
        return run.text;
    };
    /**
     * Sets the text value for a specified text run at a given path
     * @param textName The name of the text run
     * @param value The new text value to set
     * @param path The path to the text run within the artboard
     * @returns void
     *
     * @example
     * // Set the text value for a text run named "title" at one nested artboard deep
     * riveInstance.setTextRunValueAtPath("title", "New Title", "artboard1");
     *
     * @example
     * // Set the text value for a text run named "subtitle" within a nested group two artboards deep
     * riveInstance.setTextRunValueAtPath("subtitle", "New Subtitle", "group/nestedGroup");
     *
     * @remarks
     * If the text run cannot be found at the specified path, a warning will be logged to the console.
     *
     * @deprecated Text run APIs are deprecated: use data binding instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#updating-text-runs-at-runtime}
     * for how to migrate.
     */
    Rive.prototype.setTextRunValueAtPath = function (textName, value, path) {
        this.wake();
        warnOnce(DeprecationKeys.textRuns, textRunsDeprecationWarning);
        var run = this.retrieveTextAtPath(textName, path);
        if (!run) {
            console.warn("Could not set text with name: '".concat(textName, "', at path:'").concat(path, "'"));
            return;
        }
        run.text = value;
    };
    Object.defineProperty(Rive.prototype, "playingStateMachineNames", {
        // Returns a list of playing machine names
        get: function () {
            // If the file's not loaded, we got nothing to return
            if (!this.loaded) {
                return [];
            }
            return this.animator.stateMachines
                .filter(function (m) { return m.playing; })
                .map(function (m) { return m.name; });
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "playingAnimationNames", {
        // Returns a list of playing animation names
        get: function () {
            // If the file's not loaded, we got nothing to return
            if (!this.loaded) {
                return [];
            }
            return this.animator.animations.filter(function (a) { return a.playing; }).map(function (a) { return a.name; });
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "pausedAnimationNames", {
        // Returns a list of paused animation names
        get: function () {
            // If the file's not loaded, we got nothing to return
            if (!this.loaded) {
                return [];
            }
            return this.animator.animations
                .filter(function (a) { return !a.playing; })
                .map(function (a) { return a.name; });
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "pausedStateMachineNames", {
        /**
         *  Returns a list of paused machine names
         * @returns a list of state machine names that are paused
         */
        get: function () {
            // If the file's not loaded, we got nothing to return
            if (!this.loaded) {
                return [];
            }
            return this.animator.stateMachines
                .filter(function (m) { return !m.playing; })
                .map(function (m) { return m.name; });
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "isPlaying", {
        /**
         * @returns true if any animation is playing
         */
        get: function () {
            return this.animator.isPlaying;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "isPaused", {
        /**
         * @returns true if all instanced animations are paused
         */
        get: function () {
            return this.animator.isPaused;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "isStopped", {
        /**
         * @returns true if no animations are playing or paused
         */
        get: function () {
            var _a, _b;
            return (_b = (_a = this.animator) === null || _a === void 0 ? void 0 : _a.isStopped) !== null && _b !== void 0 ? _b : true;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "bounds", {
        /**
         * @returns the bounds of the current artboard, or undefined if the artboard
         * isn't loaded yet.
         */
        get: function () {
            return this.artboard ? this.artboard.bounds : undefined;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Subscribe to Rive-generated events
     *
     * Note: subscribing to {@link EventType.RiveEvent},
     * {@link EventType.StateChange}, or {@link EventType.Loop} is deprecated;
     * use data binding instead. See
     * {@link https://rive.app/docs/runtimes/web/rive-events} (Rive Events) and
     * {@link https://rive.app/docs/editor/data-binding/migration-guide} for how
     * to migrate Rive graphics to a data binding workflow instead.
     * @param type the type of event to subscribe to
     * @param callback callback to fire when the event occurs
     */
    Rive.prototype.on = function (type, callback) {
        if (type === EventType.RiveEvent) {
            warnOnce(DeprecationKeys.riveEvents, riveEventsDeprecationWarning);
        }
        else if (type === EventType.StateChange) {
            warnOnce(DeprecationKeys.stateChangeEvents, stateChangeEventsDeprecationWarning);
        }
        else if (type === EventType.Loop) {
            warnOnce(DeprecationKeys.loopEvents, loopEventsDeprecationWarning);
        }
        this.eventManager.add({
            type: type,
            callback: callback,
        });
    };
    /**
     * Unsubscribes from a Rive-generated event
     * @param type the type of event to unsubscribe from
     * @param callback the callback to unsubscribe
     */
    Rive.prototype.off = function (type, callback) {
        this.eventManager.remove({
            type: type,
            callback: callback,
        });
    };
    /**
     * Unsubscribes from a Rive-generated event
     * @deprecated
     * @param callback the callback to unsubscribe from
     */
    Rive.prototype.unsubscribe = function (type, callback) {
        warnOnce(DeprecationKeys.legacyUnsubscribe, "This function is deprecated: please use `off()` instead.");
        this.off(type, callback);
    };
    /**
     * Unsubscribes all Rive listeners from an event type, or everything if no type is
     * given
     * @param type the type of event to unsubscribe from, or all types if
     * undefined
     */
    Rive.prototype.removeAllRiveEventListeners = function (type) {
        this.eventManager.removeAll(type);
    };
    /**
     * Unsubscribes all listeners from an event type, or everything if no type is
     * given
     * @deprecated
     * @param type the type of event to unsubscribe from, or all types if
     * undefined
     */
    Rive.prototype.unsubscribeAll = function (type) {
        warnOnce(DeprecationKeys.legacyUnsubscribe, "This function is deprecated: please use `removeAllRiveEventListeners()` instead.");
        this.removeAllRiveEventListeners(type);
    };
    /**
     * Stops the rendering loop; this is different from pausing in that it doesn't
     * change the state of any animation. It stops rendering from occurring. This
     * is designed for situations such as when Rive isn't visible.
     *
     * The only way to start rendering again is to call `startRendering`.
     * Animations that are marked as playing will start from the position that
     * they would have been at if rendering had not been stopped.
     */
    Rive.prototype.stopRendering = function () {
        this._explicitlyStoppedRendering = true;
        if (this.loaded && this.frameRequestId) {
            if (this.runtime.cancelAnimationFrame) {
                this.runtime.cancelAnimationFrame(this.frameRequestId);
            }
            else {
                cancelAnimationFrame(this.frameRequestId);
            }
            this.frameRequestId = null;
        }
    };
    /**
     * Starts the rendering loop if it has been previously stopped. If the
     * renderer is already active, then this will have zero effect.
     */
    Rive.prototype.startRendering = function () {
        this._explicitlyStoppedRendering = false;
        this.drawFrame();
    };
    Object.defineProperty(Rive.prototype, "isSettled", {
        /**
         * True while `enableSettling` has stopped the render loop because every
         * playing state machine has nothing left to animate. Not set by `pause()`
         * or `stopRendering()`.
         */
        get: function () {
            var _a;
            return this.isInSettledInstances && !!((_a = this.animator) === null || _a === void 0 ? void 0 : _a.isPlaying);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "isInSettledInstances", {
        get: function () {
            return settledInstances.has(this);
        },
        enumerable: false,
        configurable: true
    });
    Rive.prototype.addToSettledInstances = function () {
        settledInstances.add(this);
    };
    Rive.prototype.removeFromSettledInstances = function () {
        settledInstances.delete(this);
    };
    // A paused or stopped loop isn't settled: wakes leave it alone until play()
    // starts rendering again, as they do when settling is off.
    Rive.prototype.removeFromSettledInstancesIfNotPlaying = function () {
        var _a;
        if (!((_a = this.animator) === null || _a === void 0 ? void 0 : _a.isPlaying)) {
            this.removeFromSettledInstances();
        }
    };
    Object.defineProperty(Rive.prototype, "needsNextFrame", {
        /** Whether the loop needs another frame: always, unless settled with no gamepad to poll. */
        get: function () {
            var _a, _b;
            return (!this.isInSettledInstances ||
                (!!((_a = this.animator) === null || _a === void 0 ? void 0 : _a.isPlaying) && !!((_b = this._gamepadInteractions) === null || _b === void 0 ? void 0 : _b.isPolling)));
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "gamepadStateMachine", {
        /** The state machine that receives gamepad input. */
        get: function () {
            return this.animator.stateMachines.find(function (sm) { return sm.playing; });
        },
        enumerable: false,
        configurable: true
    });
    /** Records a change, and restarts the loop if it stopped because it settled. */
    Rive.prototype.wake = function () {
        this._wakeGeneration++;
        if (!this.isInSettledInstances) {
            return;
        }
        this.removeFromSettledInstances();
        if (!this._explicitlyStoppedRendering) {
            this.scheduleRendering();
        }
    };
    Rive.prototype.scheduleRendering = function () {
        var _a, _b;
        if (this.loaded && this.artboard && !this.frameRequestId) {
            if (this.runtime.requestAnimationFrame) {
                this.frameRequestId = this.runtime.requestAnimationFrame(this._boundDraw, ((_b = (_a = this.renderer) === null || _a === void 0 ? void 0 : _a.replaysOnWorker) === null || _b === void 0 ? void 0 : _b.call(_a)) === true);
            }
            else {
                this.frameRequestId = requestAnimationFrame(this._boundDraw);
            }
        }
    };
    /**
     * Called when document.visibilitychange fires (tab change, window minimize, etc.).
     * Cancels the rAF loop on hide and resets the time reference so that no accumulated time is
     * applied to state machines when the tab becomes visible again. This prevents state machine
     * advances with large time deltas when rAF starts up again.
     */
    Rive.prototype._onPageVisibilityChange = function () {
        var _a, _b;
        if (document.hidden) {
            if (this.frameRequestId !== null) {
                if ((_a = this.runtime) === null || _a === void 0 ? void 0 : _a.cancelAnimationFrame) {
                    this.runtime.cancelAnimationFrame(this.frameRequestId);
                }
                else {
                    cancelAnimationFrame(this.frameRequestId);
                }
                this.frameRequestId = null;
            }
            // Reset so the first resumed frame starts with elapsedTime === 0.
            this.lastRenderTime = 0;
        }
        else if (!this._explicitlyStoppedRendering &&
            ((((_b = this.animator) === null || _b === void 0 ? void 0 : _b.isPlaying) && this.needsNextFrame) || this._needsFrames())) {
            this.scheduleRendering();
        }
    };
    /**
     * Enables frames-per-second (FPS) reporting for the runtime
     * If no callback is provided, Rive will append a fixed-position div at the top-right corner of
     * the page with the FPS reading
     * @param fpsCallback - Callback from the runtime during the RAF loop that supplies the FPS value
     */
    Rive.prototype.enableFPSCounter = function (fpsCallback) {
        this.runtime.enableFPSCounter(fpsCallback);
    };
    /**
     * Disables frames-per-second (FPS) reporting for the runtime
     */
    Rive.prototype.disableFPSCounter = function () {
        this.runtime.disableFPSCounter();
    };
    Object.defineProperty(Rive.prototype, "contents", {
        /**
         * Returns the contents of a Rive file: the artboards, animations, and state machines
         */
        get: function () {
            if (!this.loaded) {
                return undefined;
            }
            var riveContents = {
                artboards: [],
            };
            for (var i = 0; i < this.file.artboardCount(); i++) {
                var artboard = this.file.artboardByIndex(i);
                var artboardContents = {
                    name: artboard.name,
                    animations: [],
                    stateMachines: [],
                };
                for (var j = 0; j < artboard.animationCount(); j++) {
                    var animation = artboard.animationByIndex(j);
                    artboardContents.animations.push(animation.name);
                }
                for (var k = 0; k < artboard.stateMachineCount(); k++) {
                    var stateMachine = artboard.stateMachineByIndex(k);
                    var name_2 = stateMachine.name;
                    var instance = new this.runtime.StateMachineInstance(stateMachine, artboard);
                    var inputContents = [];
                    for (var l = 0; l < instance.inputCount(); l++) {
                        var input = instance.input(l);
                        inputContents.push({ name: input.name, type: input.type });
                    }
                    artboardContents.stateMachines.push({
                        name: name_2,
                        inputs: inputContents,
                    });
                }
                riveContents.artboards.push(artboardContents);
            }
            return riveContents;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "volume", {
        /**
         * Getter / Setter for the volume of the artboard
         */
        get: function () {
            if (this.artboard && this.artboard.volume !== this._volume) {
                this._volume = this.artboard.volume;
            }
            return this._volume;
        },
        set: function (value) {
            this._volume = value;
            if (this.artboard) {
                this.artboard.volume = value * audioManager.systemVolume;
            }
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "artboardWidth", {
        /**
         * The width of the artboard.
         *
         * This will return 0 if the artboard is not loaded yet and a custom
         * width has not been set.
         *
         * Do not set this value manually when using {@link resizeDrawingSurfaceToCanvas}
         * with a {@link Layout.fit} of {@link Fit.Layout}, as the artboard width is
         * automatically set.
         */
        get: function () {
            var _a;
            if (this.artboard) {
                return this.artboard.width;
            }
            return (_a = this._artboardWidth) !== null && _a !== void 0 ? _a : 0;
        },
        set: function (value) {
            this.wake();
            this._artboardWidth = value;
            if (this.artboard) {
                this.artboard.width = value;
            }
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "artboardHeight", {
        /**
         * The height of the artboard.
         *
         * This will return 0 if the artboard is not loaded yet and a custom
         * height has not been set.
         *
         * Do not set this value manually when using {@link resizeDrawingSurfaceToCanvas}
         * with a {@link Layout.fit} of {@link Fit.Layout}, as the artboard height is
         * automatically set.
         */
        get: function () {
            var _a;
            if (this.artboard) {
                return this.artboard.height;
            }
            return (_a = this._artboardHeight) !== null && _a !== void 0 ? _a : 0;
        },
        set: function (value) {
            this.wake();
            this._artboardHeight = value;
            if (this.artboard) {
                this.artboard.height = value;
            }
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Reset the artboard size to its original values.
     */
    Rive.prototype.resetArtboardSize = function () {
        this.wake();
        if (this.artboard) {
            this.artboard.resetArtboardSize();
            this._artboardWidth = this.artboard.width;
            this._artboardHeight = this.artboard.height;
        }
        else {
            // If the artboard isn't loaded, we need to reset the custom width and height
            this._artboardWidth = undefined;
            this._artboardHeight = undefined;
        }
    };
    Object.defineProperty(Rive.prototype, "devicePixelRatioUsed", {
        /**
         * The device pixel ratio used in rendering and canvas/artboard resizing.
         *
         * This value will be overidden by the device pixel ratio used in
         * {@link resizeDrawingSurfaceToCanvas}. If you use that method, do not set this value.
         */
        get: function () {
            return this._devicePixelRatioUsed;
        },
        set: function (value) {
            this.wake();
            if (value !== this._devicePixelRatioUsed) {
                this._overlayTransformDirty = true;
            }
            this._devicePixelRatioUsed = value;
            this.reportDisplayScale();
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rive.prototype, "inkbleed", {
        /**
         * @experimental (WebGL2 and WebGPU) Whether inkbleed antialiasing is in effect. Can only be
         * turned on if `enableInkbleed: true` was passed at construction.
         */
        get: function () {
            return this._inkbleedCapable && this._inkbleed;
        },
        set: function (value) {
            if (!this._inkbleedCapable) {
                if (value && !Rive.inkbleedNotCapableWarned) {
                    Rive.inkbleedNotCapableWarned = true;
                    console.warn("Rive: `inkbleed` can't be enabled on this instance. It needs `enableInkbleed: true` at construction, on @rive-app/webgl2 without `useOffscreenRenderer`.");
                }
                return;
            }
            this._inkbleed = value;
            if (this.renderer) {
                this.applyInkbleed();
            }
            this._needsRedraw = true;
            this.drawFrame();
        },
        enumerable: false,
        configurable: true
    });
    Rive.prototype.applyInkbleed = function () {
        var enabled = this._inkbleed;
        var setInkbleed = this.renderer.setInkbleed;
        var supported = typeof setInkbleed === "function"
            ? setInkbleed.call(this.renderer, enabled)
            : !enabled;
        if (!supported) {
            this._inkbleedCapable = false;
            if (!Rive.inkbleedUnsupportedWarned) {
                Rive.inkbleedUnsupportedWarned = true;
                console.warn("Rive: `inkbleed` is not supported by this renderer (it needs @rive-app/webgl2 without `useOffscreenRenderer`, and a canvas context with depth and stencil). Rendering without it.");
            }
        }
    };
    // Not per frame: the scale is per file, and instances sharing one would trade
    // it every frame.
    Rive.prototype.reportDisplayScale = function () {
        var _a;
        (_a = this.file) === null || _a === void 0 ? void 0 : _a.displayScale(this.canvasPixelRatio * this._layout.layoutScaleFactor);
    };
    /**
     * Sets the main view model instance and applies it (rebinds). Equivalent to
     * `setViewModelInstance(vmi)` followed by `bind()`.
     */
    Rive.prototype.bindViewModelInstance = function (viewModelInstance) {
        this.wake();
        if (!viewModelInstance) {
            return;
        }
        this.setViewModelInstance(viewModelInstance);
        this.bind();
    };
    /**
     * Sets the main view model instance in the data context WITHOUT rebinding.
     * Call {@link bind} to apply. Use this with {@link setGlobalViewModelInstance}
     * to batch multiple changes into a single rebind.
     */
    Rive.prototype.setViewModelInstance = function (viewModelInstance) {
        this.wake();
        var runtimeInstance = viewModelInstance === null || viewModelInstance === void 0 ? void 0 : viewModelInstance.runtimeInstance;
        if (!this.artboard ||
            this.destroyed ||
            !viewModelInstance ||
            !runtimeInstance) {
            return;
        }
        this.holdViewModelInstance(viewModelInstance, this._viewModelInstance);
        this._viewModelInstance = viewModelInstance;
        if (this.animator.stateMachines.length > 0) {
            this.animator.stateMachines.forEach(function (stateMachine) {
                return stateMachine.instance.setViewModelInstance(runtimeInstance);
            });
        }
        else {
            this.artboard.setViewModelInstance(runtimeInstance);
        }
    };
    /** Takes a reference to `next` in place of `previous`; with settling on, writes to `next` wake this instance. */
    Rive.prototype.holdViewModelInstance = function (next, previous) {
        next.internalIncrementReferenceCount();
        this.releaseViewModelInstance(previous);
        if (this._enableSettling) {
            next.internalAddWakeCallback(this._wakeFromViewModel);
        }
    };
    Rive.prototype.releaseViewModelInstance = function (instance) {
        instance === null || instance === void 0 ? void 0 : instance.internalRemoveWakeCallback(this._wakeFromViewModel);
        instance === null || instance === void 0 ? void 0 : instance.cleanup();
    };
    /**
     * Applies any pending `set*` view model instance changes by rebinding the
     * data binds once.
     * Implicitly creates and binds any view models that have not been set.
     */
    Rive.prototype.bind = function () {
        this.wake();
        if (!this.artboard || this.destroyed) {
            return;
        }
        if (this.animator.stateMachines.length > 0) {
            this.animator.stateMachines.forEach(function (stateMachine) {
                return stateMachine.instance.bind();
            });
        }
        else {
            this.artboard.bind();
        }
    };
    Object.defineProperty(Rive.prototype, "viewModelInstance", {
        get: function () {
            return this._viewModelInstance;
        },
        enumerable: false,
        configurable: true
    });
    /**
     * Sets (or replaces) the global view model instance for the given global view
     * model name in the data context WITHOUT rebinding. The main instance and any
     * other globals keep their order. Call {@link bind} to apply — batch several
     * `set*` calls then a single `bind()` to avoid rebinding per set.
     * @param name - the name of the global view model
     * @param viewModelInstance - the instance to set for that global
     * @returns whether the instance was set (false if `name` does not match a
     * global view model in the file)
     */
    Rive.prototype.setGlobalViewModelInstance = function (name, viewModelInstance) {
        this.wake();
        var runtimeInstance = viewModelInstance === null || viewModelInstance === void 0 ? void 0 : viewModelInstance.runtimeInstance;
        if (!this.artboard || this.destroyed || !runtimeInstance) {
            return false;
        }
        var bound = false;
        if (this.animator.stateMachines.length > 0) {
            this.animator.stateMachines.forEach(function (stateMachine) {
                if (stateMachine.instance.setGlobalViewModelInstance(name, runtimeInstance)) {
                    bound = true;
                }
            });
        }
        else {
            bound = this.artboard.setGlobalViewModelInstance(name, runtimeInstance);
        }
        if (bound) {
            this.holdViewModelInstance(viewModelInstance, this._globalViewModelInstances.get(name));
            this._globalViewModelInstances.set(name, viewModelInstance);
        }
        return bound;
    };
    /**
     * @param name - the name of the global view model
     * @returns the global view model instance bound under the given name — the
     * instance set via {@link setGlobalViewModelInstance} or one created by
     * auto-bind — or null if none has been set/created for that name (globals are
     * not auto-created; the getter never creates one).
     */
    Rive.prototype.globalViewModelInstance = function (name) {
        var cached = this._globalViewModelInstances.get(name);
        if (cached) {
            return cached;
        }
        if (!this.artboard || this.destroyed) {
            return null;
        }
        // State machines share the artboard's data context; query the first one
        // when present (mirroring how the setter routes), otherwise the artboard.
        // This is a pure read — it returns null unless an instance was set/bound.
        var runtimeInstance = this.animator.stateMachines.length > 0
            ? this.animator.stateMachines[0].instance.globalViewModelInstance(name)
            : this.artboard.globalViewModelInstance(name);
        if (runtimeInstance === null) {
            return null;
        }
        var viewModelInstance = new ViewModelInstance(runtimeInstance, null);
        (0,_utils__WEBPACK_IMPORTED_MODULE_3__.createFinalization)(viewModelInstance, runtimeInstance);
        this.holdViewModelInstance(viewModelInstance, undefined);
        this._globalViewModelInstances.set(name, viewModelInstance);
        return viewModelInstance;
    };
    /**
     * @returns the names of the file's global view models, in file order. Use
     * these with {@link setGlobalViewModelInstance} / {@link globalViewModelInstance}.
     */
    Rive.prototype.globalViewModelNames = function () {
        var _a, _b;
        return (_b = (_a = this.file) === null || _a === void 0 ? void 0 : _a.globalViewModelNames()) !== null && _b !== void 0 ? _b : [];
    };
    Rive.prototype.viewModelByIndex = function (index) {
        var viewModel = this.file.viewModelByIndex(index);
        if (viewModel !== null) {
            return new ViewModel(viewModel);
        }
        return null;
    };
    Rive.prototype.viewModelByName = function (name) {
        var _a;
        return (_a = this.riveFile) === null || _a === void 0 ? void 0 : _a.viewModelByName(name);
    };
    Rive.prototype.enums = function () {
        if (this._dataEnums === null) {
            var dataEnums = this.file.enums();
            this._dataEnums = dataEnums.map(function (dataEnum) {
                return new DataEnum(dataEnum);
            });
        }
        return this._dataEnums;
    };
    Rive.prototype.defaultViewModel = function () {
        if (this.artboard) {
            var viewModel = this.file.defaultArtboardViewModel(this.artboard);
            if (viewModel) {
                return new ViewModel(viewModel);
            }
        }
        return null;
    };
    /**
     * @deprecated This function is deprecated. For better stability and memory management
     * use `getBindableArtboard()` instead.
     * @param {string} name - The name of the artboard.
     * @returns {Artboard} The artboard to bind to.
     */
    Rive.prototype.getArtboard = function (name) {
        var _a, _b;
        return (_b = (_a = this.riveFile) === null || _a === void 0 ? void 0 : _a.getArtboard(name)) !== null && _b !== void 0 ? _b : null;
    };
    Rive.prototype.getBindableArtboard = function (name) {
        var _a, _b;
        return (_b = (_a = this.riveFile) === null || _a === void 0 ? void 0 : _a.getBindableArtboard(name)) !== null && _b !== void 0 ? _b : null;
    };
    Rive.prototype.getDefaultBindableArtboard = function () {
        var _a, _b;
        return (_b = (_a = this.riveFile) === null || _a === void 0 ? void 0 : _a.getDefaultBindableArtboard()) !== null && _b !== void 0 ? _b : null;
    };
    /**
     * Clear focus applicable to active state machines with focus nodes. Useful if users want to
     * reset focus state and behavior within the Rive graphic at any point (i.e. blurring off the canvas)
     */
    Rive.prototype.clearFocus = function () {
        var playingStateMachines = this.animator.stateMachines.filter(function (sm) { return sm.playing && sm.hasFocusNodes; });
        playingStateMachines.forEach(function (sm) { return sm.clearFocus(); });
    };
    Rive.inkbleedUnsupportedWarned = false;
    Rive.replayContextLostWarned = false;
    Rive.inkbleedNotCapableWarned = false;
    // Error message for missing source or buffer
    Rive.missingErrorMessage = "Rive source file or data buffer required";
    // Error message for removed rive file
    Rive.cleanupErrorMessage = "Attempt to use file after calling cleanup.";
    // Asset changes have no owning instance, so they wake every settled one;
    // a frame running now sees assetGeneration move.
    Rive.wakeSettledInstances = function () {
        assetGeneration++;
        // Waking removes the instance from the set.
        Array.from(settledInstances).forEach(function (rive) { return rive.wake(); });
    };
    // performance.now() at the current rAF batch's start; first frames seed from it.
    Rive.batchStart = { time: -1, now: 0 };
    return Rive;
}());

var DataType;
(function (DataType) {
    DataType["none"] = "none";
    DataType["string"] = "string";
    DataType["number"] = "number";
    DataType["boolean"] = "boolean";
    DataType["color"] = "color";
    DataType["list"] = "list";
    DataType["enumType"] = "enumType";
    DataType["trigger"] = "trigger";
    DataType["viewModel"] = "viewModel";
    DataType["integer"] = "integer";
    DataType["listIndex"] = "listIndex";
    DataType["image"] = "image";
    DataType["artboard"] = "artboard";
})(DataType || (DataType = {}));
var ViewModel = /** @class */ (function () {
    function ViewModel(viewModel) {
        this._viewModel = viewModel;
    }
    Object.defineProperty(ViewModel.prototype, "instanceCount", {
        get: function () {
            return this._viewModel.instanceCount;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ViewModel.prototype, "name", {
        get: function () {
            return this._viewModel.name;
        },
        enumerable: false,
        configurable: true
    });
    ViewModel.prototype.instanceByIndex = function (index) {
        var instance = this._viewModel.instanceByIndex(index);
        if (instance !== null) {
            var viewModelInstance = new ViewModelInstance(instance, null);
            (0,_utils__WEBPACK_IMPORTED_MODULE_3__.createFinalization)(viewModelInstance, instance);
            return viewModelInstance;
        }
        return null;
    };
    ViewModel.prototype.instanceByName = function (name) {
        var instance = this._viewModel.instanceByName(name);
        if (instance !== null) {
            var viewModelInstance = new ViewModelInstance(instance, null);
            (0,_utils__WEBPACK_IMPORTED_MODULE_3__.createFinalization)(viewModelInstance, instance);
            return viewModelInstance;
        }
        return null;
    };
    ViewModel.prototype.defaultInstance = function () {
        var runtimeInstance = this._viewModel.defaultInstance();
        if (runtimeInstance !== null) {
            var viewModelInstance = new ViewModelInstance(runtimeInstance, null);
            (0,_utils__WEBPACK_IMPORTED_MODULE_3__.createFinalization)(viewModelInstance, runtimeInstance);
            return viewModelInstance;
        }
        return null;
    };
    ViewModel.prototype.instance = function () {
        var runtimeInstance = this._viewModel.instance();
        if (runtimeInstance !== null) {
            var viewModelInstance = new ViewModelInstance(runtimeInstance, null);
            (0,_utils__WEBPACK_IMPORTED_MODULE_3__.createFinalization)(viewModelInstance, runtimeInstance);
            return viewModelInstance;
        }
        return null;
    };
    Object.defineProperty(ViewModel.prototype, "properties", {
        get: function () {
            return this._viewModel.getProperties();
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ViewModel.prototype, "instanceNames", {
        get: function () {
            return this._viewModel.getInstanceNames();
        },
        enumerable: false,
        configurable: true
    });
    return ViewModel;
}());

var DataEnum = /** @class */ (function () {
    function DataEnum(dataEnum) {
        this._dataEnum = dataEnum;
    }
    Object.defineProperty(DataEnum.prototype, "name", {
        get: function () {
            return this._dataEnum.name;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(DataEnum.prototype, "values", {
        get: function () {
            return this._dataEnum.values;
        },
        enumerable: false,
        configurable: true
    });
    return DataEnum;
}());

var PropertyType;
(function (PropertyType) {
    PropertyType["Number"] = "number";
    PropertyType["String"] = "string";
    PropertyType["Boolean"] = "boolean";
    PropertyType["Color"] = "color";
    PropertyType["Trigger"] = "trigger";
    PropertyType["Enum"] = "enum";
    PropertyType["List"] = "list";
    PropertyType["Image"] = "image";
    PropertyType["Font"] = "font";
    PropertyType["Artboard"] = "artboard";
})(PropertyType || (PropertyType = {}));
var ViewModelInstance = /** @class */ (function () {
    function ViewModelInstance(runtimeInstance, parent) {
        this._parents = [];
        this._children = [];
        this._viewModelInstances = new Map();
        this._propertiesWithCallbacks = [];
        this._referenceCount = 0;
        // One per Rive instance this is bound to as its main or a global instance,
        // with how many of that instance's slots hold this.
        this._wakeCallbacks = null;
        this.selfUnref = false;
        this._runtimeInstance = runtimeInstance;
        if (parent !== null) {
            this._parents.push(parent);
        }
    }
    Object.defineProperty(ViewModelInstance.prototype, "runtimeInstance", {
        get: function () {
            return this._runtimeInstance;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ViewModelInstance.prototype, "nativeInstance", {
        get: function () {
            return this._runtimeInstance;
        },
        enumerable: false,
        configurable: true
    });
    ViewModelInstance.prototype.handleCallbacks = function () {
        if (this._propertiesWithCallbacks.length !== 0) {
            this._propertiesWithCallbacks.forEach(function (property) {
                property.handleCallbacks();
            });
            this._propertiesWithCallbacks.forEach(function (property) {
                property.clearChanges();
            });
        }
        this._children.forEach(function (child) { return child.handleCallbacks(); });
    };
    /*
     * method for internal use, it shouldn't be called externally
     */
    ViewModelInstance.prototype.internalAddWakeCallback = function (callback) {
        var _a;
        if (!this._wakeCallbacks) {
            this._wakeCallbacks = new Map();
        }
        this._wakeCallbacks.set(callback, ((_a = this._wakeCallbacks.get(callback)) !== null && _a !== void 0 ? _a : 0) + 1);
    };
    /*
     * method for internal use, it shouldn't be called externally
     */
    ViewModelInstance.prototype.internalRemoveWakeCallback = function (callback) {
        var _a;
        var count = (_a = this._wakeCallbacks) === null || _a === void 0 ? void 0 : _a.get(callback);
        if (count === undefined) {
            return;
        }
        if (count > 1) {
            this._wakeCallbacks.set(callback, count - 1);
        }
        else {
            this._wakeCallbacks.delete(callback);
        }
    };
    /*
     * method for internal use, it shouldn't be called externally.
     * Wakes every Rive instance this is bound to, directly or through any parent.
     */
    ViewModelInstance.prototype.internalWake = function () {
        // Only an instance with settling on has anything to wake, including one
        // mid-frame that hasn't settled yet.
        if (settlingEnabledInstanceCount > 0) {
            this.wakeOwners(new Set());
        }
    };
    ViewModelInstance.prototype.wakeOwners = function (visited) {
        var _a;
        if (visited.has(this)) {
            return;
        }
        visited.add(this);
        (_a = this._wakeCallbacks) === null || _a === void 0 ? void 0 : _a.forEach(function (_count, callback) { return callback(); });
        // Walks the parent chain and wakes all Rive instance owners of that instance
        this._parents.forEach(function (parent) { return parent.wakeOwners(visited); });
    };
    ViewModelInstance.prototype.addParent = function (parent) {
        if (!this._parents.includes(parent)) {
            this._parents.push(parent);
            if (this._propertiesWithCallbacks.length > 0 ||
                this._children.length > 0) {
                parent.addToViewModelCallbacks(this);
            }
        }
    };
    ViewModelInstance.prototype.removeParent = function (parent) {
        var index = this._parents.indexOf(parent);
        if (index !== -1) {
            var parent_1 = this._parents[index];
            parent_1.removeFromViewModelCallbacks(this);
            this._parents.splice(index, 1);
        }
    };
    /*
     * method for internal use, it shouldn't be called externally
     */
    ViewModelInstance.prototype.addToPropertyCallbacks = function (property) {
        var _this = this;
        if (!this._propertiesWithCallbacks.includes(property)) {
            this._propertiesWithCallbacks.push(property);
            if (this._propertiesWithCallbacks.length > 0) {
                this._parents.forEach(function (parent) {
                    parent.addToViewModelCallbacks(_this);
                });
            }
        }
    };
    /*
     * method for internal use, it shouldn't be called externally
     */
    ViewModelInstance.prototype.removeFromPropertyCallbacks = function (property) {
        var _this = this;
        if (this._propertiesWithCallbacks.includes(property)) {
            this._propertiesWithCallbacks = this._propertiesWithCallbacks.filter(function (prop) { return prop !== property; });
            if (this._children.length === 0 &&
                this._propertiesWithCallbacks.length === 0) {
                this._parents.forEach(function (parent) {
                    parent.removeFromViewModelCallbacks(_this);
                });
            }
        }
    };
    /*
     * method for internal use, it shouldn't be called externally
     */
    ViewModelInstance.prototype.addToViewModelCallbacks = function (instance) {
        var _this = this;
        if (!this._children.includes(instance)) {
            this._children.push(instance);
            this._parents.forEach(function (parent) {
                parent.addToViewModelCallbacks(_this);
            });
        }
    };
    /*
     * method for internal use, it shouldn't be called externally
     */
    ViewModelInstance.prototype.removeFromViewModelCallbacks = function (instance) {
        var _this = this;
        if (this._children.includes(instance)) {
            this._children = this._children.filter(function (child) { return child !== instance; });
            if (this._children.length === 0 &&
                this._propertiesWithCallbacks.length === 0) {
                this._parents.forEach(function (parent) {
                    parent.removeFromViewModelCallbacks(_this);
                });
            }
        }
    };
    ViewModelInstance.prototype.clearCallbacks = function () {
        this._propertiesWithCallbacks.forEach(function (property) {
            property.clearCallbacks();
        });
    };
    ViewModelInstance.prototype.propertyFromPath = function (path, type) {
        var pathSegments = path.split("/");
        return this.propertyFromPathSegments(pathSegments, 0, type);
    };
    ViewModelInstance.prototype.viewModelFromPathSegments = function (pathSegments, index) {
        var viewModelInstance = this.internalViewModelInstance(pathSegments[index]);
        if (viewModelInstance !== null) {
            if (index == pathSegments.length - 1) {
                return viewModelInstance;
            }
            else {
                return viewModelInstance.viewModelFromPathSegments(pathSegments, index++);
            }
        }
        return null;
    };
    ViewModelInstance.prototype.propertyFromPathSegments = function (pathSegments, index, type) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v;
        if (index < pathSegments.length - 1) {
            var viewModelInstance = this.internalViewModelInstance(pathSegments[index]);
            if (viewModelInstance !== null) {
                return viewModelInstance.propertyFromPathSegments(pathSegments, index + 1, type);
            }
            else {
                return null;
            }
        }
        var instance = null;
        switch (type) {
            case PropertyType.Number:
                instance = (_b = (_a = this._runtimeInstance) === null || _a === void 0 ? void 0 : _a.number(pathSegments[index])) !== null && _b !== void 0 ? _b : null;
                if (instance !== null) {
                    return new ViewModelInstanceNumber(instance, this);
                }
                break;
            case PropertyType.String:
                instance = (_d = (_c = this._runtimeInstance) === null || _c === void 0 ? void 0 : _c.string(pathSegments[index])) !== null && _d !== void 0 ? _d : null;
                if (instance !== null) {
                    return new ViewModelInstanceString(instance, this);
                }
                break;
            case PropertyType.Boolean:
                instance = (_f = (_e = this._runtimeInstance) === null || _e === void 0 ? void 0 : _e.boolean(pathSegments[index])) !== null && _f !== void 0 ? _f : null;
                if (instance !== null) {
                    return new ViewModelInstanceBoolean(instance, this);
                }
                break;
            case PropertyType.Color:
                instance = (_h = (_g = this._runtimeInstance) === null || _g === void 0 ? void 0 : _g.color(pathSegments[index])) !== null && _h !== void 0 ? _h : null;
                if (instance !== null) {
                    return new ViewModelInstanceColor(instance, this);
                }
                break;
            case PropertyType.Trigger:
                instance = (_k = (_j = this._runtimeInstance) === null || _j === void 0 ? void 0 : _j.trigger(pathSegments[index])) !== null && _k !== void 0 ? _k : null;
                if (instance !== null) {
                    return new ViewModelInstanceTrigger(instance, this);
                }
                break;
            case PropertyType.Enum:
                instance = (_m = (_l = this._runtimeInstance) === null || _l === void 0 ? void 0 : _l.enum(pathSegments[index])) !== null && _m !== void 0 ? _m : null;
                if (instance !== null) {
                    return new ViewModelInstanceEnum(instance, this);
                }
                break;
            case PropertyType.List:
                instance = (_p = (_o = this._runtimeInstance) === null || _o === void 0 ? void 0 : _o.list(pathSegments[index])) !== null && _p !== void 0 ? _p : null;
                if (instance !== null) {
                    return new ViewModelInstanceList(instance, this);
                }
                break;
            case PropertyType.Image:
                instance = (_r = (_q = this._runtimeInstance) === null || _q === void 0 ? void 0 : _q.image(pathSegments[index])) !== null && _r !== void 0 ? _r : null;
                if (instance !== null) {
                    return new ViewModelInstanceAssetImage(instance, this);
                }
                break;
            case PropertyType.Font:
                instance = (_t = (_s = this._runtimeInstance) === null || _s === void 0 ? void 0 : _s.font(pathSegments[index])) !== null && _t !== void 0 ? _t : null;
                if (instance !== null) {
                    return new ViewModelInstanceAssetFont(instance, this);
                }
                break;
            case PropertyType.Artboard:
                instance = (_v = (_u = this._runtimeInstance) === null || _u === void 0 ? void 0 : _u.artboard(pathSegments[index])) !== null && _v !== void 0 ? _v : null;
                if (instance !== null) {
                    return new ViewModelInstanceArtboard(instance, this);
                }
                break;
        }
        return null;
    };
    ViewModelInstance.prototype.internalViewModelInstance = function (name) {
        var _a;
        if (this._viewModelInstances.has(name)) {
            return this._viewModelInstances.get(name);
        }
        var viewModelRuntimeInstance = (_a = this._runtimeInstance) === null || _a === void 0 ? void 0 : _a.viewModel(name);
        if (viewModelRuntimeInstance !== null) {
            var viewModelInstance = new ViewModelInstance(viewModelRuntimeInstance, this);
            (0,_utils__WEBPACK_IMPORTED_MODULE_3__.createFinalization)(viewModelInstance, viewModelRuntimeInstance);
            viewModelInstance.internalIncrementReferenceCount();
            this._viewModelInstances.set(name, viewModelInstance);
            return viewModelInstance;
        }
        return null;
    };
    /**
     * method to access a property instance of type number belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the number property
     */
    ViewModelInstance.prototype.number = function (path) {
        var viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Number);
        return viewmodelInstanceValue;
    };
    /**
     * method to access a property instance of type string belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the string property
     */
    ViewModelInstance.prototype.string = function (path) {
        var viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.String);
        return viewmodelInstanceValue;
    };
    /**
     * method to access a property instance of type boolean belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the boolean property
     */
    ViewModelInstance.prototype.boolean = function (path) {
        var viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Boolean);
        return viewmodelInstanceValue;
    };
    /**
     * method to access a property instance of type color belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the ttrigger property
     */
    ViewModelInstance.prototype.color = function (path) {
        var viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Color);
        return viewmodelInstanceValue;
    };
    /**
     * method to access a property instance of type trigger belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the trigger property
     */
    ViewModelInstance.prototype.trigger = function (path) {
        var viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Trigger);
        return viewmodelInstanceValue;
    };
    /**
     * method to access a property instance of type enum belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the enum property
     */
    ViewModelInstance.prototype.enum = function (path) {
        var viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Enum);
        return viewmodelInstanceValue;
    };
    /**
     * method to access a property instance of type list belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the list property
     */
    ViewModelInstance.prototype.list = function (path) {
        var viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.List);
        return viewmodelInstanceValue;
    };
    /**
     * method to access a view model property instance belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the image property
     */
    ViewModelInstance.prototype.image = function (path) {
        var viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Image);
        return viewmodelInstanceValue;
    };
    /**
     * method to access a view model property instance belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the font property
     */
    ViewModelInstance.prototype.font = function (path) {
        var viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Font);
        return viewmodelInstanceValue;
    };
    /**
     * method to access an artboard property instance belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the image property
     */
    ViewModelInstance.prototype.artboard = function (path) {
        var viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Artboard);
        return viewmodelInstanceValue;
    };
    /**
     * method to access a view model property instance belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the view model property
     */
    ViewModelInstance.prototype.viewModel = function (path) {
        var pathSegments = path.split("/");
        var parentViewModelInstance = pathSegments.length > 1
            ? this.viewModelFromPathSegments(pathSegments.slice(0, pathSegments.length - 1), 0)
            : this;
        if (parentViewModelInstance != null) {
            return parentViewModelInstance.internalViewModelInstance(pathSegments[pathSegments.length - 1]);
        }
        return null;
    };
    ViewModelInstance.prototype.internalReplaceViewModel = function (name, value) {
        var _a;
        if (value.runtimeInstance !== null) {
            var result = ((_a = this._runtimeInstance) === null || _a === void 0 ? void 0 : _a.replaceViewModel(name, value.runtimeInstance)) ||
                false;
            if (result) {
                value.internalIncrementReferenceCount();
                var oldInstance_1 = this.internalViewModelInstance(name);
                if (oldInstance_1 !== null) {
                    oldInstance_1.removeParent(this);
                    if (this._children.includes(oldInstance_1)) {
                        this._children = this._children.filter(function (child) { return child !== oldInstance_1; });
                    }
                    oldInstance_1.cleanup();
                }
                this._viewModelInstances.set(name, value);
                value.addParent(this);
            }
            return result;
        }
        return false;
    };
    /**
     * method to replace a view model property with another view model value
     * @param path - path to the view model property
     * @param value - view model that will replace the original
     */
    ViewModelInstance.prototype.replaceViewModel = function (path, value) {
        var _a;
        this.internalWake();
        var pathSegments = path.split("/");
        var viewModelInstance = pathSegments.length > 1
            ? this.viewModelFromPathSegments(pathSegments.slice(0, pathSegments.length - 1), 0)
            : this;
        return ((_a = viewModelInstance === null || viewModelInstance === void 0 ? void 0 : viewModelInstance.internalReplaceViewModel(pathSegments[pathSegments.length - 1], value)) !== null && _a !== void 0 ? _a : false);
    };
    /*
     * method to add one to the reference counter of the instance.
     * Use if the file owning the reference is destroyed but the instance needs to stay around
     */
    ViewModelInstance.prototype.incrementReferenceCount = function () {
        var _a;
        this._referenceCount++;
        (_a = this._runtimeInstance) === null || _a === void 0 ? void 0 : _a.incrementReferenceCount();
    };
    /*
     * method to subtract one to the reference counter of the instance.
     * Use if incrementReferenceCount has been called
     */
    ViewModelInstance.prototype.decrementReferenceCount = function () {
        var _a;
        this._referenceCount--;
        (_a = this._runtimeInstance) === null || _a === void 0 ? void 0 : _a.decrementReferenceCount();
    };
    Object.defineProperty(ViewModelInstance.prototype, "properties", {
        get: function () {
            var _a;
            return (((_a = this._runtimeInstance) === null || _a === void 0 ? void 0 : _a.getProperties().map(function (prop) { return (__assign({}, prop)); })) || []);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ViewModelInstance.prototype, "viewModelName", {
        /**
         * Get the name of the ViewModel definition this instance was created from.
         */
        get: function () {
            var _a, _b;
            return (_b = (_a = this._runtimeInstance) === null || _a === void 0 ? void 0 : _a.getViewModelName()) !== null && _b !== void 0 ? _b : "";
        },
        enumerable: false,
        configurable: true
    });
    ViewModelInstance.prototype.internalIncrementReferenceCount = function () {
        this._referenceCount++;
    };
    ViewModelInstance.prototype.cleanup = function () {
        var _this = this;
        var _a;
        this._referenceCount--;
        if (this._referenceCount <= 0) {
            if (this.selfUnref) {
                (_a = this._runtimeInstance) === null || _a === void 0 ? void 0 : _a.unref();
            }
            this._runtimeInstance = null;
            this.clearCallbacks();
            this._propertiesWithCallbacks = [];
            this._viewModelInstances.forEach(function (value) {
                value.cleanup();
            });
            this._viewModelInstances.clear();
            var children = __spreadArray([], this._children, true);
            this._children.length = 0;
            var parents = __spreadArray([], this._parents, true);
            this._parents.length = 0;
            children.forEach(function (child) {
                child.removeParent(_this);
            });
            parents.forEach(function (parent) {
                parent.removeFromViewModelCallbacks(_this);
            });
        }
    };
    return ViewModelInstance;
}());

var ViewModelInstanceValue = /** @class */ (function () {
    function ViewModelInstanceValue(instance, parent) {
        this.callbacks = [];
        this._viewModelInstanceValue = instance;
        this._parentViewModel = parent;
    }
    ViewModelInstanceValue.prototype.on = function (callback) {
        // Since we don't clean the changed flag for properties that don't have listeners,
        // we clean it the first time we add a listener to it
        if (this.callbacks.length === 0) {
            this._viewModelInstanceValue.clearChanges();
        }
        if (!this.callbacks.includes(callback)) {
            this.callbacks.push(callback);
            this._parentViewModel.addToPropertyCallbacks(this);
        }
    };
    ViewModelInstanceValue.prototype.off = function (callback) {
        if (!callback) {
            this.callbacks.length = 0;
        }
        else {
            this.callbacks = this.callbacks.filter(function (cb) { return cb !== callback; });
        }
        if (this.callbacks.length === 0) {
            this._parentViewModel.removeFromPropertyCallbacks(this);
        }
    };
    ViewModelInstanceValue.prototype.internalHandleCallback = function (callback) { };
    /** Wakes every Rive instance the owning view model instance is bound to. */
    ViewModelInstanceValue.prototype.wakeOwners = function () {
        this._parentViewModel.internalWake();
    };
    ViewModelInstanceValue.prototype.handleCallbacks = function () {
        var _this = this;
        if (this._viewModelInstanceValue.hasChanged) {
            this.callbacks.forEach(function (callback) {
                _this.internalHandleCallback(callback);
            });
        }
    };
    ViewModelInstanceValue.prototype.clearChanges = function () {
        this._viewModelInstanceValue.clearChanges();
    };
    ViewModelInstanceValue.prototype.clearCallbacks = function () {
        this.callbacks.length = 0;
    };
    Object.defineProperty(ViewModelInstanceValue.prototype, "name", {
        get: function () {
            return this._viewModelInstanceValue.name;
        },
        enumerable: false,
        configurable: true
    });
    return ViewModelInstanceValue;
}());

var ViewModelInstanceString = /** @class */ (function (_super) {
    __extends(ViewModelInstanceString, _super);
    function ViewModelInstanceString(instance, parent) {
        return _super.call(this, instance, parent) || this;
    }
    Object.defineProperty(ViewModelInstanceString.prototype, "value", {
        get: function () {
            return this._viewModelInstanceValue.value;
        },
        set: function (val) {
            this.wakeOwners();
            this._viewModelInstanceValue.value = val;
        },
        enumerable: false,
        configurable: true
    });
    ViewModelInstanceString.prototype.internalHandleCallback = function (callback) {
        callback(this.value);
    };
    return ViewModelInstanceString;
}(ViewModelInstanceValue));

var ViewModelInstanceNumber = /** @class */ (function (_super) {
    __extends(ViewModelInstanceNumber, _super);
    function ViewModelInstanceNumber(instance, parent) {
        return _super.call(this, instance, parent) || this;
    }
    Object.defineProperty(ViewModelInstanceNumber.prototype, "value", {
        get: function () {
            return this._viewModelInstanceValue.value;
        },
        set: function (val) {
            this.wakeOwners();
            this._viewModelInstanceValue.value = val;
        },
        enumerable: false,
        configurable: true
    });
    ViewModelInstanceNumber.prototype.internalHandleCallback = function (callback) {
        callback(this.value);
    };
    return ViewModelInstanceNumber;
}(ViewModelInstanceValue));

var ViewModelInstanceBoolean = /** @class */ (function (_super) {
    __extends(ViewModelInstanceBoolean, _super);
    function ViewModelInstanceBoolean(instance, parent) {
        return _super.call(this, instance, parent) || this;
    }
    Object.defineProperty(ViewModelInstanceBoolean.prototype, "value", {
        get: function () {
            return this._viewModelInstanceValue.value;
        },
        set: function (val) {
            this.wakeOwners();
            this._viewModelInstanceValue.value = val;
        },
        enumerable: false,
        configurable: true
    });
    ViewModelInstanceBoolean.prototype.internalHandleCallback = function (callback) {
        callback(this.value);
    };
    return ViewModelInstanceBoolean;
}(ViewModelInstanceValue));

var ViewModelInstanceTrigger = /** @class */ (function (_super) {
    __extends(ViewModelInstanceTrigger, _super);
    function ViewModelInstanceTrigger(instance, parent) {
        return _super.call(this, instance, parent) || this;
    }
    ViewModelInstanceTrigger.prototype.trigger = function () {
        this.wakeOwners();
        return this._viewModelInstanceValue.trigger();
    };
    ViewModelInstanceTrigger.prototype.internalHandleCallback = function (callback) {
        callback();
    };
    return ViewModelInstanceTrigger;
}(ViewModelInstanceValue));

var ViewModelInstanceEnum = /** @class */ (function (_super) {
    __extends(ViewModelInstanceEnum, _super);
    function ViewModelInstanceEnum(instance, parent) {
        return _super.call(this, instance, parent) || this;
    }
    Object.defineProperty(ViewModelInstanceEnum.prototype, "value", {
        get: function () {
            return this._viewModelInstanceValue.value;
        },
        set: function (val) {
            this.wakeOwners();
            this._viewModelInstanceValue.value = val;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ViewModelInstanceEnum.prototype, "valueIndex", {
        get: function () {
            return this._viewModelInstanceValue
                .valueIndex;
        },
        set: function (val) {
            this.wakeOwners();
            this._viewModelInstanceValue.valueIndex = val;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ViewModelInstanceEnum.prototype, "values", {
        get: function () {
            return this._viewModelInstanceValue.values;
        },
        enumerable: false,
        configurable: true
    });
    ViewModelInstanceEnum.prototype.internalHandleCallback = function (callback) {
        callback(this.value);
    };
    return ViewModelInstanceEnum;
}(ViewModelInstanceValue));

var ViewModelInstanceList = /** @class */ (function (_super) {
    __extends(ViewModelInstanceList, _super);
    function ViewModelInstanceList(instance, parent) {
        return _super.call(this, instance, parent) || this;
    }
    Object.defineProperty(ViewModelInstanceList.prototype, "length", {
        get: function () {
            return this._viewModelInstanceValue.size;
        },
        enumerable: false,
        configurable: true
    });
    ViewModelInstanceList.prototype.addInstance = function (instance) {
        this.wakeOwners();
        if (instance.runtimeInstance != null) {
            this._viewModelInstanceValue.addInstance(instance.runtimeInstance);
            instance.addParent(this._parentViewModel);
        }
    };
    ViewModelInstanceList.prototype.addInstanceAt = function (instance, index) {
        this.wakeOwners();
        if (instance.runtimeInstance != null) {
            if (this._viewModelInstanceValue.addInstanceAt(instance.runtimeInstance, index)) {
                instance.addParent(this._parentViewModel);
                return true;
            }
        }
        return false;
    };
    ViewModelInstanceList.prototype.removeInstance = function (instance) {
        this.wakeOwners();
        if (instance.runtimeInstance != null) {
            this._viewModelInstanceValue.removeInstance(instance.runtimeInstance);
            instance.removeParent(this._parentViewModel);
        }
    };
    ViewModelInstanceList.prototype.removeInstanceAt = function (index) {
        this.wakeOwners();
        this._viewModelInstanceValue.removeInstanceAt(index);
    };
    ViewModelInstanceList.prototype.instanceAt = function (index) {
        var runtimeInstance = this._viewModelInstanceValue.instanceAt(index);
        if (runtimeInstance != null) {
            var viewModelInstance = new ViewModelInstance(runtimeInstance, this._parentViewModel);
            (0,_utils__WEBPACK_IMPORTED_MODULE_3__.createFinalization)(viewModelInstance, runtimeInstance);
            return viewModelInstance;
        }
        return null;
    };
    ViewModelInstanceList.prototype.swap = function (a, b) {
        this.wakeOwners();
        this._viewModelInstanceValue.swap(a, b);
    };
    ViewModelInstanceList.prototype.internalHandleCallback = function (callback) {
        callback();
    };
    return ViewModelInstanceList;
}(ViewModelInstanceValue));

var ViewModelInstanceColor = /** @class */ (function (_super) {
    __extends(ViewModelInstanceColor, _super);
    function ViewModelInstanceColor(instance, parent) {
        return _super.call(this, instance, parent) || this;
    }
    Object.defineProperty(ViewModelInstanceColor.prototype, "value", {
        get: function () {
            return this._viewModelInstanceValue.value;
        },
        set: function (val) {
            this.wakeOwners();
            this._viewModelInstanceValue.value = val;
        },
        enumerable: false,
        configurable: true
    });
    ViewModelInstanceColor.prototype.rgb = function (r, g, b) {
        this.wakeOwners();
        this._viewModelInstanceValue.rgb(r, g, b);
    };
    ViewModelInstanceColor.prototype.rgba = function (r, g, b, a) {
        this.wakeOwners();
        this._viewModelInstanceValue.argb(a, r, g, b);
    };
    ViewModelInstanceColor.prototype.argb = function (a, r, g, b) {
        this.wakeOwners();
        this._viewModelInstanceValue.argb(a, r, g, b);
    };
    // Value 0 to 255
    ViewModelInstanceColor.prototype.alpha = function (a) {
        this.wakeOwners();
        this._viewModelInstanceValue.alpha(a);
    };
    // Value 0 to 1
    ViewModelInstanceColor.prototype.opacity = function (o) {
        this.wakeOwners();
        this._viewModelInstanceValue.alpha(Math.round(Math.max(0, Math.min(1, o)) * 255));
    };
    ViewModelInstanceColor.prototype.internalHandleCallback = function (callback) {
        callback(this.value);
    };
    return ViewModelInstanceColor;
}(ViewModelInstanceValue));

var ViewModelInstanceAssetImage = /** @class */ (function (_super) {
    __extends(ViewModelInstanceAssetImage, _super);
    function ViewModelInstanceAssetImage(instance, root) {
        return _super.call(this, instance, root) || this;
    }
    Object.defineProperty(ViewModelInstanceAssetImage.prototype, "value", {
        set: function (image) {
            var _a;
            this.wakeOwners();
            this._viewModelInstanceValue.value((_a = image === null || image === void 0 ? void 0 : image.nativeImage) !== null && _a !== void 0 ? _a : null);
        },
        enumerable: false,
        configurable: true
    });
    ViewModelInstanceAssetImage.prototype.internalHandleCallback = function (callback) {
        callback();
    };
    return ViewModelInstanceAssetImage;
}(ViewModelInstanceValue));

var ViewModelInstanceAssetFont = /** @class */ (function (_super) {
    __extends(ViewModelInstanceAssetFont, _super);
    function ViewModelInstanceAssetFont(instance, root) {
        return _super.call(this, instance, root) || this;
    }
    Object.defineProperty(ViewModelInstanceAssetFont.prototype, "value", {
        set: function (font) {
            var _a;
            this.wakeOwners();
            this._viewModelInstanceValue.value((_a = font === null || font === void 0 ? void 0 : font.nativeFont) !== null && _a !== void 0 ? _a : null);
        },
        enumerable: false,
        configurable: true
    });
    ViewModelInstanceAssetFont.prototype.internalHandleCallback = function (callback) {
        callback();
    };
    return ViewModelInstanceAssetFont;
}(ViewModelInstanceValue));

var ViewModelInstanceArtboard = /** @class */ (function (_super) {
    __extends(ViewModelInstanceArtboard, _super);
    function ViewModelInstanceArtboard(instance, root) {
        return _super.call(this, instance, root) || this;
    }
    Object.defineProperty(ViewModelInstanceArtboard.prototype, "value", {
        set: function (artboard) {
            var _a, _b;
            this.wakeOwners();
            var bindableArtboard;
            if (artboard.isBindableArtboard) {
                bindableArtboard = artboard;
            }
            else {
                bindableArtboard = artboard.file.internalBindableArtboardFromArtboard(artboard.nativeArtboard);
            }
            this._viewModelInstanceValue.value((_a = bindableArtboard === null || bindableArtboard === void 0 ? void 0 : bindableArtboard.nativeArtboard) !== null && _a !== void 0 ? _a : null);
            if (bindableArtboard === null || bindableArtboard === void 0 ? void 0 : bindableArtboard.nativeViewModel) {
                this._viewModelInstanceValue.viewModelInstance((_b = bindableArtboard === null || bindableArtboard === void 0 ? void 0 : bindableArtboard.nativeViewModel) !== null && _b !== void 0 ? _b : null);
            }
        },
        enumerable: false,
        configurable: true
    });
    ViewModelInstanceArtboard.prototype.internalHandleCallback = function (callback) {
        callback();
    };
    return ViewModelInstanceArtboard;
}(ViewModelInstanceValue));

// Loads Rive data from a URI via fetch.
var loadRiveFile = function (src) { return __awaiter(void 0, void 0, void 0, function () {
    var req, res, buffer;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                req = new Request(src);
                return [4 /*yield*/, fetch(req)];
            case 1:
                res = _a.sent();
                if (!res.ok) {
                    throw new Error("Failed to fetch the Rive file: HTTP ".concat(res.status));
                }
                return [4 /*yield*/, res.arrayBuffer()];
            case 2:
                buffer = _a.sent();
                return [2 /*return*/, buffer];
        }
    });
}); };
// #endregion
// #region utility functions
/*
 * Utility function to ensure an object is a string array
 */
var mapToStringArray = function (obj) {
    if (typeof obj === "string") {
        return [obj];
    }
    else if (obj instanceof Array) {
        return obj;
    }
    // If obj is undefined, return empty array
    return [];
};
// #endregion
// #region testing utilities
// Exports to only be used for tests
var Testing = {
    EventManager: EventManager,
    TaskQueueManager: TaskQueueManager,
};
// #endregion
// #region asset loaders
/**
 * Decodes bytes into an audio asset.
 *
 * Be sure to call `.unref()` on the audio once it is no longer needed. This
 * allows the engine to clean it up when it is not used by any more animations.
 */
var decodeAudio = function (bytes) { return __awaiter(void 0, void 0, void 0, function () {
    var decodedPromise, audio, audioWrapper;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                decodedPromise = new Promise(function (resolve) {
                    return _runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.RuntimeLoader.getInstance(function (rive) {
                        rive.decodeAudio(bytes, resolve, null);
                    });
                });
                return [4 /*yield*/, decodedPromise];
            case 1:
                audio = _a.sent();
                audioWrapper = new _utils__WEBPACK_IMPORTED_MODULE_3__.AudioWrapper(audio);
                _utils__WEBPACK_IMPORTED_MODULE_3__.finalizationRegistry.register(audioWrapper, audio);
                return [2 /*return*/, audioWrapper];
        }
    });
}); };
/**
 * Decodes bytes into an image.
 *
 * Be sure to call `.unref()` on the image once it is no longer needed. This
 * allows the engine to clean it up when it is not used by any more animations.
 */
var decodeImage = function (bytes) { return __awaiter(void 0, void 0, void 0, function () {
    var decodedPromise, image, imageWrapper;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                decodedPromise = new Promise(function (resolve) {
                    return _runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.RuntimeLoader.getInstance(function (rive) {
                        rive.decodeImage(bytes, resolve, null);
                    });
                });
                return [4 /*yield*/, decodedPromise];
            case 1:
                image = _a.sent();
                imageWrapper = new _utils__WEBPACK_IMPORTED_MODULE_3__.ImageWrapper(image);
                _utils__WEBPACK_IMPORTED_MODULE_3__.finalizationRegistry.register(imageWrapper, image);
                return [2 /*return*/, imageWrapper];
        }
    });
}); };
/**
 * Decodes bytes into a font.
 *
 * Be sure to call `.unref()` on the font once it is no longer needed. This
 * allows the engine to clean it up when it is not used by any more animations.
 */
var decodeFont = function (bytes) { return __awaiter(void 0, void 0, void 0, function () {
    var decodedPromise, font, fontWrapper;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                decodedPromise = new Promise(function (resolve) {
                    return _runtimeLoader__WEBPACK_IMPORTED_MODULE_1__.RuntimeLoader.getInstance(function (rive) {
                        rive.decodeFont(bytes, resolve, null);
                    });
                });
                return [4 /*yield*/, decodedPromise];
            case 1:
                font = _a.sent();
                fontWrapper = new _utils__WEBPACK_IMPORTED_MODULE_3__.FontWrapper(font);
                _utils__WEBPACK_IMPORTED_MODULE_3__.finalizationRegistry.register(fontWrapper, font);
                return [2 /*return*/, fontWrapper];
        }
    });
}); };
// #endregion

})();

/******/ 	return __webpack_exports__;
/******/ })()
;
});
//# sourceMappingURL=rive.js.map