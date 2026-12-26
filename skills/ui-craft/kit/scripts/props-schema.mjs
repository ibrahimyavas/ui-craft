#!/usr/bin/env node
// Reads every registry item's exported components with the TypeScript 5 compiler API
// and writes their props (name, kind, options, default) for the playground inspector.
//   npm run props
import fs from "node:fs";
import path from "node:path";
import ts from "ts5";
import { ROOT, SRC, listItems, itemId } from "./registry-lib.mjs";

const OUT = path.join(SRC, "playground/props.generated.json");

const items = listItems();
const files = items.map((i) => path.join(SRC, i.file));
const program = ts.createProgram(files, {
  jsx: ts.JsxEmit.ReactJSX,
  strict: true,
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  skipLibCheck: true,
  baseUrl: ROOT,
  paths: { "@/*": ["src/*"] },
});
const checker = program.getTypeChecker();

const isPascal = (n) => /^[A-Z][A-Za-z0-9]*$/.test(n);
const fromNodeModules = (sym) => (sym.declarations ?? []).every((d) => d.getSourceFile().fileName.includes("node_modules"));

function classify(type) {
  const t = checker.getNonNullableType(type);
  const str = checker.typeToString(t);
  if (t.flags & ts.TypeFlags.Boolean || str === "boolean") return { kind: "boolean" };
  if (t.isUnion()) {
    const parts = t.types.filter((p) => !(p.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Null)));
    if (parts.length && parts.every((p) => p.isStringLiteral())) return { kind: "enum", options: parts.map((p) => p.value) };
    if (parts.length && parts.every((p) => p.isNumberLiteral())) return { kind: "enum", options: parts.map((p) => String(p.value)), numeric: true };
    if (parts.every((p) => p.flags & ts.TypeFlags.BooleanLiteral)) return { kind: "boolean" };
  }
  if (t.isStringLiteral()) return { kind: "enum", options: [t.value] };
  if (t.flags & ts.TypeFlags.String) return { kind: "string" };
  if (t.flags & ts.TypeFlags.Number) return { kind: "number" };
  if (/ReactNode|ReactElement|Element\b/.test(str)) return { kind: "node" };
  if (t.getCallSignatures().length) return { kind: "function" };
  return { kind: "json", type: str.length > 80 ? str.slice(0, 77) + "..." : str };
}

/** The props parameter of a component: FC<P>, forwardRef<_, P>, or (props: P) => ... */
function propsTypeOf(sym) {
  const decl = sym.valueDeclaration ?? sym.declarations?.[0];
  if (!decl) return null;
  const type = checker.getTypeOfSymbolAtLocation(sym, decl);
  const sig = type.getCallSignatures()[0];
  if (!sig || !sig.parameters[0]) return null;
  return checker.getTypeOfSymbolAtLocation(sig.parameters[0], decl);
}

/** Default values from the destructuring pattern: ({ size = "md" }) => ... */
function defaultsOf(sym) {
  const out = {};
  let init = sym.valueDeclaration?.initializer;
  // forwardRef(fn) / React.memo(fn)
  while (init && ts.isCallExpression(init)) init = init.arguments[0];
  const fn = init ?? (ts.isFunctionDeclaration(sym.valueDeclaration ?? {}) ? sym.valueDeclaration : null);
  const p = fn?.parameters?.[0];
  if (p && ts.isObjectBindingPattern(p.name)) {
    for (const el of p.name.elements) {
      if (!el.initializer) continue;
      const key = (el.propertyName ?? el.name).getText();
      out[key] = el.initializer.getText().slice(0, 400);
    }
  }
  return out;
}

const schema = {};
for (const item of items) {
  const sf = program.getSourceFile(path.join(SRC, item.file));
  if (!sf) continue;
  const modSym = checker.getSymbolAtLocation(sf);
  if (!modSym) continue;
  const comps = [];
  for (const exp of checker.getExportsOfModule(modSym)) {
    if (!isPascal(exp.name)) continue;
    const sym = exp.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exp) : exp;
    if (!(sym.flags & (ts.SymbolFlags.Variable | ts.SymbolFlags.Function))) continue;
    const pt = propsTypeOf(sym);
    if (!pt) continue;
    const defaults = defaultsOf(sym);
    const props = [];
    for (const prop of checker.getPropertiesOfType(pt)) {
      if (fromNodeModules(prop) || prop.name === "key" || prop.name === "ref") continue;
      const decl = prop.valueDeclaration ?? prop.declarations?.[0];
      const ptype = checker.getTypeOfSymbolAtLocation(prop, decl ?? sf);
      const doc = ts.displayPartsToString(prop.getDocumentationComment(checker)).trim();
      props.push({
        name: prop.name,
        required: !(prop.flags & ts.SymbolFlags.Optional),
        ...classify(ptype),
        ...(defaults[prop.name] !== undefined ? { default: defaults[prop.name] } : {}),
        ...(doc ? { doc } : {}),
      });
    }
    comps.push({ export: exp.name, props });
  }
  if (comps.length) schema[itemId(item)] = comps;
}

fs.writeFileSync(OUT, JSON.stringify(schema));
const total = Object.values(schema).reduce((n, c) => n + c.length, 0);
console.log(`props.generated.json: ${Object.keys(schema).length} items, ${total} components`);
