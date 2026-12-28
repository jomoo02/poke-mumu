import { notFound } from 'next/navigation';

import { getAbilityDetail } from '@/_entities/ability/index.server';
import { getAbilityAppeared, getAbilitySubName } from '@/_entities/ability';
import {
  getPokeAbilityKindLabel,
  groupByPokeAbilityKind,
} from '@/_entities/poke';

import { getAbilityPokes } from './api/ability-poke';
import { getVisibleKinds } from './model/ability-poke';
import PokeList from './ui/poke-list';

export default async function AbilityDetailPage({
  identifier,
}: {
  identifier: string;
}) {
  // 둘 다 identifier만 필요하므로 병렬 조회
  const [ability, pokes] = await Promise.all([
    getAbilityDetail(identifier),
    getAbilityPokes(identifier),
  ]);

  if (!ability) {
    notFound();
  }

  const abilitySubName = getAbilitySubName(ability);
  const appeared = getAbilityAppeared(ability);

  const groups = groupByPokeAbilityKind(pokes);
  const kinds = getVisibleKinds(groups);

  return (
    <div className="page-container">
      <header className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h1 className="page-title">{ability.nameKo}</h1>
          <p className="text-lg break-keep">{abilitySubName}</p>
        </div>
        <p className="max-w-[95%] break-keep sm:text-balance md:max-w-[85%]">
          {ability.flavorText}
        </p>
      </header>
      {/* 머리말(이름·설명)과 본문을 나누려고 기본 간격보다 16px 더 벌린다 */}
      <div className="mt-4 flex flex-col gap-12">
        <section aria-labelledby="appeared" className="flex flex-col gap-6">
          <h2 id="appeared" className="section-title">
            첫 등장
          </h2>
          <div>{appeared}</div>
        </section>
        <section aria-labelledby="poke" className="flex flex-col gap-6">
          <h2 id="poke" className="section-title">
            특성 보유 포켓몬
          </h2>
          <div className="flex flex-col gap-9">
            {kinds.map((kind) => (
              <PokeList
                key={kind}
                id={kind}
                title={getPokeAbilityKindLabel(kind)}
                pokes={groups[kind]}
                name={ability.nameKo}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export { default as AbilityDetailPageSkeleton } from './ui/skeleton';
