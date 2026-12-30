import Image from 'next/image';

import { cn } from '@/_shared/lib/cn';

interface PreviewPhotoProps {
  // public/preview의 파일 이름. 라이트·다크 두 장(-light.png, -dark.png)이 있어야 한다
  name: string;
}

// 카드에 넣는 미리보기 사진(1200×630). 틀을 채우고 넘치는 오른쪽은 잘린다.
// 숨은 쪽(display: none)은 lazy라서 받지 않는다. 그림의 뜻은 카드의 페이지 이름이 전하므로 alt는 비운다
export function PreviewPhoto({ name }: PreviewPhotoProps) {
  const className = 'object-cover object-left-top';

  return (
    <>
      <Image
        src={`/preview/${name}-light.png`}
        alt=""
        fill
        className={cn(className, 'dark:hidden')}
      />
      <Image
        src={`/preview/${name}-dark.png`}
        alt=""
        fill
        className={cn(className, 'hidden dark:block')}
      />
    </>
  );
}
