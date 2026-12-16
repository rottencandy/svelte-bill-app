import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "fs"

const pkg = JSON.parse(readFileSync("package.json", "utf-8"))
const out = "dist/package.nw"

rmSync("dist", { recursive: true, force: true })
mkdirSync(out, { recursive: true })

cpSync("app", `${out}/app`, { recursive: true })
writeFileSync(
    `${out}/package.json`,
    JSON.stringify(
        {
            name: pkg.name,
            version: pkg.version,
            main: pkg.main,
            type: pkg.type,
        },
        null,
        4,
    ),
)
cpSync("print_bill.py", "dist/print_bill.py")

console.log("Packaged into dist/")
