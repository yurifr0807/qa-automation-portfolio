import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { App } from "./App";

describe("F1 application shell", () => {
  it("renders the Portuguese home content", () => {
    render(
      <MemoryRouter initialEntries={["/pt/"]}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { name: "Yuri Figueiredo Ribeiro" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Playwright, WebKit & CI/CD" })).toBeInTheDocument();
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });
  it("renders English content from the URL prefix", () => {
    render(
      <MemoryRouter initialEntries={["/en/"]}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { name: "Yuri Figueiredo Ribeiro" })).toBeInTheDocument();
  });

  it("renders the demo case study and its visible demo badges", async () => {
    render(
      <MemoryRouter initialEntries={["/pt/projects/qa-automation-performance"]}>
        <App />
      </MemoryRouter>,
    );
    await waitFor(() =>
      expect(
        screen.getByRole("heading", { name: "QA Automation & Performance" }),
      ).toBeInTheDocument(),
    );
    expect(screen.getByText("Estudo demonstrativo")).toBeInTheDocument();
    expect(screen.getByText(/API local/)).toBeInTheDocument();
  });

  it("renders the QA automation performance case study in both locales", async () => {
    render(
      <MemoryRouter initialEntries={["/pt/projects/qa-automation-performance"]}>
        <App />
      </MemoryRouter>,
    );
    await waitFor(() =>
      expect(
        screen.getByRole("heading", { name: "QA Automation & Performance" }),
      ).toBeInTheDocument(),
    );
    expect(screen.getByText(/Ambiente demonstrativo/)).toBeInTheDocument();
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByText(/cenários Playwright/)).toBeInTheDocument();
  });

  it("renders the Olist API analysis without claiming unverified coverage", async () => {
    render(
      <MemoryRouter initialEntries={["/pt/projects/olist-api"]}>
        <App />
      </MemoryRouter>,
    );
    await waitFor(() =>
      expect(screen.getByRole("heading", { name: /Olist API/ })).toBeInTheDocument(),
    );
    expect(screen.getAllByRole("table")).toHaveLength(2);
    expect(screen.getByText(/0 arquivos de teste encontrados/)).toBeInTheDocument();
    expect(screen.getByText(/não contém controllers, services/)).toBeInTheDocument();
  });

  it("renders only confirmed professional contact channels", () => {
    render(
      <MemoryRouter initialEntries={["/pt/"]}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getAllByRole("link", { name: /GitHub/ })[0]).toHaveAttribute(
      "href",
      "https://github.com/yurifr0807",
    );
    expect(screen.getAllByRole("link", { name: /LinkedIn/ })[0]).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/yuri-figueiredo-864189240/",
    );
    expect(screen.getAllByRole("link", { name: /E-mail profissional/ })[0]).toHaveAttribute(
      "href",
      "mailto:yurifrdev@gmail.com",
    );
    expect(screen.queryByRole("link", { name: /Baixar currículo/ })).toBeNull();
    expect(
      screen.getByRole("img", { name: "Foto profissional de Yuri Figueiredo Ribeiro" }),
    ).toHaveAttribute("src", "/images/profile.webp");
  });

  it("renders the WebKit CI/CD case study with its evidence sections", async () => {
    render(
      <MemoryRouter initialEntries={["/pt/projects/playwright-webkit-ci-cd"]}>
        <App />
      </MemoryRouter>,
    );
    await waitFor(() =>
      expect(
        screen.getByRole("heading", { name: "Playwright, WebKit & CI/CD" }),
      ).toBeInTheDocument(),
    );
    expect(screen.getByText("Caso real do portfólio")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Matriz de ambientes e navegadores" }),
    ).toBeInTheDocument();
    expect(screen.getByText("24/24 aprovadas")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Playwright #37766/ })).toHaveAttribute(
      "href",
      "https://github.com/microsoft/playwright/issues/37766",
    );
  });

  it("renders the WebKit case study in English", async () => {
    render(
      <MemoryRouter initialEntries={["/en/projects/playwright-webkit-ci-cd"]}>
        <App />
      </MemoryRouter>,
    );
    await waitFor(() => expect(screen.getByText("Real portfolio case")).toBeInTheDocument());
    expect(screen.getByRole("heading", { name: "Executive summary" })).toBeInTheDocument();
    expect(screen.getByText("CI/CD run #7 passed")).toBeInTheDocument();
  });

  it("renders the Santiago quality case study in both locales without private details", async () => {
    for (const [path, heading, evidence] of [
      ["/pt/projects/santiago-trip-2026", "Santiago Trip 2026 — Qualidade e Testes", "32"],
      ["/en/projects/santiago-trip-2026", "Santiago Trip 2026 — Quality & Testing", "26"],
    ] as const) {
      const { unmount } = render(
        <MemoryRouter initialEntries={[path]}>
          <App />
        </MemoryRouter>,
      );
      await waitFor(() =>
        expect(screen.getByRole("heading", { name: heading })).toBeInTheDocument(),
      );
      expect(screen.getByRole("table")).toBeInTheDocument();
      expect(screen.getByText(evidence, { exact: true })).toBeInTheDocument();
      expect(screen.queryByText(/https?:\/\/|Bearer\s|senha|credencial/i)).toBeNull();
      unmount();
    }
  });

  it("renders the Big Data and Data Quality case study in both locales with scoped evidence", async () => {
    for (const [path, heading, evidence] of [
      ["/pt/projects/big-data-quality", "Big Data & Data Quality", /112 passed/],
      ["/en/projects/big-data-quality", "Big Data & Data Quality", /112 passed/],
    ] as const) {
      const { unmount } = render(
        <MemoryRouter initialEntries={[path]}>
          <App />
        </MemoryRouter>,
      );
      await waitFor(() =>
        expect(screen.getByRole("heading", { name: heading })).toBeInTheDocument(),
      );
      expect(screen.getByText(evidence, { selector: "strong" })).toBeInTheDocument();
      expect(screen.getByRole("table")).toBeInTheDocument();
      expect(screen.getAllByLabelText(/ETL/)[0]).toBeInTheDocument();
      expect(screen.queryByText(/senha|credencial|Bearer\s/i)).toBeNull();
      unmount();
    }
  });

  it("renders the quality dashboard with separated scenarios and executions", async () => {
    render(
      <MemoryRouter initialEntries={["/pt/quality/"]}>
        <App />
      </MemoryRouter>,
    );
    await waitFor(() =>
      expect(
        screen.getByRole("heading", { name: "Quality Engineering Dashboard" }),
      ).toBeInTheDocument(),
    );
    expect(screen.getAllByText("14", { exact: true }).length).toBeGreaterThan(0);
    expect(screen.getAllByText("42", { exact: true }).length).toBeGreaterThan(0);
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByText(/Snapshot estático/)).toBeInTheDocument();
  });

  it("renders the quality dashboard in English and keeps case-study links", async () => {
    render(
      <MemoryRouter initialEntries={["/en/quality/"]}>
        <App />
      </MemoryRouter>,
    );
    await waitFor(() =>
      expect(
        screen.getByRole("heading", { name: "Quality Engineering Dashboard" }),
      ).toBeInTheDocument(),
    );
    expect(screen.getByText("logical E2E scenarios")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "QA Automation & Performance" })).toHaveAttribute(
      "href",
      "/en/projects/qa-automation-performance",
    );
    expect(screen.getByText(/Static snapshot/)).toBeInTheDocument();
  });
});
