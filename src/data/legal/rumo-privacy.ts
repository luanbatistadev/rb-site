import type { LegalDocument } from "./terms";

export const rumoPrivacy: Record<"pt-BR" | "en", LegalDocument> = {
  "pt-BR": {
    "tag": "Rumo",
    "title": "Política de Privacidade",
    "subtitle": "Como o app Rumo: Travel Map Video trata os seus dados.",
    "lastUpdatedLabel": "Vigente desde",
    "lastUpdated": "22 de dezembro de 2026",
    "sections": [
      {
        "title": "Quem somos",
        "blocks": [
          {
            "kind": "p",
            "text": "Esta política vale para o app Rumo: Travel Map Video para iOS e Android (o \"App\"), operado pela RB Computing Development Ltda. (\"nós\"). Somos os controladores dos dados tratados conforme descrito aqui."
          },
          {
            "kind": "list",
            "items": [
              "Empresa: RB Computing Development Ltda.",
              "Endereço: Rua Luiza Villaça, 277, Canadá, Cascavel, Paraná, Brasil",
              "Email: rumo.travelmap@gmail.com"
            ]
          }
        ]
      },
      {
        "title": "Em resumo",
        "blocks": [
          {
            "kind": "list",
            "items": [
              "O App não tem contas, login nem anúncios.",
              "Usamos o Google Analytics para Firebase para contar como as pessoas usam o App (por exemplo, quantas abrem a prévia ou compram o Rumo Pro). Esses dados não são ligados ao seu nome nem ao seu email.",
              "Suas viagens ficam salvas apenas no seu aparelho.",
              "Sua localização é usada uma vez, no seu aparelho, quando você toca em \"minha localização\". Ela nunca é guardada nem enviada para nós.",
              "Não vendemos seus dados e não mostramos anúncios no App."
            ]
          }
        ]
      },
      {
        "title": "O que o App usa e por quê",
        "blocks": [
          {
            "kind": "p",
            "text": "Viagens que você cria. Os lugares, paradas e configurações das suas viagens ficam no seu aparelho. Não temos cópia."
          },
          {
            "kind": "p",
            "text": "Coordenadas das rotas. Quando uma viagem segue estradas, o App envia as coordenadas de duas paradas seguidas para a Geoapify calcular a rota entre elas. Nenhum nome, email ou identificador do aparelho é enviado junto."
          },
          {
            "kind": "p",
            "text": "Localização aproximada. Se você toca em \"minha localização\", o App pede permissão e lê sua posição aproximada (baixa precisão) para centralizar o globo. Ela é processada só no seu aparelho e não é guardada nem transmitida. Você pode negar ou revogar essa permissão a qualquer momento nos ajustes do aparelho, e o resto do App continua funcionando."
          },
          {
            "kind": "p",
            "text": "Galeria de fotos. O App só adiciona à sua galeria os vídeos que você exporta. Ele nunca lê suas fotos."
          },
          {
            "kind": "p",
            "text": "Compras. Os pagamentos são feitos pela Apple (App Store) ou pelo Google (Google Play). Nunca vemos os dados do seu cartão ou banco. Para saber se você tem o Rumo Pro, o App usa o RevenueCat, que recebe um ID anônimo aleatório criado pelo App, seu histórico de compras e dados técnicos básicos (modelo do aparelho, versão do sistema, país e versão do app)."
          },
          {
            "kind": "p",
            "text": "Estatísticas de uso. O App usa o Google Analytics para Firebase para registrar eventos como abrir o App, abrir a prévia, ver a tela do Rumo Pro, exportar um vídeo e comprar o Rumo Pro (com o preço e a moeda). A cada evento o Google recebe um ID aleatório da instalação do app, o ID de publicidade quando o aparelho permite e dados técnicos básicos (modelo do aparelho, versão do sistema, versão do app e país aproximado a partir do seu IP). Usamos isso para entender quais recursos as pessoas usam e para medir quais anúncios nossos do Rumo, no Google e na App Store, levam a instalações e compras. Você pode redefinir ou apagar seu ID de publicidade nos ajustes do aparelho."
          },
          {
            "kind": "p",
            "text": "Relatórios de falha. Se o App fecha sozinho ou encontra um erro, o Firebase Crashlytics envia um relatório com os detalhes do erro, o ID da instalação do app e dados técnicos básicos (modelo do aparelho, versão do sistema e versão do app). Usamos isso só para encontrar e corrigir erros."
          },
          {
            "kind": "p",
            "text": "Imagens do globo. As imagens de satélite do globo são baixadas do NASA GIBS. Como qualquer site, esse servidor recebe seu endereço IP para entregar as imagens."
          }
        ]
      },
      {
        "title": "Base legal",
        "blocks": [
          {
            "kind": "list",
            "items": [
              "Contrato: tratamento necessário para oferecer o App e as compras que você faz (rotas, validação de compras).",
              "Consentimento: localização aproximada e acesso à galeria, que você concede nas janelas de permissão do sistema e pode retirar a qualquer momento nos ajustes do aparelho.",
              "Legítimo interesse: prevenir fraude e abuso em compras, estatísticas de uso para melhorar o App e medir nossos anúncios, e relatórios de falha para corrigir erros.",
              "Obrigação legal: guardar registros de compra quando a lei exige."
            ]
          }
        ]
      },
      {
        "title": "Serviços de terceiros",
        "blocks": [
          {
            "kind": "p",
            "text": "Estes serviços tratam dados em nosso nome ou para entregar o App. Cada um tem sua própria política de privacidade:"
          },
          {
            "kind": "list",
            "items": [
              "RevenueCat: status de compras e assinaturas",
              "Google Analytics para Firebase: estatísticas de uso e medição de anúncios",
              "Firebase Crashlytics: relatórios de falha",
              "Geoapify: rotas por estrada entre as paradas",
              "NASA GIBS: imagens do globo",
              "Apple App Store e Google Play Services: pagamentos e distribuição do app"
            ]
          },
          {
            "kind": "p",
            "text": "Também podemos divulgar informações quando a lei exigir, ou quando for preciso para proteger nossos direitos, sua segurança ou a de outras pessoas."
          }
        ]
      },
      {
        "title": "Transferências internacionais",
        "blocks": [
          {
            "kind": "p",
            "text": "Alguns desses fornecedores tratam dados fora do seu país, inclusive nos Estados Unidos e na União Europeia. Quando a GDPR ou a LGPD se aplicam, essas transferências se baseiam em decisões de adequação, cláusulas contratuais padrão ou outras salvaguardas permitidas por lei."
          }
        ]
      },
      {
        "title": "Retenção",
        "blocks": [
          {
            "kind": "list",
            "items": [
              "Viagens: no seu aparelho até você apagar ou desinstalar o App.",
              "Registros de compra no RevenueCat: enquanto você usa o App e, depois, pelo tempo que as leis fiscais e de consumo exigirem.",
              "Estatísticas de uso no Google Analytics: 14 meses, depois são apagadas automaticamente.",
              "Relatórios de falha no Crashlytics: 90 dias.",
              "Pedidos de rota: não guardamos. A Geoapify guarda registros do serviço conforme a política dela."
            ]
          }
        ]
      },
      {
        "title": "Como apagar seus dados",
        "blocks": [
          {
            "kind": "p",
            "text": "Desinstalar o App apaga suas viagens. Para apagar os registros de compra e as estatísticas de uso ligados ao seu ID anônimo, escreva para rumo.travelmap@gmail.com. Assinaturas são canceladas nos ajustes da sua conta da App Store ou do Google Play, não apagando dados."
          }
        ]
      },
      {
        "title": "Seus direitos",
        "blocks": [
          {
            "kind": "p",
            "text": "Dependendo de onde você mora, você pode pedir acesso, correção, exclusão ou portabilidade dos seus dados, limitar ou se opor ao tratamento e retirar o consentimento a qualquer momento. Escreva para nós e respondemos em até um mês."
          },
          {
            "kind": "list",
            "items": [
              "União Europeia e EEE (GDPR): você pode reclamar à autoridade de proteção de dados do seu país, listada em edpb.europa.eu.",
              "Reino Unido: o Information Commissioner's Office em ico.org.uk.",
              "Brasil (LGPD): a Autoridade Nacional de Proteção de Dados em gov.br/anpd.",
              "Califórnia (CCPA/CPRA): você tem direito de saber, apagar e corrigir suas informações pessoais e de não ser discriminado por usar esses direitos. Não vendemos informações pessoais. Usamos as estatísticas de uso só para medir nossos próprios anúncios do Rumo, não para criar perfis seus para outros anunciantes."
            ]
          }
        ]
      },
      {
        "title": "Crianças",
        "blocks": [
          {
            "kind": "p",
            "text": "O App não é voltado a menores de 16 anos, e não coletamos dados pessoais deles de propósito. Se você acha que uma criança nos passou dados pessoais, fale com a gente e vamos apagá-los."
          }
        ]
      },
      {
        "title": "Segurança",
        "blocks": [
          {
            "kind": "p",
            "text": "Os dados enviados pelo App trafegam por conexões criptografadas (HTTPS). O acesso aos registros de compra é limitado a nós e aos fornecedores listados acima. Nenhum sistema é totalmente seguro, e se um incidente colocar seus direitos em risco, avisaremos a autoridade competente e, quando exigido, você."
          }
        ]
      },
      {
        "title": "Mudanças nesta política",
        "blocks": [
          {
            "kind": "p",
            "text": "Se mudarmos esta política, publicaremos a nova versão nesta página com uma nova data de vigência."
          }
        ]
      },
      {
        "title": "Contato",
        "blocks": [
          {
            "kind": "p",
            "text": "Dúvidas sobre privacidade: rumo.travelmap@gmail.com"
          }
        ]
      }
    ]
  },
  "en": {
    "tag": "Rumo",
    "title": "Privacy Policy",
    "subtitle": "How the Rumo: Travel Map Video app handles your data.",
    "lastUpdatedLabel": "Effective",
    "lastUpdated": "December 22, 2026",
    "sections": [
      {
        "title": "Who we are",
        "blocks": [
          {
            "kind": "p",
            "text": "This policy applies to the Rumo: Travel Map Video app for iOS and Android (the \"App\"), operated by RB Computing Development Ltda. (\"we\", \"us\"). We are the data controller for the processing described here."
          },
          {
            "kind": "list",
            "items": [
              "Company: RB Computing Development Ltda.",
              "Address: Rua Luiza Villaça, 277, Canadá, Cascavel, Paraná, Brazil",
              "Email: rumo.travelmap@gmail.com"
            ]
          }
        ]
      },
      {
        "title": "The short version",
        "blocks": [
          {
            "kind": "list",
            "items": [
              "The App has no accounts, no login and no ads.",
              "We use Google Analytics for Firebase to count how people use the App (for example, how many open the preview or buy Rumo Pro). It is not linked to your name or email.",
              "Your trips are stored only on your device.",
              "Your location is used once, on your device, when you tap \"my location\". It is never stored or sent to us.",
              "We do not sell your data and we do not show ads in the App."
            ]
          }
        ]
      },
      {
        "title": "What the App uses and why",
        "blocks": [
          {
            "kind": "p",
            "text": "Trips you create. The places, stops and settings of your trips stay on your device. We do not have a copy."
          },
          {
            "kind": "p",
            "text": "Route coordinates. When a trip follows roads, the App sends the coordinates of two consecutive stops to Geoapify to calculate the route between them. No name, email or device identifier is sent with them."
          },
          {
            "kind": "p",
            "text": "Approximate location. If you tap \"my location\", the App asks for permission and reads your approximate position (low accuracy) to center the globe. It is processed on your device only and is not stored or transmitted. You can deny or revoke this permission at any time in your device settings, and the rest of the App keeps working."
          },
          {
            "kind": "p",
            "text": "Photo library. The App only adds the videos you export to your photo library. It never reads your photos."
          },
          {
            "kind": "p",
            "text": "Purchases. Payments are handled by Apple (App Store) or Google (Google Play). We never see your card or bank details. To know whether you have Rumo Pro, the App uses RevenueCat, which receives a random anonymous ID created by the App, your purchase history and basic technical data (device model, OS version, country and app version)."
          },
          {
            "kind": "p",
            "text": "Usage statistics. The App uses Google Analytics for Firebase to record events such as opening the App, opening the preview, seeing the Rumo Pro screen, exporting a video and buying Rumo Pro (with the price and currency). With each event Google receives a random app instance ID, the advertising ID when your device allows it, and basic technical data (device model, OS version, app version and approximate country derived from your IP address). We use this to understand which features people use and to measure which of our own ads for Rumo, on Google and on the App Store, lead to installs and purchases. You can reset or delete your advertising ID in your device settings."
          },
          {
            "kind": "p",
            "text": "Crash reports. If the App crashes or hits an error, Firebase Crashlytics sends a crash report with the error details, the app instance ID and basic technical data (device model, OS version and app version). We use it only to find and fix bugs."
          },
          {
            "kind": "p",
            "text": "Globe imagery. Satellite images of the globe are downloaded from NASA GIBS. Like any website, that server receives your IP address to deliver the images."
          }
        ]
      },
      {
        "title": "Legal basis",
        "blocks": [
          {
            "kind": "list",
            "items": [
              "Contract: processing needed to provide the App and the purchases you make (routes, purchase validation).",
              "Consent: approximate location and photo library access, which you grant through the system permission dialogs and can withdraw at any time in your device settings.",
              "Legitimate interest: preventing fraud and abuse of purchases, usage statistics to improve the App and measure our ads, and crash reports to fix bugs.",
              "Legal obligation: keeping purchase records when the law requires it."
            ]
          }
        ]
      },
      {
        "title": "Third-party services",
        "blocks": [
          {
            "kind": "p",
            "text": "These services process data on our behalf or to deliver the App. Each has its own privacy policy:"
          },
          {
            "kind": "list",
            "items": [
              "RevenueCat: purchase and subscription status",
              "Google Analytics for Firebase: usage statistics and ad measurement",
              "Firebase Crashlytics: crash reports",
              "Geoapify: road routes between stops",
              "NASA GIBS: globe imagery",
              "Apple App Store and Google Play Services: payments and app distribution"
            ]
          },
          {
            "kind": "p",
            "text": "We may also disclose information when required by law, or when needed to protect our rights, your safety or the safety of others."
          }
        ]
      },
      {
        "title": "International transfers",
        "blocks": [
          {
            "kind": "p",
            "text": "Some of these providers process data outside your country, including in the United States and the European Union. Where the GDPR or the LGPD applies, these transfers rely on adequacy decisions, Standard Contractual Clauses or other safeguards allowed by law."
          }
        ]
      },
      {
        "title": "Retention",
        "blocks": [
          {
            "kind": "list",
            "items": [
              "Trips: on your device until you delete them or uninstall the App.",
              "Purchase records at RevenueCat: while you use the App, and afterwards for as long as tax and consumer laws require.",
              "Usage statistics in Google Analytics: 14 months, then deleted automatically.",
              "Crash reports in Crashlytics: 90 days.",
              "Route requests: we do not keep them. Geoapify keeps service logs according to its own policy."
            ]
          }
        ]
      },
      {
        "title": "Deleting your data",
        "blocks": [
          {
            "kind": "p",
            "text": "Uninstalling the App deletes your trips. To delete the purchase records and usage statistics linked to your anonymous ID, email us at rumo.travelmap@gmail.com. Subscriptions are cancelled in your App Store or Google Play account settings, not by deleting data."
          }
        ]
      },
      {
        "title": "Your rights",
        "blocks": [
          {
            "kind": "p",
            "text": "Depending on where you live, you can ask to access, correct, delete or port your data, restrict or object to its processing, and withdraw consent at any time. Email us and we will reply within one month."
          },
          {
            "kind": "list",
            "items": [
              "European Union and EEA (GDPR): you can complain to your local data protection authority, listed at edpb.europa.eu.",
              "United Kingdom: the Information Commissioner's Office at ico.org.uk.",
              "Brazil (LGPD): the Autoridade Nacional de Proteção de Dados at gov.br/anpd.",
              "California (CCPA/CPRA): you have the right to know, delete and correct your personal information and not to be discriminated against for using these rights. We do not sell personal information. We use usage statistics only to measure our own ads for Rumo, not to build profiles of you for other advertisers."
            ]
          }
        ]
      },
      {
        "title": "Children",
        "blocks": [
          {
            "kind": "p",
            "text": "The App is not directed to children under 16, and we do not knowingly collect personal data from them. If you believe a child has given us personal data, contact us and we will delete it."
          }
        ]
      },
      {
        "title": "Security",
        "blocks": [
          {
            "kind": "p",
            "text": "Data sent by the App travels over encrypted connections (HTTPS). Access to purchase records is limited to us and the providers listed above. No system is perfectly secure, and if a breach puts your rights at risk we will notify the competent authority and, when required, you."
          }
        ]
      },
      {
        "title": "Changes to this policy",
        "blocks": [
          {
            "kind": "p",
            "text": "If we change this policy, we will publish the new version on this page with a new effective date."
          }
        ]
      },
      {
        "title": "Contact",
        "blocks": [
          {
            "kind": "p",
            "text": "Questions about privacy: rumo.travelmap@gmail.com"
          }
        ]
      }
    ]
  }
};
