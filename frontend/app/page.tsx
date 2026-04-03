"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { FaMoneyBillWave, FaEyeSlash, FaUserTie, FaUsers, FaGem } from "react-icons/fa";

import styles from "./page.module.css";

type FormState = {
  name: string;
  whatsapp: string;
  email: string;
  profession: string;
  revenue_range: string;
  goal: string;
};

const professionOptions = [
  { value: "profissional liberal", label: "Profissional liberal" },
  { value: "mentora", label: "Mentora" },
  { value: "prestadora de servico", label: "Prestadora de serviço" },
];

const revenueOptions = [
  { value: "acima de 5k/mes", label: "Acima de 5k/mês" },
  { value: "de 5k a 10k/mes", label: "De 5k a 10k/mês" },
  { value: "de 10k a 30k/mes", label: "De 10k a 30k/mês" },
  { value: "acima de 30k/mes", label: "Acima de 30k/mês" },
];

const initialForm: FormState = {
  name: "",
  whatsapp: "",
  email: "",
  profession: "",
  revenue_range: "",
  goal: "",
};

const painIconMap = {
  money: FaMoneyBillWave,
  eye: FaEyeSlash,
  mentor: FaUserTie,
  group: FaUsers,
  gem: FaGem,
} as const;

type PainIconKey = keyof typeof painIconMap;

const painPoints: { icon: PainIconKey; text: string }[] = [
  { icon: "money", text: "Tem muito conhecimento e já ajudou muitas pessoas, mas ainda precisa fortalecer sua confiança e estratégia para cobrar mais e ser valorizada." },
  { icon: "eye", text: "Sabe que precisa se posicionar no digital, mas não tem clareza de como transformar isso em vendas — você aparece, mas não converte." },
  { icon: "mentor", text: "Busca uma mentora experiente que vai te ensinar a se sentir segura, confiante e consistente no seu negócio, unindo estratégia e direção real." },
  { icon: "group", text: "Quer estar em um ambiente com mulheres que estão crescendo de verdade — você quer parar de andar sozinha e começar a crescer com direção." },
  { icon: "gem", text: "Quer atrair clientes que valorizam, pagam e se comprometem — você não quer mais convencer, você quer ser escolhida." },
];

type PilarSubSection = { title: string; items: string[] };

type Pilar = {
  number: string;
  title: string;
  subtitle: string;
  intro: string;
  actionLabel: string;
  items: string[];
  subSections?: PilarSubSection[];
  result: string;
};

