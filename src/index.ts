#!/usr/bin/env node
// Must stay first: it reserves stdout for the protocol before any dependency loads.
import { protocolStdout } from "./stdio-guard.js";
import "./sqlite-compat.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import chalk from "chalk";
<<<<<<< HEAD

=======
import { ALLOWED_PRIVATE_HOSTS, ALLOW_EVALUATE, ALLOW_UNSAFE_OPTIONS, CAPTCHA_AUTONOMOUS, DEFAULT_STEALTH_PROFILE, DEFAULT_WAIT_STRATEGY, SERVER_VERSION, SHUTDOWN_DEADLINE_MS, WEBSOCKET_OBSERVE_ONLY, assertNetworkSandboxPolicy } from "./config.js";
import { runWithRequestSignal } from "./request-context.js";
import { anyOutputSchema, browseOutputSchema, browseToolShape, consoleOutputSchema, consoleToolShape, findOutputSchema, findToolShape, formsOutputSchema, formsToolShape, linksOutputSchema, linksToolShape, networkSummaryOutputSchema, networkSummaryToolShape, outlineOutputSchema, outlineToolShape, screenshotOutputSchema, screenshotToolShape, sequenceOutputSchema, sequenceToolShape, sessionActionOutputSchema, sessionActionToolShape, sessionCloseOutputSchema, sessionCloseToolShape, sessionNavigateOutputSchema, sessionNavigateToolShape, sessionResumeOutputSchema, sessionResumeToolShape, sessionSnapshotOutputSchema, sessionSnapshotToolShape, sessionStartOutputSchema, sessionStartToolShape, snapshotOutputSchema, snapshotToolShape, statusOutputSchema, type BrowseToolInput, type ConsoleToolInput, type FindToolInput, type FormsToolInput, type LinksToolInput, type NetworkSummaryToolInput, type OutlineToolInput, type ScreenshotToolInput, type SequenceToolInput, type SessionActionToolInput, type SessionCloseToolInput, type SessionNavigateToolInput, type SessionResumeToolInput, type SessionSnapshotToolInput, type SessionStartToolInput, type SnapshotToolInput } from "./schemas.js";
import { handleBrowse, handleConsole, handleFind, handleForms, handleLinks, handleNetworkSummary, handleOutline, handleScreenshot, handleSequence, handleSnapshot, handleStatus } from "./tool-handlers.js";
import { closeActiveSessions, handleSessionAction, handleSessionClose, handleSessionNavigate, handleSessionResume, handleSessionSnapshot, handleSessionStart } from "./sessions.js";
>>>>>>> upstream/main
import { closeActiveBrowsers, rejectPendingBrowses, setBrowserShuttingDown } from "./browser-runtime.js";
import { SHUTDOWN_DEADLINE_MS, assertNetworkSandboxPolicy, loadConfig } from "./config.js";
import { createCamoufoxServer } from "./createServer.js";
import { startHttpServer } from "./httpServer.js";
import { closeActiveSessions } from "./sessions.js";
import { describeError } from "./utils.js";

// Fork (Scholz/camoufox-mcp-docker): neben stdio auch ein HTTP-Transport (MCP_TRANSPORT=http)
// für den Docker-Betrieb auf der NAS. Der Shutdown-Ablauf folgt upstream src/index.ts.

type ShutdownHandler = () => Promise<void>;

async function startStdioServer(onPipeClosed: (reason: string) => void): Promise<ShutdownHandler> {
  const server = createCamoufoxServer();
  const transport = new StdioServerTransport(process.stdin, protocolStdout);

  // A client that goes away closes the pipes without sending a signal. An idle
  // server then exits on its own, but an open session or in-flight browse keeps
  // Node and the browser alive, so treat the closed pipe as the shutdown request.
  // Only in stdio mode: in HTTP mode stdin is usually /dev/null and ends at once.
  process.stdin.on("end", () => onPipeClosed("stdin end"));
  process.stdin.on("close", () => onPipeClosed("stdin close"));
  protocolStdout.on("error", () => onPipeClosed("stdout error"));
  process.stdout.on("error", () => onPipeClosed("stdout error"));

  await server.connect(transport);
  console.error(chalk.yellow("Camoufox MCP Server is running on stdio..."));

  return async () => {
    await server.close();
  };
}

