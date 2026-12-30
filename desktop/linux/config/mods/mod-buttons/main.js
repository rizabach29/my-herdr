// mod-buttons: status bar buttons for the mod shortcuts that had no clickable control.
// Each button runs the same command as its key in keys.json.
import { View, div } from "gpui-kit";
import { h_flex } from "gpui-base";
import { focused, panes, run, shared, theme, nextCommand } from "herdr";

// The switch button's label follows the focused pane: a chat goes to its terminal, an agent's terminal goes to a chat.
const switchLabel = () => {
  const f = focused();
  const pane = f?.pane && panes().find((p) => p.pane === f.pane);
  if (pane?.mod === "chat") return { text: "To terminal", live: true };
  if (f?.terminal && f.agent) return { text: "To chat", live: true };
  return { text: "Chat ⇄ Terminal", live: false };
};

const BUTTONS = [
  { id: "git", label: "Git", tip: "Git (lazygit) · Alt+Shift+G", command: "quick-actions.run-git" },
  { id: "docker", label: "Docker", tip: "Docker (lazydocker) · Alt+Shift+D", command: "quick-actions.run-docker" },
  { id: "database", label: "Database", tip: "Database (lazysql) · Alt+Shift+Q", command: "quick-actions.run-database" },
  { id: "browser", label: "Browser", tip: "Web browser · Alt+Shift+B", command: "quick-actions.run-browser" },
  { id: "switch", label: "Chat ⇄ Terminal", tip: "Switch the focused agent between chat and terminal · Alt+Shift+T", command: "new-chat.switch" },
  { id: "chat", label: "Chat", tip: "New chat · Ctrl+Alt+Shift+P", command: "mod.open", args: { name: "new-chat" } },
  { id: "sessions", label: "Sessions", tip: "Agent sessions · Alt+Shift+S", command: "mod.open", args: { name: "sessions" } },
  { id: "markdown", label: "Markdown", tip: "Markdown viewer · Alt+Shift+O", command: "pane.split", args: { direction: "right", mod: "herdr-md", props: { pick: true } } },
  { id: "file", label: "Go to file", tip: "Go to file · Alt+O", command: "mod.open", args: { name: "go-to-file" } },
  { id: "names", label: "Hide names", tip: "Hide or show names · Ctrl+Shift+H", command: "hide-names.toggle" },
  { id: "pokemon", label: "Pokémon", tip: "Choose the focused agent's Pokémon · Alt+Shift+P", command: "pokemon-agents.pick" },
];

const press = (b) => run(b.command, b.args);

export default class ModButtons extends View {
  init(_props, cx) {
    // `mod-buttons.press:<id>` does what a click does, so a key can be bound to it.
    cx.spawn(async () => {
      for (;;) {
        const c = await nextCommand();
        const b = BUTTONS.find((x) => c === `press:${x.id}`);
        if (b) press(b);
      }
    });
  }

  render() {
    const t = theme();
    const hidden = Boolean(shared("names.hidden"));
    return h_flex().size_full().items_center().justify_end().gap(2).px(4).text_size(11.5).children(BUTTONS.map((b) =>
      div().id(`mod-button-${b.id}`).flex().items_center().flex_none().h(22).px(8).rounded(6).cursor_pointer()
        .text_color(b.id === "switch" && !switchLabel().live ? t.dim : t.muted)
        .hover((s) => s.bg(t.hover))
        .tooltip(b.tip)
        .on_click(() => press(b))
        .child(b.id === "names" && hidden ? "Show names" : b.id === "switch" ? switchLabel().text : b.label)));
  }
}
