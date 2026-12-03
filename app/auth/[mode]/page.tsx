import type { Metadata } from "next";

import AuthView, { type AuthMode } from "./components/AuthView";

// Só existem /auth/login e /auth/registrar: são geradas no build e qualquer outro valor dá 404.
export const dynamicParams = false;

export function generateStaticParams(): { mode: AuthMode }[] {
    return [{ mode: "login" }, { mode: "registrar" }];
}

const pageMetadata: Record<AuthMode, Metadata> = {
    login: {
        title: "Entrar — ADvoLink",
        description: "Acesse sua conta no AdvoLink e gerencie sua página profissional.",
        // tela de acesso não precisa aparecer na busca
        robots: { index: false, follow: true },
        alternates: { canonical: "/auth/login" },
    },
    registrar: {
        title: "Crie sua página grátis — ADvoLink",
        description:
            "Crie grátis sua página profissional de advogado com WhatsApp, agendamento e redes sociais em um só link.",
        alternates: { canonical: "/auth/registrar" },
    },
};

export async function generateMetadata({ params }: PageProps<"/auth/[mode]">): Promise<Metadata> {
    const { mode } = await params;
    return pageMetadata[mode as AuthMode];
}

export default async function AuthPage({ params }: PageProps<"/auth/[mode]">) {
    const { mode } = await params;
    return <AuthView mode={mode as AuthMode} />;
}
