import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import MobileDrawer from "./MobileDrawer";

afterEach(cleanup);

describe("histórico contextual do chat", () => {
  it("abre como painel de diálogo e preserva as ações das conversas", () => {
    const onClose = vi.fn();
    const onNewConversation = vi.fn();

    render(
      <MobileDrawer
        historyItems={[
          {
            id: "conversation-1",
            title: "Informe de rendimentos",
            preview: "Como revisar os rendimentos tributáveis",
            updatedAt: new Date("2026-10-11T12:00:00-03:00").getTime(),
            messageCount: 4,
          },
        ]}
        onNewConversation={onNewConversation}
        onSelectHistory={vi.fn()}
        onClose={onClose}
        open
      />
    );

    expect(screen.getByRole("dialog", { name: "Conversas" })).toBeTruthy();
    expect(screen.getByText("Informe de rendimentos")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Nova conversa" }));
    expect(onNewConversation).toHaveBeenCalledOnce();
    expect(onClose).toHaveBeenCalledOnce();
  });
});
