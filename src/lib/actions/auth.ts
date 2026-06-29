'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { gqlClient } from '@/lib/graphql/client';
import { LOGIN, REGISTER_USER, FORGOT_PASSWORD } from '@/lib/graphql/mutations';

const JWT_COOKIE = 'strapi_jwt';
const COOKIE_OPTS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  maxAge: 60 * 60 * 24 * 7, // 7 dias
  path: '/',
};

type ActionResult = { error?: string; success?: boolean };

// ─── Login com email + password (Strapi local) ─────────────────────────────

export async function loginAction(formData: FormData): Promise<ActionResult> {
  const identifier = String(formData.get('identifier') ?? '');
  const password   = String(formData.get('password') ?? '');

  if (!identifier || !password) {
    return { error: 'Email e palavra-passe são obrigatórios.' };
  }

  try {
    const res = await gqlClient.request<{
      login: { jwt: string; user: { id: string; email: string; username: string } };
    }>(LOGIN, { identifier, password });

    const jar = await cookies();
    jar.set(JWT_COOKIE, res.login.jwt, COOKIE_OPTS);
    return { success: true };
  } catch (err: unknown) {
    const msg = extractStrapiError(err);
    return { error: msg ?? 'Credenciais inválidas. Tente novamente.' };
  }
}

// ─── Registo (cria conta no Strapi) ───────────────────────────────────────

export async function registerAction(formData: FormData): Promise<ActionResult> {
  const username = String(formData.get('username') ?? '');
  const email    = String(formData.get('email') ?? '');
  const password = String(formData.get('password') ?? '');

  if (!username || !email || !password) {
    return { error: 'Todos os campos são obrigatórios.' };
  }
  if (password.length < 8) {
    return { error: 'A palavra-passe deve ter pelo menos 8 caracteres.' };
  }

  try {
    const res = await gqlClient.request<{
      register: { jwt: string; user: { id: string; email: string } };
    }>(REGISTER_USER, { username, email, password });

    const jar = await cookies();
    jar.set(JWT_COOKIE, res.register.jwt, COOKIE_OPTS);
    return { success: true };
  } catch (err: unknown) {
    const msg = extractStrapiError(err);
    return { error: msg ?? 'Não foi possível criar a conta. O email pode já estar em uso.' };
  }
}

// ─── Recuperação de senha ──────────────────────────────────────────────────

export async function forgotPasswordAction(formData: FormData): Promise<ActionResult> {
  const email = String(formData.get('email') ?? '');
  if (!email) return { error: 'Introduza o seu email.' };

  try {
    await gqlClient.request(FORGOT_PASSWORD, { email });
    return { success: true };
  } catch {
    // Não revelar se o email existe ou não (segurança)
    return { success: true };
  }
}

// ─── Logout ────────────────────────────────────────────────────────────────

export async function logoutAction() {
  const jar = await cookies();
  jar.delete(JWT_COOKIE);
  redirect('/');
}

// ─── Utilitário: ler JWT do cookie ────────────────────────────────────────

export async function getJwt(): Promise<string | null> {
  const jar = await cookies();
  return jar.get(JWT_COOKIE)?.value ?? null;
}

// ─── Helper: extrair mensagem de erro do Strapi GraphQL ───────────────────

function extractStrapiError(err: unknown): string | null {
  if (
    err &&
    typeof err === 'object' &&
    'response' in err &&
    err.response &&
    typeof err.response === 'object' &&
    'errors' in err.response
  ) {
    const errors = (err.response as { errors: Array<{ message: string }> }).errors;
    return errors?.[0]?.message ?? null;
  }
  return null;
}
