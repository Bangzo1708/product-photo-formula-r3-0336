import { mkdirSync, writeFileSync } from "node:fs";

const entry = `FORMULA — swap only [PRODUCT]; keep all other slots:
PRODUCT: [small product + material/color]
LIGHT: large softbox 45 degrees upper-left, white fill card right, soft contact shadow
BACKGROUND: seamless matte-white sweep, faint floor reflection
ANGLE: eye-level three-quarter view, centered, fills 80% of square frame
LENS: 85mm at f/8, tack-sharp front label
STYLE: clean e-commerce catalog, true colors; no props, hands, clutter, added text
EXAMPLE: amber glass 30ml serum bottle with black dropper cap, upright and centered filling 80% of square frame on seamless matte-white sweep, softbox glow upper-left, white fill right, eye-level three-quarter, 85mm f/8, crisp front label, true amber color, soft shadow and faint reflection beneath, clean catalog, no props.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
