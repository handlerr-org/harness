import type { RoleNames } from "./roles.ts";

/** ユースケースのグループの ID と、表に出す名前。表には、ここに書いた順に並べる */
export type UseCaseGroups<Group extends string> = Readonly<Record<Group, string>>;

export type UseCase<Actor extends string, Group extends string = string> = {
  /** 何をするか。「〜する」の形で書く */
  name: string;
  /** どの業務か。誰が行うかは actors で分かるので、役割ではなく業務で分ける */
  group: Group;
  /** 行う人。自動で動くものは、"system" などをアクターとして定義する */
  actors: readonly [Actor, ...Actor[]];
  /** 終わったときにどうなっているか */
  outcome: string;
};

/** キーはユースケース ID */
export type UseCaseList<Actor extends string, Group extends string = string> = Readonly<
  Record<string, UseCase<Actor, Group>>
>;

/** ユースケース一覧を、グループの順に並べて Markdown の表にする */
export const toMarkdown = <Actor extends string, Group extends string>(
  useCases: UseCaseList<Actor, Group>,
  actorNames: RoleNames<Actor>,
  groups: UseCaseGroups<Group>,
): string =>
  [
    "| グループ | ID | ユースケース | アクター | 終わったときの状態 |",
    "| --- | --- | --- | --- | --- |",
    ...(Object.keys(groups) as Group[]).flatMap((groupId) =>
      Object.entries(useCases)
        .filter(([, { group }]) => group === groupId)
        .map(
          ([id, { name, actors, outcome }]) =>
            `| ${groups[groupId]} | ${id} | ${name} | ${actors.map((actor) => actorNames[actor]).join(", ")} | ${outcome} |`,
        ),
    ),
  ].join("\n");
