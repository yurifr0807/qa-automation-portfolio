export type ProfileVerification = "confirmed" | "pending";

export type ProfileLink = {
  label: string;
  href: string;
  kind: "github" | "linkedin" | "email";
  verification: ProfileVerification;
};

export type TimelineEntry = {
  kind: "education" | "experience";
  title: string;
  organization: string;
  period: string;
  description: string;
  verification: ProfileVerification;
};

export const profile = {
  name: "Yuri Figueiredo Ribeiro",
  title: "QA Automation Engineer",
  location: "Salvador, Bahia, Brasil",
  objective:
    "Oportunidades nacionais e internacionais em QA Automation, preferencialmente remotas.",
  links: [
    {
      label: "GitHub",
      href: "https://github.com/yurifr0807",
      kind: "github",
      verification: "confirmed",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/yuri-figueiredo-864189240/",
      kind: "linkedin",
      verification: "confirmed",
    },
    {
      label: "E-mail profissional",
      href: "mailto:yurifrdev@gmail.com",
      kind: "email",
      verification: "confirmed",
    },
  ] satisfies ProfileLink[],
  resume: {
    pt: { href: "/resume-pt.pdf", verification: "pending" as ProfileVerification },
    en: { href: "/resume-en.pdf", verification: "pending" as ProfileVerification },
  },
  timeline: [
    {
      kind: "education",
      title: "Bacharelado em Engenharia de Software",
      organization: "UCSAL",
      period: "Formação confirmada",
      description: "Formação acadêmica em Engenharia de Software.",
      verification: "confirmed",
    },
    {
      kind: "experience",
      title: "QA e Análise de Requisitos",
      organization: "TCM-BA",
      period: "Período em validação",
      description: "Período e atividades aguardam confirmação para publicação.",
      verification: "pending",
    },
    {
      kind: "experience",
      title: "Experiência profissional",
      organization: "Safe Company e Compos",
      period: "Detalhes em validação",
      description: "Empresas, períodos e atividades permanecem pendentes de confirmação.",
      verification: "pending",
    },
  ] satisfies TimelineEntry[],
} as const;
