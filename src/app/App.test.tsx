import { render, screen } from "@testing-library/react";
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
    expect(screen.getByRole("heading", { name: "Qualidade por evidência." })).toBeInTheDocument();
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });
  it("renders English content from the URL prefix", () => {
    render(
      <MemoryRouter initialEntries={["/en/"]}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { name: "Quality by evidence." })).toBeInTheDocument();
  });

  it("renders the demo case study and its visible demo badges", () => {
    render(
      <MemoryRouter initialEntries={["/pt/projects/qa-automation-performance"]}>
        <App />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole("heading", { name: "QA Automation & Performance" }),
    ).toBeInTheDocument();
    expect(screen.getAllByText("demonstração").length).toBeGreaterThan(0);
    expect(screen.getByText("Abordagem própria com ferramentas de QA.")).toBeInTheDocument();
  });

  it("does not expose unconfirmed project details", () => {
    render(
      <MemoryRouter initialEntries={["/pt/projects/olist-api"]}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { name: "Olist API" })).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Conteúdo em validação");
    expect(screen.queryByText(/cobertura/i)).toBeNull();
  });
});
