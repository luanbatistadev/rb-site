import type { LegalDocument } from "./terms";

export const pickfewPrivacy: Record<"pt-BR" | "en", LegalDocument> = {
  "pt-BR": {
    "tag": "Pickfew",
    "title": "Política de Privacidade",
    "subtitle": "Como o app Pickfew trata os seus dados.",
    "lastUpdatedLabel": "Vigente desde",
    "lastUpdated": "30 de dezembro de 2026",
    "sections": [
      {
        "title": "Quem somos",
        "blocks": [
          {
            "kind": "p",
            "text": "Esta política vale para o app Pickfew, um limpador de fotos e vídeos para iOS (o \"App\"), operado pela RB Computing Development Ltda. (\"nós\"). Somos os controladores dos dados tratados conforme descrito aqui."
          },
          {
            "kind": "list",
            "items": [
              "Empresa: RB Computing Development Ltda.",
              "Endereço: Rua Luiza Villaça, 277, Canadá, Cascavel, Paraná, Brasil",
              "Email: PICKFEW_SUPPORT_EMAIL"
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
              "Suas fotos e vídeos são analisados no seu aparelho. Eles nunca são enviados para nós.",
              "Usamos o Google Analytics para Firebase para contar eventos de uso anônimos. Esses dados não são ligados ao seu nome nem ao seu email.",
              "O App só apaga os itens que você seleciona e confirma.",
              "O App não usa sua localização, seus contatos, a câmera nem o microfone.",
              "Não vendemos seus dados."
            ]
          }
        ]
      },
      {
        "title": "O que o App usa e por quê",
        "blocks": [
          {
            "kind": "p",
            "text": "Fotos e vídeos. O App lê sua biblioteca de fotos apenas com a sua permissão, para encontrar fotos duplicadas, parecidas ou borradas, capturas de tela, vídeos grandes e lembranças deste dia. Toda a análise acontece no seu aparelho. Suas fotos e vídeos nunca são enviados para nós. Você pode revogar a permissão a qualquer momento nos ajustes do aparelho."
          },
          {
            "kind": "p",
            "text": "Índice da biblioteca. O App guarda no seu aparelho um índice da biblioteca: impressões digitais (hashes) das imagens, tamanhos de arquivo, datas e as escolhas que você marcou para manter. Esse índice fica só no aparelho e é apagado quando você apaga o App."
          },
          {
            "kind": "p",
            "text": "Exclusão de itens. O App só apaga os itens que você seleciona e confirma. O iOS os move para \"Apagados Recentemente\", onde ficam por até 30 dias. Se a foto está no Fotos do iCloud, apagar a remove de todos os aparelhos com a mesma conta do iCloud."
          },
          {
            "kind": "p",
            "text": "Compras. Os pagamentos são feitos pela Apple. Nunca vemos os dados do seu cartão. Para saber o status da sua assinatura, o App usa o RevenueCat, que recebe um ID anônimo de usuário gerado pelo próprio RevenueCat e os recibos de compra da Apple."
          },
          {
            "kind": "p",
            "text": "Estatísticas de uso. O App usa o Google Analytics para Firebase para contar eventos anônimos: telas abertas, exibição da tela de assinatura, compra iniciada e concluída, quantidade de exclusões e análise concluída. Esses dados não são ligados ao seu nome nem ao seu email."
          },
          {
            "kind": "p",
            "text": "Relatórios de falha. Se o App fecha sozinho ou encontra um erro, o Firebase Crashlytics envia um relatório com o modelo do aparelho, a versão do sistema e o rastreamento do erro. Esses dados não são ligados ao seu nome nem ao seu email."
          }
        ]
      },
      {
        "title": "Base legal",
        "blocks": [
          {
            "kind": "list",
            "items": [
              "Contrato: tratamento necessário para oferecer o App e as compras que você faz (validação de compras).",
              "Consentimento: acesso à biblioteca de fotos, que você concede na janela de permissão do sistema e pode retirar a qualquer momento nos ajustes do aparelho.",
              "Legítimo interesse: prevenir fraude e abuso em compras, estatísticas de uso para melhorar o App e relatórios de falha para corrigir erros.",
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
              "RevenueCat: status de assinaturas",
              "Google Analytics para Firebase: estatísticas de uso",
              "Firebase Crashlytics: relatórios de falha",
              "Apple App Store: pagamentos e distribuição do app"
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
              "Índice da biblioteca: no seu aparelho até você apagar o App.",
              "Registros de compra no RevenueCat: enquanto você usa o App e, depois, pelo tempo que as leis fiscais e de consumo exigirem.",
              "Estatísticas de uso no Google Analytics: pelo período de retenção configurado no serviço.",
              "Relatórios de falha no Crashlytics: 90 dias."
            ]
          }
        ]
      },
      {
        "title": "Como apagar seus dados",
        "blocks": [
          {
            "kind": "p",
            "text": "Apagar o App apaga o índice da biblioteca guardado no aparelho. Suas fotos e vídeos continuam na biblioteca. Para apagar os registros de compra e as estatísticas de uso ligados ao seu ID anônimo, escreva para PICKFEW_SUPPORT_EMAIL. Assinaturas são canceladas nos ajustes de assinaturas do seu Apple ID, não apagando dados."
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
              "Califórnia (CCPA/CPRA): você tem direito de saber, apagar e corrigir suas informações pessoais e de não ser discriminado por usar esses direitos. Não vendemos informações pessoais."
            ]
          }
        ]
      },
      {
        "title": "Crianças",
        "blocks": [
          {
            "kind": "p",
            "text": "O App não é voltado a menores de 13 anos, e não coletamos dados pessoais deles de propósito. Se você acha que uma criança nos passou dados pessoais, fale com a gente e vamos apagá-los."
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
            "text": "Dúvidas sobre privacidade: PICKFEW_SUPPORT_EMAIL"
          }
        ]
      }
    ]
  },
  "en": {
    "tag": "Pickfew",
    "title": "Privacy Policy",
    "subtitle": "How the Pickfew app handles your data.",
    "lastUpdatedLabel": "Effective",
    "lastUpdated": "December 30, 2026",
    "sections": [
      {
        "title": "Who we are",
        "blocks": [
          {
            "kind": "p",
            "text": "This policy applies to the Pickfew app, a photo and video cleaner for iOS (the \"App\"), operated by RB Computing Development Ltda. (\"we\", \"us\"). We are the data controller for the processing described here."
          },
          {
            "kind": "list",
            "items": [
              "Company: RB Computing Development Ltda.",
              "Address: Rua Luiza Villaça, 277, Canadá, Cascavel, Paraná, Brazil",
              "Email: PICKFEW_SUPPORT_EMAIL"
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
              "Your photos and videos are analyzed on your device. They are never uploaded to us.",
              "We use Google Analytics for Firebase to count anonymous usage events. They are not linked to your name or email.",
              "The App only deletes the items you select and confirm.",
              "The App does not use your location, contacts, camera or microphone.",
              "We do not sell your data."
            ]
          }
        ]
      },
      {
        "title": "What the App uses and why",
        "blocks": [
          {
            "kind": "p",
            "text": "Photos and videos. The App reads your photo library only with your permission, to find duplicate, similar or blurry photos, screenshots, large videos and \"on this day\" memories. All analysis runs on your device. Your photos and videos are never uploaded to us. You can revoke the permission at any time in your device settings."
          },
          {
            "kind": "p",
            "text": "Library index. The App keeps an index of your library on your device: image fingerprints (hashes), file sizes, dates and the items you chose to keep. This index stays on the device only and is deleted when you delete the App."
          },
          {
            "kind": "p",
            "text": "Deleting items. The App only deletes the items you select and confirm. iOS moves them to \"Recently Deleted\", where they stay for up to 30 days. If a photo is in iCloud Photos, deleting it removes it from all devices on that iCloud account."
          },
          {
            "kind": "p",
            "text": "Purchases. Payments are processed by Apple. We never see your card details. To know your subscription status, the App uses RevenueCat, which receives an anonymous app user ID generated by RevenueCat and the purchase receipts from Apple."
          },
          {
            "kind": "p",
            "text": "Usage statistics. The App uses Google Analytics for Firebase to count anonymous events: screens opened, paywall shown, purchase started and completed, number of deletions and scan finished. This data is not linked to your name or email."
          },
          {
            "kind": "p",
            "text": "Crash reports. If the App crashes or hits an error, Firebase Crashlytics sends a report with the device model, OS version and stack trace. This data is not linked to your name or email."
          }
        ]
      },
      {
        "title": "Legal basis",
        "blocks": [
          {
            "kind": "list",
            "items": [
              "Contract: processing needed to provide the App and the purchases you make (purchase validation).",
              "Consent: photo library access, which you grant through the system permission dialog and can withdraw at any time in your device settings.",
              "Legitimate interest: preventing fraud and abuse of purchases, usage statistics to improve the App and crash reports to fix bugs.",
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
              "RevenueCat: subscription status",
              "Google Analytics for Firebase: usage statistics",
              "Firebase Crashlytics: crash reports",
              "Apple App Store: payments and app distribution"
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
              "Library index: on your device until you delete the App.",
              "Purchase records at RevenueCat: while you use the App, and afterwards for as long as tax and consumer laws require.",
              "Usage statistics in Google Analytics: for the retention period set in the service.",
              "Crash reports in Crashlytics: 90 days."
            ]
          }
        ]
      },
      {
        "title": "Deleting your data",
        "blocks": [
          {
            "kind": "p",
            "text": "Deleting the App deletes the library index stored on your device. Your photos and videos stay in your library. To delete the purchase records and usage statistics linked to your anonymous ID, email us at PICKFEW_SUPPORT_EMAIL. Subscriptions are cancelled in your Apple ID subscription settings, not by deleting data."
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
              "California (CCPA/CPRA): you have the right to know, delete and correct your personal information and not to be discriminated against for using these rights. We do not sell personal information."
            ]
          }
        ]
      },
      {
        "title": "Children",
        "blocks": [
          {
            "kind": "p",
            "text": "The App is not directed to children under 13, and we do not knowingly collect personal data from them. If you believe a child has given us personal data, contact us and we will delete it."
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
            "text": "Questions about privacy: PICKFEW_SUPPORT_EMAIL"
          }
        ]
      }
    ]
  }
};
