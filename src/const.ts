import { existsSync } from "fs"
import path from "path"

// packaged builds keep their data next to the exe; dev runs use the working directory
const exeDir = path.dirname(process.execPath)
export const BASEPATH = existsSync(path.join(exeDir, "package.nw"))
    ? exeDir
    : "."
export const MAX_ITEMS_IN_PAGE = 25
export const VERSION = __COMMIT_SHA__