const pilares: Pilar[] = [
  {
    number: "01",
    title: "IDENTIDADE & PROPÓSITO: A MULHER QUE VOCÊ NASCEU PRA SER",
    subtitle: "A base que sustenta o seu crescimento",
    intro: "Aqui você estrutura quem você é e o que você veio construir. Você vai:",
    actionLabel: "Você vai:",
    items: [
      "Reconhecer seu propósito e missão com direção e clareza",
      "Estruturar a identidade do seu negócio",
      "Se enxergar com valor, profundidade e autoridade",
      "Desenvolver confiança real para se posicionar",
      "Criar base emocional e mental sólida para sustentar o seu crescimento",
    ],
    result: "Você se encontra. Você sabe quem é. E quando você sabe quem é, o mundo também sabe e começa a te procurar.",
  },
  {
    number: "02",
    title: "MÉTODO, PRODUTO, OFERTA E CLIENTES CERTOS",
    subtitle: "O negócio que transforma seu conhecimento em dinheiro",
    intro: "Aqui, suas habilidades viram produto único. Seu talento vira dinheiro. Seu conhecimento vira uma oferta de alto valor. Você aprende a:",
    actionLabel: "Você aprende a:",
    items: [
      "Criar, estruturar ou aprimorar sua mentoria, consultoria, método ou acompanhamento premium",
      "Criar e estruturar uma oferta clara, valorizada e vendável",
      "Definir e atrair clientes que valorizam, pagam e se comprometem",
      "Posicionar sua oferta como única no mercado",
    ],
    result: "Você para de vender sessões isoladas e passa a vender transformação real e estruturada. Você atrai pessoas prontas, comprometidas e que pagam o que você vale.",
  },
  {
    number: "03",
    title: "POSICIONAMENTO DIGITAL, NARRATIVA, CONTEÚDO & VENDAS: A MENTORA QUE MOVE PESSOAS",
    subtitle: "Este pilar transforma você em uma mulher que atrai, lidera, influencia e vende com consistência.",
    intro: "",
    actionLabel: "",
    items: [],
    subSections: [
      {
        title: "3.1 POSICIONAMENTO DIGITAL, NARRATIVA & CONTEÚDO",
        items: [
          "Se posicionar com autoridade no digital",
          "Criar uma narrativa única que você consegue sustentar no corpo",
          "Criar conteúdos magnéticos que atraem os clientes certos",
          "Construir presença com estratégia, não aleatoriedade",
        ],
      },
      {
        title: "3.2 VENDAS & RELACIONAMENTO",
        items: [
          "Vender com segurança, confiança e clareza",
          "Criar relacionamentos reais e vender no WhatsApp e Instagram",
          "Conduzir conversas que geram decisão",
          "Fechar contratos de alto valor com naturalidade",
        ],
      },
      {
        title: "3.3 ROTINA, ENERGIA E ESTRUTURA",
        items: [
          "Organizar sua rotina para crescer e prosperar com leveza",
          "Sair do caos e entrar na consistência",
          "Construir uma vida que sustenta seu negócio, e não ao contrário",
        ],
      },
    ],
    result: "Você se torna uma mentora visível, confiante, desejada e bem posicionada, sendo bem paga pelo conhecimento que você tem. Seu negócio cresce. Seu faturamento cresce. Sua confiança cresce.",
  },
];

