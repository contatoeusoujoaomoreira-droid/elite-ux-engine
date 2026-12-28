import { fireEvent, render, screen, within, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import PlansSection from "./PlansSection";

vi.mock("framer-motion", () => ({
  motion: {
    h2: "h2",
    p: "p",
    div: "div",
  },
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Contatos dos planos", () => {
  it.each([
    ["Estação por Hora", "Quero este plano", "Estação por Hora"],
    ["Sala de Reunião", "Quero este plano", "Sala de Reunião"],
    ["Sala Privativa", "Consultar sala privativa", "Sala Privativa"],
  ])("%s direciona ao WhatsApp do atendimento e preserva o plano", (name, button, trackedPlan) => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    const track = vi.fn();
    render(<PlansSection onPlanClick={track} />);
    const card = screen.getByRole("heading", { name }).parentElement!;
    fireEvent.click(within(card).getByRole("button", { name: button }));
    const url = new URL(open.mock.calls[0][0] as string);
    expect(url.origin + url.pathname).toBe("https://wa.me/5511976790653");
    expect(url.searchParams.get("text")?.toLocaleLowerCase()).toContain(name.toLocaleLowerCase());
    expect(track).toHaveBeenCalledWith(trackedPlan);
  });

  it("a consulta direciona apenas a diária ao número do atendimento", () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    const track = vi.fn();
    render(<PlansSection onPlanClick={track} />);
    fireEvent.click(screen.getByRole("button", { name: "Consultar valores" }));
    const url = new URL(open.mock.calls[0][0] as string);
    expect(url.origin + url.pathname).toBe("https://wa.me/5511976790653");
    expect(url.searchParams.get("text")).toContain("diários");
    expect(url.searchParams.get("text")).not.toMatch(/mensal|mensais/i);
    expect(track).toHaveBeenCalledWith("Consulta Diária");
  });
});

describe("Regras de café e capacidade dos planos", () => {
  const card = (name: string) => {
    render(<PlansSection />);
    return within(screen.getByRole("heading", { name }).parentElement!);
  };

  it("a sala de reunião tem café à vontade, sem limite de cápsulas", () => {
    const reuniao = card("Sala de Reunião");
    expect(reuniao.getByText("Café à vontade")).toBeInTheDocument();
    expect(reuniao.queryByText(/cápsulas/i)).not.toBeInTheDocument();
  });

  it("a sala privativa comporta até 4 pessoas e limita o café a 3 cápsulas grátis", () => {
    const privativa = card("Sala Privativa");
    expect(privativa.getByText("Sala privativa para até 4 pessoas")).toBeInTheDocument();
    expect(privativa.getByText("Café: até 3 cápsulas grátis")).toBeInTheDocument();
    expect(privativa.queryByText(/à vontade/i)).not.toBeInTheDocument();
  });

  it("a estação por hora mantém o limite de 3 cápsulas grátis", () => {
    const estacao = card("Estação por Hora");
    expect(estacao.getByText("Café: até 3 cápsulas grátis")).toBeInTheDocument();
    expect(estacao.queryByText(/à vontade/i)).not.toBeInTheDocument();
  });
});
