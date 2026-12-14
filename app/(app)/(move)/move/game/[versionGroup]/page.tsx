import MoveGameMovePage from '@/_pages/move-game/version-group';
import { generateGameMoveMetadata } from '@/_pages/move-game/version-group/metadata';

export const generateMetadata = generateGameMoveMetadata;

export default function Page({
  params,
}: PageProps<'/move/game/[versionGroup]'>) {
  return <MoveGameMovePage params={params} />;
}