function formatWhatsapp(value: string) {
  const numbers = value.replace(/\D/g, "").slice(0, 11);

  if (numbers.length <= 2) {
    return numbers ? `(${numbers}` : "";
  }

  if (numbers.length <= 7) {
    return `(${numbers.slice(0, 2)})${numbers.slice(2)}`;
  }

  return `(${numbers.slice(0, 2)})${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={styles.faqItem}>
      <button className={styles.faqQuestion} onClick={() => setOpen((o) => !o)} type="button">
        <span>{question}</span>
        <span className={styles.faqIcon}>{open ? "↑" : "↓"}</span>
      </button>
      {open && <p className={styles.faqAnswer}>{answer}</p>}
    </div>
  );
}

function useRevealOnScroll() {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.revealed);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

export default function Home() {
  useRevealOnScroll();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [form, setForm] = useState<FormState>(initialForm);

  const apiUrl = useMemo(
    () => process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000",
    [],
  );

  useEffect(() => {
    if (!isModalOpen) {
      return;
    }

    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
      }
    };

    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [isModalOpen]);

  const openModal = () => {
    setStatusMessage("");
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const updateField = (field: keyof FormState, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: field === "whatsapp" ? formatWhatsapp(value) : value,
    }));
  };

  const submitLead = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatusMessage("");

    try {
      const response = await fetch(`${apiUrl}/api/leads/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as {
        message?: string;
        error?: string;
        whatsapp_url?: string;
      };

      if (!response.ok) {
        throw new Error(payload.error || "Nao foi possivel enviar seus dados agora.");
      }

      setStatusMessage("Aplicação enviada com sucesso. Vamos abrir seu WhatsApp para concluir o contato.");
      setForm(initialForm);

      if (payload.whatsapp_url) {
        window.setTimeout(() => {
          window.location.assign(payload.whatsapp_url as string);
        }, 600);
      }

      window.setTimeout(() => {
        setIsModalOpen(false);
        setStatusMessage("");
      }, 1800);
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : "Ocorreu um erro inesperado.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className={styles.page} id="topo">
      <div className={styles.noise} />
      <div className={styles.backgroundOrbOne} />
      <div className={styles.backgroundOrbTwo} />

      <button className={styles.floatingButton} onClick={openModal} type="button">
        Pré-inscrição
      </button>

      <section className={styles.hero} data-reveal>
        <div className={styles.heroCopy}>
          <span className={styles.kicker}>Programa de Formação de Mentoras</span>
          <h1>Club Impere</h1>
          <h2>
            No Club Impere, você aprende a transformar o que já sabe em um negócio estruturado,
            lucrativo e escalável, cobrando mais, aumentando seu faturamento, sendo reconhecida
            como referência e escolhida pelos clientes certos.
          </h2>
          <p>
            Esse é o caminho para <strong>mentoras</strong> que desejam acessar seu <strong>máximo potencial</strong>, se posicionar
            do jeito certo no <strong>digital</strong> e construir um <strong>negócio forte, previsível e próspero</strong>.
          </p>
          <p>
            Preencha seus dados abaixo e entre na <strong>lista prioritária</strong> da próxima turma.
          </p>
          <button className={styles.primaryButton} onClick={openModal} type="button">
            Quero fazer a pré-inscrição
          </button>
        </div>

        <div className={styles.heroMedia}>
          <div className={styles.heroImageFrame}>
            <img alt="Visual premium da mentoria" className={styles.coverImage} src="/hero-premium.svg" />
          </div>
          <div className={styles.floatingNote}>
            <strong>Negócio estruturado</strong>
            <span>lucrativo, escalável e previsível</span>
          </div>
          <div className={styles.floatingMetric}>
            <span>750+</span>
            <p>mulheres impactadas com estrutura e resultado real</p>
          </div>
        </div>
      </section>

      <section className={styles.editorialSection} data-reveal>
        <div className={styles.sectionIntro}>
          <h3>O Club Impere é ideal para você que:</h3>
        </div>
        <div className={styles.painGrid}>
          {painPoints.map((item) => {
            const Icon = painIconMap[item.icon];
            return (
              <article className={styles.painCard} key={item.text}>
                <div className={styles.painCardIcon}><Icon /></div>
                <hr className={styles.painCardDivider} />
                <p>{item.text}</p>
                <hr className={styles.painCardDivider} />
              </article>
            );
          })}
        </div>
        <div className={styles.editorialCta}>
          <p className={styles.editorialCtaText}>
            Se você se viu em alguma dessas situações…<br />
            <strong>o Club Impere foi feito para você.</strong>
          </p>
          <button className={styles.primaryButton} onClick={openModal} type="button">
            Quero fazer a pré-inscrição
          </button>
        </div>
      </section>



      <section className={styles.methodSection} id="metodo" data-reveal>
        <div className={styles.methodSectionIntro}>
          <h3>OS 3 PILARES ESSENCIAIS PARA TRANSFORMAR SEUS TALENTOS EM DINHEIRO, IMPACTO E SUCESSO</h3>
        </div>
        <div className={styles.methodGrid}>
          {pilares.map((pilar) => (
            <article className={styles.methodCard} key={pilar.number}>
              <div className={styles.methodCardNumber}>{pilar.number}</div>
              <hr className={styles.methodDivider} />
              <h4 className={styles.methodCardTitle}>{pilar.title}</h4>
              <p className={styles.methodCardSubtitle}>{pilar.subtitle}</p>
              {pilar.intro && <p className={styles.methodCardIntro}>{pilar.intro}</p>}
              {pilar.items.length > 0 && (
                <ul className={styles.methodCardList}>
                  {pilar.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {pilar.subSections && (
                <div className={styles.methodSubSectionsGrid}>
                  {pilar.subSections.map((sub) => (
                    <div key={sub.title} className={styles.methodSubSection}>
                      <strong>{sub.title}</strong>
                      <ul className={styles.methodCardList}>
                        {sub.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
              <div className={styles.methodResult}>
                <strong>RESULTADO:</strong> {pilar.result}
              </div>
            </article>
          ))}
        </div>
        <div className={styles.methodCta}>
          <button className={styles.primaryButton} onClick={openModal} type="button">
            Quero fazer a pré-inscrição
          </button>
        </div>
      </section>

      <section className={styles.benefitSection} data-reveal>
        <div className={styles.benefitHeader}>
          <h2 className={styles.benefitTitle}>POR QUE O MÉTODO FUNCIONA?</h2>
          <p className={styles.benefitSubtitle}>
            O método funciona porque é inteiro, real e humano. Ele te transforma por dentro,
            e o teu negócio responde por fora. Veja os depoimentos de quem escolheu viver essa transformação:
          </p>
        </div>
        <div className={styles.testimonialsGrid}>
          <div className={styles.testimonialPlaceholder}>
            <span>Depoimento 1</span>
          </div>
          <div className={styles.testimonialPlaceholder}>
            <span>Depoimento 2</span>
          </div>
          <div className={styles.testimonialPlaceholder}>
            <span>Depoimento 3</span>
          </div>
          <div className={styles.testimonialPlaceholder}>
            <span>Depoimento 4</span>
          </div>
        </div>
        <div className={styles.benefitCta}>
          <button className={styles.primaryButton} onClick={openModal} type="button">
            Quero fazer a pré-inscrição
          </button>
        </div>
      </section>

      <section className={styles.aboutSection} id="sobre" data-reveal>
        <div className={styles.aboutMedia}>
          <img alt="Retrato editorial da mentora" className={styles.coverImage} src="/mentor-profile.svg" />
        </div>
        <div className={styles.aboutBody}>
          <span className={styles.sectionTag}>Quem será a sua mentora</span>
          <h3>FLAVIA TRAMONTIN</h3>
          <p>
            Eu não ensino teoria. <strong>Eu construo estrutura que gera dinheiro.</strong> Sou estrategista de
            negócios digitais, formada em Engenharia Química, Mestre em Engenharia Mecânica e
            Doutora em Engenharia Química pela UNICAMP. Mas deixa eu ser direta: <strong>título não gera
            resultado — estrutura sim.</strong>
          </p>
          <p>
            <strong>Já impactei mais de 750 mulheres.</strong> Estruturei métodos e negócios que saíram do zero e
            <strong> passaram de 7 milhões de reais.</strong> Atuei nos bastidores como estrategista, gestora de
            tráfego e coprodutora em 5 anos de digital. Atravessei a própria cura, sendo terapeuta
            e consteladora familiar e empresarial.
          </p>
          <p>
            E foi aí que eu vi o padrão: quando uma mulher chega até mim, eu não enxergo além do
            negócio. Eu vejo o medo de não ser suficiente, a ferida da comparação, a culpa por
            desejar mais, a autossabotagem silenciosa — <strong>e a força enorme que você esconde porque
            nunca te permitiram mostrar.</strong>
          </p>
          <p>
            Não é só negócio. Não é só terapia. <strong>É a junção das duas coisas, e é isso que
            transforma.</strong> O dinheiro se torna consequência natural de quem finalmente se reconhece,
            se posiciona e ocupa o lugar que sempre foi seu.
          </p>
          <p>
            O <strong>Método Sintonia</strong> nasceu da prática. Da necessidade de reconectar mulheres com sua
            identidade e propósito, organizar o conhecimento, estruturar o método, alinhar
            posicionamento e narrativa — <strong>e transformar isso em dinheiro.</strong>
          </p>
          <p>
            É exatamente isso que você vai construir aqui.
          </p>
          <button className={styles.primaryButton} onClick={openModal} type="button">
            Quero fazer a pré-inscrição
          </button>
        </div>
      </section>

      <section className={styles.faqSection} data-reveal>
        <h2 className={styles.faqTitle}>Perguntas Frequentes</h2>
        <div className={styles.faqList}>
          {[
            {
              q: "Preciso já ter negócio?",
              a: "Não precisa ter um negócio estruturado, mas precisa ter conhecimento e já ter ajudado pessoas de alguma forma. O Club Impere vai te ajudar a transformar esse conhecimento em um negócio real.",
            },
            {
              q: "Sou iniciante no digital, posso entrar?",
              a: "Sim, desde que você já tenha conhecimento e experiência na sua área. O digital é uma das frentes que trabalhamos, mas o programa é muito mais amplo do que só presença online.",
            },
            {
              q: "Quanto tempo dura a mentoria?",
              a: "O Club Impere acontece por turmas com duração definida. As informações completas sobre a próxima turma são compartilhadas após a pré-inscrição.",
            },
            {
              q: "Como sei se estou pronta?",
              a: "Se você se identificou com o que leu acima, faça sua pré-inscrição. Falaremos com você para analisar seu momento e confirmar se o Club Impere é o lugar certo para você agora.",
            },
          ].map((item) => (
            <FaqItem key={item.q} question={item.q} answer={item.a} />
          ))}
        </div>
        <div className={styles.faqCta}>
          <button className={styles.primaryButton} onClick={openModal} type="button">
            Quero fazer a pré-inscrição
          </button>
        </div>
      </section>

      <section className={styles.finalCta} data-reveal>
        <span className={styles.sectionTag}>Você já tem o conhecimento</span>
        <h3>O que está faltando é a estrutura para isso se tornar dinheiro, impacto e liberdade.</h3>
        <button className={styles.primaryButton} onClick={openModal} type="button">
          Quero fazer a pré-inscrição
        </button>
      </section>

      {isModalOpen ? (
        <div className={styles.modalOverlay} onClick={closeModal} role="presentation">
          <div
            className={styles.modal}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lead-modal-title"
          >
            <button className={styles.closeButton} onClick={closeModal} type="button" aria-label="Fechar">
              ×
            </button>
            <span className={styles.sectionTag}>Club Impere — Lista prioritária</span>
            <h3 id="lead-modal-title">Quero fazer a pré-inscrição</h3>
            <p>Preencha seus dados abaixo e entre na lista prioritária da próxima turma.</p>

            <form className={styles.form} onSubmit={submitLead}>
              <label>
                Nome
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="Seu nome completo"
                />
              </label>

              <label>
                Whatsapp
                <input
                  required
                  type="tel"
                  inputMode="numeric"
                  pattern="\([0-9]{2}\)[0-9]{5}-[0-9]{4}"
                  value={form.whatsapp}
                  onChange={(event) => updateField("whatsapp", event.target.value)}
                  placeholder="(xx)xxxxx-xxxx"
                />
              </label>

              <label>
                Email
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  placeholder="voce@exemplo.com"
                />
              </label>

              <label>
                Profissão
                <select
                  required
                  value={form.profession}
                  onChange={(event) => updateField("profession", event.target.value)}
                >
                  <option value="">Selecione</option>
                  {professionOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Qual o faturamento mensal?
                <select
                  required
                  value={form.revenue_range}
                  onChange={(event) => updateField("revenue_range", event.target.value)}
                >
                  <option value="">Selecione</option>
                  {revenueOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Qual o objetivo com a Mentoria?
                <textarea
                  required
                  rows={4}
                  value={form.goal}
                  onChange={(event) => updateField("goal", event.target.value)}
                  placeholder="Conte onde você quer chegar e o que precisa estruturar."
                />
              </label>

              <button className={styles.primaryButton} disabled={isSubmitting} type="submit">
                {isSubmitting ? "Enviando..." : "Enviar aplicação"}
              </button>

              {statusMessage ? <p className={styles.statusMessage}>{statusMessage}</p> : null}
            </form>
          </div>
        </div>
      ) : null}
    </main>
  );
}
