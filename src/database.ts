import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs"
import path from "path"
import initSqlJs, { type BindParams, type Database } from "sql.js"
import sqlWasm from "sql.js/dist/sql-wasm-browser.wasm"
import { BASEPATH } from "./const"

const baseDbPath = path.join(BASEPATH, "__database__")
const savenamePath = path.join(BASEPATH, "savename.txt")

const unitsPath = path.join(baseDbPath, "units.json")
const sqliteDbPath = path.join(baseDbPath, "database.sqlite")

/** Keep in sync with other/migrate_party_db.js */
const SCHEMA = `
CREATE TABLE IF NOT EXISTS party (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    key TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    address TEXT,
    tin TEXT
);
CREATE TABLE IF NOT EXISTS invoice (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    party_key TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS item (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    hsn TEXT
);`

/** array of unit names, units.json */
type Units = string[]

/** Returns the saved units, or an empty list if none have been saved yet */
export const getUnits = (): Units =>
    existsSync(unitsPath) ? JSON.parse(readFileSync(unitsPath, "utf-8")) : []

/** Add unit to units list */
export const setUnit = (unit: string): void => {
    const units = getUnits()
    units.push(unit)
    writeFileSync(unitsPath, JSON.stringify(units))
}

/** Returns the latest invoice number, starting at 1 if none has been saved yet */
// TODO: check for file validity?
export const getInvoiceNo = (): number =>
    existsSync(savenamePath)
        ? parseInt(readFileSync(savenamePath, "utf-8"), 10)
        : 1

/**
 * Returns the first column of every row matching the query.
 * Prepares the statement on each call, since db.export() closes open statements.
 */
const queryFirstColumn = (
    db: Database,
    query: string,
    params: BindParams,
): string[] =>
    db
        .exec(query, params)
        .flatMap(({ values }) => values.map(([value]) => value as string))

export const createPvtFilter = (db: Database) => (key: string) =>
    queryFirstColumn(db, "SELECT key FROM party WHERE key LIKE :key", {
        ":key": `%${key}%`,
    })

/** Checks whether given pvt name is in database. If so returns their [name, address, tin] */
export const getPartyDetails = (
    db: Database,
    pvt: string,
): [string, string, string] | undefined => {
    const stmt = db.prepare(
        "SELECT name, address, tin FROM party WHERE key=:key",
    )
    const { name, address, tin } = stmt.getAsObject({ ":key": pvt })
    // columns are undefined when no row matches
    if (name !== undefined) {
        return [name as string, address as string, tin as string]
    }
}

/** Inserts the party, or updates it if the key already exists */
export const setPartyDetails = (
    db: Database,
    pvtName: string,
    name: string,
    address?: string,
    tin?: string,
): void => {
    db.run(
        `INSERT INTO party (key, name, address, tin) VALUES (?,?,?,?)
        ON CONFLICT(key) DO UPDATE SET
            name=excluded.name, address=excluded.address, tin=excluded.tin`,
        [pvtName, name, address ?? null, tin ?? null],
    )
}

export const createItemFilter = (db: Database) => (name: string) =>
    queryFirstColumn(
        db,
        "SELECT name FROM item WHERE name LIKE :name ORDER BY id",
        {
            ":name": `%${name}%`,
        },
    )

export const getItemHsn = (db: Database, name: string): string | undefined => {
    const stmt = db.prepare("SELECT name, hsn FROM item WHERE name=:name")
    const { hsn } = stmt.getAsObject({ ":name": name })
    if (hsn !== null) {
        return hsn as string
    }
}

/** Inserts the item, or updates its hsn if the name already exists */
export const setHsn = (db: Database, name: string, hsn?: string): void => {
    db.run(
        `INSERT INTO item (name, hsn) VALUES (?,?)
        ON CONFLICT(name) DO UPDATE SET hsn=excluded.hsn`,
        [name, hsn ?? null],
    )
}

export const setInvoiceNo = (invoiceNo: number): void =>
    writeFileSync(savenamePath, invoiceNo.toString())

export const incrementSavename = (): void => setInvoiceNo(getInvoiceNo() + 1)

/** Opens the database, creating the file and tables if it does not exist */
export const initSqlDb = async (): Promise<Database> => {
    const sql = await initSqlJs({ wasmBinary: sqlWasm.slice().buffer })
    if (existsSync(sqliteDbPath)) {
        return new sql.Database(readFileSync(sqliteDbPath))
    }
    const db = new sql.Database()
    db.run(SCHEMA)
    mkdirSync(baseDbPath, { recursive: true })
    await saveSqlDb(db)
    return db
}

export const saveSqlDb = async (db: Database) => {
    const newData = db.export()
    writeFileSync(sqliteDbPath, newData)
}
