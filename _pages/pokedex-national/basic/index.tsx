import {
  PageLayoutContainer,
  PageLayoutSection,
} from '@/_shared/ui/page-layout';
import ScrollToTopButton from '@/_shared/ui/scroll-to-top-button';
import { getAllType } from '@/entities/type/api';

import { getNationalPokes } from './api';

import ViewClient from './ui/view-client';
import PokeSearch from './ui/poke-search';
import Toolbar from './ui/toolbar';

export default async function PokedexNationalBasicPage() {
  const [pokes, allType] = await Promise.all([
    getNationalPokes(),
    getAllType(),
  ]);

  if (!pokes) {
    return null;
  }

  const types = allType.filter((type) => type.identifier !== 'unknown');

  return (
    <>
      {/* 모바일에도 띄운다 (예전 버튼과 같게. 목록 끝 여백은 PageLayoutContainer의 pb-20) */}
      <ScrollToTopButton className="flex" />
      <PageLayoutContainer>
        <PageLayoutSection className="mt-0 gap-4">
          <PokeSearch />
          <Toolbar types={types} />
        </PageLayoutSection>
        <ViewClient types={types} pokes={pokes} />
      </PageLayoutContainer>
    </>
  );
}
