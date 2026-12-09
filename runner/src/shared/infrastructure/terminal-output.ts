const ansiEscapePattern =
  /\u001b(?:\][^\u0007]*(?:\u0007|\u001b\\)|\[[0-?]*[ -/]*[@-~]|[@-_])/g;
const disallowedControlPattern = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f]/g;

export function sanitizeTerminalOutput(value: string): string {
  return value.replace(ansiEscapePattern, "").replace(disallowedControlPattern, "");
}
