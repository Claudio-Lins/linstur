export async function register(): Promise<void> {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const dotenvx = await import("@dotenvx/dotenvx");
    dotenvx.config({ ignore: ["MISSING_ENV_FILE"] });
  }
}
