const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("huamian", {
  platform: process.platform,
  transaction: (action, payload) => ipcRenderer.invoke("huamian:transaction", action, payload),
  localSkills: (action, payload) => ipcRenderer.invoke("huamian:local-skills", action, payload),
  grokMemory: (action, payload) => ipcRenderer.invoke("huamian:grok-memory", action, payload),
  beginner: (action, payload) => ipcRenderer.invoke("huamian:beginner", action, payload),
  upstream: Object.freeze({
    catalog: () => ipcRenderer.invoke("huamian:beginner", "catalog"),
    status: (seat) => ipcRenderer.invoke("huamian:beginner", "upstream-status", { seat }),
    prepare: (seat, confirm) => ipcRenderer.invoke("huamian:beginner", "upstream-prepare", { seat, confirm: confirm === true }),
  }),
  relay: (action, payload) => ipcRenderer.invoke("huamian:relay", action, payload),
  workbenchMcp: action => ipcRenderer.invoke('huamian:workbench-mcp', action),
  gateway: (action, payload) => ipcRenderer.invoke('huamian:gateway', action, payload),
  onGateway: (fn) => {
    const listener = (_event, entry) => fn(entry);
    ipcRenderer.on('huamian:gateway-event', listener);
    return () => ipcRenderer.removeListener('huamian:gateway-event', listener);
  },
  kernel: Object.freeze({
    status: () => ipcRenderer.invoke("huamian:kernel-status"),
    snapshot: () => ipcRenderer.invoke("huamian:kernel-snapshot"),
    start: (options) => ipcRenderer.invoke("huamian:kernel-start", options),
    stop: () => ipcRenderer.invoke("huamian:kernel-stop"),
    setRoutes: (routes) => ipcRenderer.invoke("huamian:kernel-routes", routes),
    getSelfHeal: () => ipcRenderer.invoke("huamian:kernel-self-heal"),
    setSelfHeal: (config) => ipcRenderer.invoke("huamian:kernel-self-heal", config),
    getBudget: () => ipcRenderer.invoke("huamian:kernel-budget"),
    setBudget: (patch) => ipcRenderer.invoke("huamian:kernel-budget", patch),
    getChaos: () => ipcRenderer.invoke("huamian:kernel-chaos"),
    runChaos: (payload) => ipcRenderer.invoke("huamian:kernel-chaos", payload),
    getPlugins: () => ipcRenderer.invoke("huamian:kernel-plugins"),
    setPlugin: (patch) => ipcRenderer.invoke("huamian:kernel-plugins", patch),
    getLocalEngines: () => ipcRenderer.invoke("huamian:kernel-local-engines"),
    probeLocalEngines: (options) => ipcRenderer.invoke("huamian:kernel-local-engines", { probe: true, ...(options && typeof options === "object" ? options : {}) }),
    injectDemo: (options) => ipcRenderer.invoke("huamian:kernel-demo-inject", options),
    exportDiagnostics: (options) => ipcRenderer.invoke("huamian:kernel-diagnostics-export", options),
    exportOtlp: (options) => ipcRenderer.invoke("huamian:kernel-otlp", options),
    queryTraces: (options) => ipcRenderer.invoke("huamian:kernel-traces", options),
    relayStatus: () => ipcRenderer.invoke("huamian:kernel-relay-status"),
    probeRelay: (options) => ipcRenderer.invoke("huamian:kernel-relay-probe", options),
    switchModel: (modelOrPayload, options) => {
      const payload = typeof modelOrPayload === "string"
        ? { modelId: modelOrPayload, ...(options && typeof options === "object" ? options : {}) }
        : (modelOrPayload && typeof modelOrPayload === "object" ? modelOrPayload : {});
      return ipcRenderer.invoke("huamian:kernel-relay-switch", payload);
    },
    onEvent: (fn) => {
      if (typeof fn !== "function") return () => {};
      const listener = (_event, entry) => fn(entry);
      ipcRenderer.on("huamian:kernel-event", listener);
      return () => ipcRenderer.removeListener("huamian:kernel-event", listener);
    },
  }),
  compose: (payload) => ipcRenderer.invoke("huamian:compose", payload),
  evaluate: (answer, options) => ipcRenderer.invoke("huamian:evaluate", answer, options),
  meta: () => ipcRenderer.invoke("huamian:meta"),
  activate: (payload) => ipcRenderer.invoke("huamian:activate", payload),
  inspect: () => ipcRenderer.invoke("huamian:inspect"),
  gemini: (verb, payload) => ipcRenderer.invoke("huamian:gemini", verb, payload),
  seat: (seatId, verb, payload) => ipcRenderer.invoke("huamian:seat", seatId, verb, payload),
  toolbox: (payload) => ipcRenderer.invoke("huamian:toolbox", payload),
  originalToolbox: (action, payload) => ipcRenderer.invoke("huamian:original-toolbox", action, payload),
  onOriginalToolbox: (fn) => {
    const listener = (_event, entry) => fn(entry);
    ipcRenderer.on("huamian:original-toolbox-event", listener);
    return () => ipcRenderer.removeListener("huamian:original-toolbox-event", listener);
  },
  toolsHealth: (payload) => ipcRenderer.invoke("huamian:tools-health", payload),
  workflowTemplates: () => ipcRenderer.invoke("huamian:workflow-templates"),
  workflows: () => ipcRenderer.invoke("huamian:workflows"),
  workflowPlan: (payload) => ipcRenderer.invoke("huamian:workflow-plan", payload),
  workflowStart: (payload) => ipcRenderer.invoke("huamian:workflow-start", payload),
  startWorkflow: (payload) => ipcRenderer.invoke("huamian:workflow-start", payload),
  workflowStatus: (taskId) => ipcRenderer.invoke("huamian:workflow-status", taskId),
  getWorkflow: (taskId) => ipcRenderer.invoke("huamian:workflow-status", taskId),
  workflowList: () => ipcRenderer.invoke("huamian:workflow-list"),
  workflowPause: (taskId) => ipcRenderer.invoke("huamian:workflow-pause", taskId),
  workflowResume: (taskId, input) => ipcRenderer.invoke("huamian:workflow-resume", { id: taskId, input }),
  workflowCancel: (taskId) => ipcRenderer.invoke("huamian:workflow-cancel", taskId),
  cancelWorkflow: (taskId) => ipcRenderer.invoke("huamian:workflow-cancel", taskId),
  workflowClear: (taskId) => ipcRenderer.invoke("huamian:workflow-clear", taskId),
  idaStatus: (payload) => ipcRenderer.invoke("huamian:ida-status", payload),
  idaCall: (payload) => ipcRenderer.invoke("huamian:ida-call", payload),
  onWorkflow: (fn) => {
    const listener = (_event, entry) => fn(entry);
    ipcRenderer.on("huamian:workflow-event", listener);
    return () => ipcRenderer.removeListener("huamian:workflow-event", listener);
  },
  onWorkflowEvent: (fn) => {
    const listener = (_event, entry) => fn(entry);
    ipcRenderer.on("huamian:workflow-event", listener);
    return () => ipcRenderer.removeListener("huamian:workflow-event", listener);
  },
  openDocs: () => ipcRenderer.invoke("huamian:open-docs"),
  openExternal: (url) => ipcRenderer.invoke("huamian:open-external", url),
  minimize: () => ipcRenderer.invoke("window:minimize"),
  view: (action) => ipcRenderer.invoke('window:view', action),
  onView: (fn) => {
    const listener = (_event, state) => fn(state);
    ipcRenderer.on('window:view-changed', listener);
    return () => ipcRenderer.removeListener('window:view-changed', listener);
  },
  maximize: () => ipcRenderer.invoke("window:maximize"),
  close: () => ipcRenderer.invoke("window:close"),
});
