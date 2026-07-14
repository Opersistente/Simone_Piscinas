import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { business } from "@/data/business";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Política de Privacidade",
  description: "Saiba como a Simone Piscinas trata as informações fornecidas por você em nosso site.",
  path: "/politica-de-privacidade",
});

export default function PoliticaDePrivacidadePage() {
  return (
    <>
      <PageHeader
        title="Política de Privacidade"
        description="Última atualização: julho de 2026."
        breadcrumbs={[{ label: "Política de Privacidade" }]}
      />
      <article className="bg-white py-16 sm:py-20">
        <div className="container-site max-w-2xl">
          <div className="prose prose-neutral max-w-none prose-headings:font-heading prose-a:text-pool-700">
            <p>
              Esta política descreve como o site da {business.name} trata as
              informações fornecidas por quem o visita e utiliza os
              formulários de contato e orçamento.
            </p>

            <h2>Quais dados coletamos</h2>
            <p>
              Os formulários de Contato e Orçamento deste site solicitam
              nome, telefone e informações sobre o seu projeto. Esses dados
              não são armazenados em nenhum banco de dados ou servidor deste
              site: ao enviar o formulário, uma mensagem é montada
              automaticamente e você é direcionado ao WhatsApp para
              concluir o envio diretamente para a nossa equipe. A partir
              desse momento, a conversa segue pelas políticas de privacidade
              do próprio WhatsApp.
            </p>

            <h2>Cookies e serviços de terceiros</h2>
            <p>
              Este site utiliza um mapa incorporado do Google Maps para
              exibir a nossa localização, que pode definir cookies próprios
              do Google ao ser carregado. Caso ferramentas de análise de
              audiência (como Google Analytics) sejam habilitadas no futuro,
              esta política será atualizada para refletir essa mudança.
            </p>

            <h2>Avaliações do Google</h2>
            <p>
              Quando exibidos, os depoimentos de clientes mostrados neste
              site são obtidos diretamente do perfil público da{" "}
              {business.name} no Google, por meio da API oficial do Google
              Places. Nenhum dado de quem avalia é coletado ou armazenado
              por nós além do que já é público no Google.
            </p>

            <h2>Seus direitos</h2>
            <p>
              Como não armazenamos seus dados pessoais em nossos servidores,
              qualquer solicitação sobre uma conversa iniciada pelo
              WhatsApp deve ser feita diretamente por esse canal. Em caso de
              dúvidas sobre esta política, entre em contato pelo telefone{" "}
              {business.phoneDisplay}.
            </p>

            <h2>Alterações nesta política</h2>
            <p>
              Esta política pode ser atualizada periodicamente para refletir
              mudanças no site ou em serviços utilizados. Recomendamos
              revisitar esta página de tempos em tempos.
            </p>
          </div>
        </div>
      </article>
    </>
  );
}
