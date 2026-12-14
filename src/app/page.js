import menus from '@/data/menus';
import MenuBoard from '@/components/MenuBoard';
import StampCard from '@/components/StampCard';

export default function Home() {
  return (
    <>
      <h1>🍔 버거하우스</h1>
      <p>전체 메뉴 {menus.length}개</p>
      <StampCard />
      <MenuBoard menus={menus} />
    </>
  );
}
