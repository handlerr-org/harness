import type { RoleNames } from "./roles.ts";

export type UseCase<Actor extends string> = {
  /** 何をするか。「〜する」の形で書く */
  name: string;
  /** 行う人。自動で動くものは、"system" などをアクターとして定義する */
  actors: readonly [Actor, ...Actor[]];
  /** 終わったときにどうなっているか */
  outcome: string;
};

/** キーはユースケース ID */
export type UseCaseList<Actor extends string> = Readonly<Record<string, UseCase<Actor>>>;

/** ユースケース一覧を Markdown の表にする */
export const toMarkdown = <Actor extends string>(
  useCases: UseCaseList<Actor>,
  actorNames: RoleNames<Actor>,
): string =>
  [
    "| ID | ユースケース | アクター | 終わったときの状態 |",
    "| --- | --- | --- | --- |",
    ...Object.entries(useCases).map(
      ([id, { name, actors, outcome }]) =>
        `| ${id} | ${name} | ${actors.map((actor) => actorNames[actor]).join(", ")} | ${outcome} |`,
    ),
  ].join("\n");
