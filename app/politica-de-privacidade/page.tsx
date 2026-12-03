import type { Metadata } from "next";
import Link from "next/link";

import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Política de Privacidade — ADvoLink",
  alternates: { canonical: "/politica-de-privacidade" },
  description:
    "Quais dados o AdvoLink coleta, para que usa, com quem compartilha e como você exerce seus direitos pela LGPD.",
};

// TODO: preencher antes de publicar o site.
const CONTROLADOR = "[Razão social ou nome do responsável], inscrito no CNPJ/CPF nº [número]";
const EMAIL_PRIVACIDADE = "[e-mail de privacidade]";

export default function PoliticaDePrivacidadePage() {
  return (
    <LegalPage
      title="Política de Privacidade"
      updatedAt="1º de dezembro de 2026"
      intro={
        <p>
          Esta política explica quais dados pessoais o AdvoLink trata, por que, por quanto tempo e como você
          pode exercer seus direitos, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, a “LGPD”).
          Ela vale para o site, para as contas de advogados e escritórios e para quem visita as páginas
          publicadas na plataforma.
        </p>
      }
    >
      <h2>1. Quem é o responsável pelos seus dados</h2>
      <p>
        O controlador dos dados tratados pelo AdvoLink é {CONTROLADOR}. Para qualquer assunto sobre privacidade,
        inclusive para falar com o encarregado de dados, escreva para <strong>{EMAIL_PRIVACIDADE}</strong>.
      </p>

      <h2>2. Quais dados coletamos</h2>
      <h3>Se você cria uma conta</h3>
      <ul>
        <li>Dados de cadastro: nome, e-mail, nome de usuário e senha (guardada de forma criptografada).</li>
        <li>
          Dados do seu perfil profissional que você decide publicar: foto, número da OAB, áreas de atuação,
          formação, endereço do escritório, telefones, links e redes sociais.
        </li>
        <li>Métricas da sua página, como número de visualizações e de cliques em cada link.</li>
        <li>Dados de cobrança, quando houver plano pago, tratados pelo provedor de pagamento.</li>
      </ul>
      <h3>Se você visita o site ou uma página publicada no AdvoLink</h3>
      <ul>
        <li>
          Dados técnicos de navegação, como endereço IP, data e hora de acesso, tipo de navegador e de
          dispositivo e a página de origem.
        </li>
        <li>Interações com a página, como visualizações e cliques nos links, usadas de forma agregada.</li>
      </ul>
      <h3>Se você fala com a gente pelo formulário de contato</h3>
      <p>
        O formulário do site não guarda sua mensagem: ele apenas abre o WhatsApp com o texto preenchido. A
        partir daí, a conversa segue as regras do próprio WhatsApp.
      </p>

      <h2>3. Para que usamos os dados</h2>
      <ul>
        <li>Criar e manter sua conta, autenticar seu acesso e publicar sua página.</li>
        <li>Mostrar a você as métricas de alcance da sua página.</li>
        <li>Processar pagamentos e emitir documentos fiscais, quando houver plano pago.</li>
        <li>Responder a dúvidas e pedidos de suporte.</li>
        <li>Proteger a plataforma contra fraudes, abusos e acessos indevidos.</li>
        <li>Cumprir obrigações legais, como a guarda de registros de acesso exigida pelo Marco Civil da Internet.</li>
      </ul>

      <h2>4. Bases legais</h2>
      <p>Tratamos dados pessoais com base nas hipóteses previstas no art. 7º da LGPD, principalmente:</p>
      <ul>
        <li><strong>Execução de contrato</strong>, para oferecer a conta e os recursos que você contratou.</li>
        <li><strong>Cumprimento de obrigação legal ou regulatória</strong>, como a guarda de registros de acesso e obrigações fiscais.</li>
        <li><strong>Legítimo interesse</strong>, para segurança, prevenção a fraudes e melhoria do serviço, sempre respeitando seus direitos.</li>
        <li><strong>Consentimento</strong>, quando ele for necessário, e você pode retirá-lo a qualquer momento.</li>
      </ul>

      <h2>5. Com quem compartilhamos</h2>
      <p>Não vendemos dados pessoais. Compartilhamos apenas o necessário com:</p>
      <ul>
        <li>Provedores de infraestrutura, como hospedagem, banco de dados e envio de e-mails.</li>
        <li>Provedores de pagamento, quando houver plano pago. Não guardamos os dados do seu cartão.</li>
        <li>Autoridades públicas, quando houver obrigação legal ou ordem judicial.</li>
      </ul>
      <p>
        Alguns desses fornecedores podem armazenar dados fora do Brasil. Nesses casos, a transferência segue as
        regras do capítulo V da LGPD.
      </p>
      <p>
        As informações que você publica no seu perfil ficam visíveis para qualquer pessoa que acesse a sua
        página, porque essa é a finalidade do serviço.
      </p>

      <h2>6. Cookies e armazenamento no navegador</h2>
      <ul>
        <li>Cookies de sessão, necessários para manter você conectado à sua conta.</li>
        <li>Armazenamento local do navegador para lembrar a sua preferência de tema claro ou escuro.</li>
      </ul>
      <p>
        Você pode apagar cookies e dados do site nas configurações do navegador, mas o login pode deixar de
        funcionar até que você entre de novo.
      </p>

      <h2>7. Por quanto tempo guardamos</h2>
      <ul>
        <li>Dados da conta e do perfil: enquanto a conta estiver ativa. Depois do encerramento, são excluídos ou anonimizados, salvo o que a lei obrigar a manter.</li>
        <li>Registros de acesso: pelo menos 6 meses, como determina o Marco Civil da Internet (Lei nº 12.965/2014).</li>
        <li>Dados fiscais e de pagamento: pelo prazo exigido pela legislação tributária.</li>
      </ul>

      <h2>8. Seus direitos</h2>
      <p>Pelo art. 18 da LGPD, você pode, a qualquer momento:</p>
      <ul>
        <li>Confirmar se tratamos seus dados e acessá-los.</li>
        <li>Corrigir dados incompletos, inexatos ou desatualizados.</li>
        <li>Pedir anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desacordo com a lei.</li>
        <li>Pedir a portabilidade dos seus dados.</li>
        <li>Pedir a eliminação de dados tratados com base no seu consentimento e revogar esse consentimento.</li>
        <li>Saber com quem compartilhamos seus dados.</li>
      </ul>
      <p>
        Para exercer esses direitos, escreva para <strong>{EMAIL_PRIVACIDADE}</strong>. Você também pode
        apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).
      </p>

      <h2>9. Segurança</h2>
      <p>
        Usamos medidas técnicas e administrativas para proteger os dados, como conexão criptografada (HTTPS),
        senhas armazenadas com criptografia e acesso restrito aos sistemas. Nenhum sistema é totalmente imune a
        incidentes, mas, se algum ocorrer, comunicaremos os afetados e a ANPD nos termos da lei.
      </p>

      <h2>10. Crianças e adolescentes</h2>
      <p>O AdvoLink é voltado a profissionais e não se destina a menores de 18 anos.</p>

      <h2>11. Mudanças nesta política</h2>
      <p>
        Podemos atualizar esta política para refletir mudanças no serviço ou na lei. A data da última
        atualização fica no topo da página e, se a mudança for relevante, avisaremos quem tem conta.
      </p>
      <p>
        Veja também como o AdvoLink trata a publicidade na advocacia em{" "}
        <Link href="/conformidade-oab">Conformidade com a OAB</Link>.
      </p>
    </LegalPage>
  );
}
