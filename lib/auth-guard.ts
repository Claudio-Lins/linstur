import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth, type AuthSession } from "@/lib/auth";

/**
 * Obtém a sessão atual no servidor a partir dos headers da requisição.
 */
export async function getServerSession(): Promise<AuthSession | null> {
  return auth.api.getSession({
    headers: await headers(),
  });
}

/**
 * Garante que existe uma sessão autenticada com papel de administrador.
 * Lança erro caso não esteja autenticado ou não seja admin.
 */
export async function requireAdminSession(): Promise<AuthSession> {
  const session = await getServerSession();
  if (!session) {
    throw new Error("UNAUTHORIZED");
  }
  if (session.user.role !== "admin") {
    throw new Error("FORBIDDEN");
  }
  return session;
}

/**
 * Converte erros de autenticação/autorização em respostas HTTP padronizadas.
 */
export function handleAdminApiError(
  error: unknown,
  fallbackMessage = "Internal server error",
): NextResponse {
  const msg = error instanceof Error ? error.message : fallbackMessage;
  if (msg === "UNAUTHORIZED") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (msg === "FORBIDDEN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  console.error("[AdminAPI]", error);
  return NextResponse.json({ error: fallbackMessage }, { status: 500 });
}
