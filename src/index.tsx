import { render } from "@solidjs/web";
import { Router } from "./router";
import { AppShell } from "./components/AppShell";
import "./styles.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Missing #root element.");
}

render(() => <Router>{(props) => <AppShell>{props.children}</AppShell>}</Router>, root);