<<<<<<< HEAD
async function main(): Promise<void> {
  assertNetworkSandboxPolicy();
  const config = loadConfig();
  if (config.debugLocale) {
    process.env.MCP_DEBUG_LOCALE = "true";
=======
server.registerTool(
  "camoufox_status",
  {
    description: "Return server, browser, queue, session, and policy status without launching a page.",
    inputSchema: {},
    outputSchema: statusOutputSchema,
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  async () => handleStatus(),
);

registerJsonTool("browse", "Navigate once and return bounded page content.", browseToolShape, readOnlyOpenWorld, async (input) => handleBrowse(input as BrowseToolInput), browseOutputSchema);
registerJsonTool("browse_snapshot", "Navigate once and return visible text, ARIA snapshot, and interactive metadata.", snapshotToolShape, readOnlyOpenWorld, async (input) => handleSnapshot(input as SnapshotToolInput), snapshotOutputSchema);
registerJsonTool("browse_sequence", "Navigate once, run bounded selector actions, then return final state.", sequenceToolShape, nonReadOnlyOpenWorld, async (input) => handleSequence(input as SequenceToolInput), sequenceOutputSchema);
registerJsonTool("browse_links", "Navigate once and return only visible navigable links.", linksToolShape, readOnlyOpenWorld, async (input) => handleLinks(input as LinksToolInput), linksOutputSchema);
registerJsonTool("browse_forms", "Navigate once and return form fields and submit controls.", formsToolShape, readOnlyOpenWorld, async (input) => handleForms(input as FormsToolInput), formsOutputSchema);
registerJsonTool("browse_outline", "Navigate once and return page headings and landmarks.", outlineToolShape, readOnlyOpenWorld, async (input) => handleOutline(input as OutlineToolInput), outlineOutputSchema);
registerJsonTool("browse_find", "Navigate once, search visible text, and return bounded context matches.", findToolShape, readOnlyOpenWorld, async (input) => handleFind(input as FindToolInput), findOutputSchema);
registerJsonTool("browse_screenshot", "Navigate once and capture a bounded screenshot.", screenshotToolShape, readOnlyOpenWorld, async (input) => handleScreenshot(input as ScreenshotToolInput), screenshotOutputSchema);
registerJsonTool("browse_console", "Navigate once and return bounded console diagnostics.", consoleToolShape, readOnlyOpenWorld, async (input) => handleConsole(input as ConsoleToolInput), consoleOutputSchema);
registerJsonTool("browse_network_summary", "Navigate once and return a bounded network diagnostic summary.", networkSummaryToolShape, readOnlyOpenWorld, async (input) => handleNetworkSummary(input as NetworkSummaryToolInput), networkSummaryOutputSchema);
registerJsonTool("browse_session_start", "Start an isolated short-lived browser session.", sessionStartToolShape, nonReadOnlyOpenWorld, async (input) => handleSessionStart(input as SessionStartToolInput), sessionStartOutputSchema);
registerJsonTool("browse_session_navigate", "Navigate an existing browser session.", sessionNavigateToolShape, nonReadOnlyOpenWorld, async (input) => handleSessionNavigate(input as SessionNavigateToolInput), sessionNavigateOutputSchema);
registerJsonTool("browse_session_action", "Run one bounded action in an existing browser session.", sessionActionToolShape, nonReadOnlyOpenWorld, async (input) => handleSessionAction(input as SessionActionToolInput), sessionActionOutputSchema);
registerJsonTool("browse_session_snapshot", "Read the current state of an existing browser session.", sessionSnapshotToolShape, readOnlyOpenWorld, async (input) => handleSessionSnapshot(input as SessionSnapshotToolInput), sessionSnapshotOutputSchema);
registerJsonTool("browse_session_resume", "Resume a paused session after human action and return current state.", sessionResumeToolShape, nonReadOnlyOpenWorld, async (input) => handleSessionResume(input as SessionResumeToolInput), sessionResumeOutputSchema);
registerJsonTool("browse_session_close", "Close an existing browser session.", sessionCloseToolShape, nonReadOnlyOpenWorld, async (input) => handleSessionClose(input as SessionCloseToolInput), sessionCloseOutputSchema);

async function runServer() {
  try {
    assertNetworkSandboxPolicy();
    if (WEBSOCKET_OBSERVE_ONLY) {
      console.error(chalk.yellow("[Camoufox] CAMOUFOX_MCP_NETWORK_SANDBOX=1: page WebSockets are checked after they connect, not blocked. Private targets rely on the declared egress controls."));
    }
    const transport = new StdioServerTransport(process.stdin, protocolStdout);
    await server.connect(transport);
    console.error(chalk.yellow("Camoufox MCP Server is running on stdio..."));
  } catch (error) {
    console.error(chalk.red("Fatal error during server initialization:", error));
    process.exit(1);
>>>>>>> upstream/main
  }

  let closing = false;
  let closeTransport: ShutdownHandler = async () => {};

  const stop = async (reason: string, exitCode = 0): Promise<void> => {
    if (closing) {
      if (exitCode !== 0) {
        process.exit(exitCode);
      }
      return;
    }

    closing = true;
    setBrowserShuttingDown(true);
    console.error(chalk.yellow(`\n[Camoufox] Shutting down server after ${reason}...`));
    // Cleanup closes browsers over a pipe that may itself be wedged. Exit anyway.
    setTimeout(() => {
      console.error(chalk.red("[Camoufox] Shutdown cleanup exceeded its deadline; exiting."));
      process.exit(exitCode || 1);
    }, SHUTDOWN_DEADLINE_MS).unref();
    rejectPendingBrowses("Server is shutting down.");

    try {
      await closeActiveSessions();
      await closeActiveBrowsers();
      await closeTransport();
    } catch (shutdownError) {
      console.error(chalk.red("[Camoufox] Shutdown cleanup failed: " + describeError(shutdownError)));
      process.exitCode = 1;
    } finally {
      process.exit(exitCode);
    }
  };

  process.on("SIGINT", () => {
    void stop("SIGINT");
  });

  process.on("SIGTERM", () => {
    void stop("SIGTERM");
  });

  process.on("uncaughtException", (error) => {
    console.error(chalk.red("[Camoufox] Uncaught exception:"), error);
    void stop("uncaughtException", 1);
  });

  process.on("unhandledRejection", (reason, promise) => {
    console.error(chalk.red("[Camoufox] Unhandled rejection at:"), promise, "reason:", reason);
    void stop("unhandledRejection", 1);
  });

  closeTransport =
    config.transport === "http"
      ? (await startHttpServer(config)).close
      : await startStdioServer((reason) => {
          void stop(reason);
        });
}

main().catch((error) => {
  console.error(chalk.red("Fatal error running server:"), error);
  process.exit(1);
});
