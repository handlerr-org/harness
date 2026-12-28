// github-templates/templates/ にある Issue / PR テンプレートを、対象リポジトリの .github/ にコピーする。
// 使い方: pnpm --dir <Harness のパス> github-templates:sync [<対象リポジトリのパス>]
//   パスを省略すると、Harness を submodule として入れているリポジトリを対象にする。
// 対象の .github/ にある、Harness が管理しないファイルには触れない。
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const harnessRoot = resolve(here, "..");
const source = join(here, "templates");

function fail(message: string, code = 1): never {
  console.error(message);
  process.exit(code);
}

function findTarget(arg: string | undefined): string {
  if (arg) {
    // pnpm run は Harness のディレクトリに移動してから実行するので、相対パスは呼び出し元の場所から解決する。
    return resolve(process.env.INIT_CWD ?? process.cwd(), arg);
  }
  const superproject = execFileSync(
    "git",
    ["-C", harnessRoot, "rev-parse", "--show-superproject-working-tree"],
    {
      encoding: "utf8",
    },
  ).trim();
  if (!superproject) {
    fail(
      "対象リポジトリのパスを指定してください: pnpm github-templates:sync <対象リポジトリのパス>",
      2,
    );
  }
  return superproject;
}

function listFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => {
      const path = join(dir, entry.name);
      return entry.isDirectory() ? listFiles(path) : [path];
    })
    .sort();
}

const target = findTarget(process.argv[2]);
if (!existsSync(target) || !statSync(target).isDirectory()) {
  fail(`ディレクトリがありません: ${target}`);
}
if (resolve(target) === harnessRoot) {
  fail("Harness 自身は対象にできません");
}

let changed = 0;
for (const file of listFiles(source)) {
  const rel = relative(source, file);
  const dest = join(target, ".github", rel);
  const exists = existsSync(dest);
  if (exists && readFileSync(dest).equals(readFileSync(file))) {
    continue;
  }
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(file, dest);
  console.log(`${exists ? "更新" : "追加"}: .github/${rel}`);
  changed += 1;
}

if (changed === 0) {
  console.log("変更なし: .github/ のテンプレートは Harness と同じです");
}
