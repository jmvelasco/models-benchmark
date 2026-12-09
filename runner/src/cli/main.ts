import { parseCliArguments, type CliCommand } from "./arguments";
import { dispatchCommand } from "./command-dispatcher";

export interface CliIo {
  write(message: string): void;
}

export type CommandDispatcher = (
  command: Exclude<CliCommand, { kind: "help" }>,
  output: CliIo,
) => Promise<void>;

const defaultIo: CliIo = { write: (message) => console.log(message) };

function helpText(): string {
  return [
    "Uso:",
    "  bun run run [--target DIR] [--logs DIR] [--reports DIR] [--timeout SEG] [--test-timeout SEG] [--prompt TEXTO]",
    "  bun run report [--run RUN_ID] [--logs DIR] [--reports DIR]",
    "  bun run consolidate [--model MODELO] [--timeout SEG] [--logs DIR] [--reports DIR]",
    "",
    "Variables: BENCHMARK_TARGET_DIR, BENCHMARK_LOGS_ROOT, BENCHMARK_REPORTS_ROOT, CONSOLIDATOR_MODEL.",
  ].join("\n");
}

export async function main(
  argv: string[],
  io: CliIo = defaultIo,
  dispatch: CommandDispatcher = dispatchCommand,
): Promise<number> {
  try {
    const command = parseCliArguments(argv);
    if (command.kind === "help") {
      io.write(helpText());
    } else {
      await dispatch(command, io);
    }
    return 0;
  } catch (error) {
    io.write(`ERROR: ${error instanceof Error ? error.message : String(error)}`);
    return 1;
  }
}

if (import.meta.main) {
  process.exitCode = await main(process.argv.slice(2));
}
