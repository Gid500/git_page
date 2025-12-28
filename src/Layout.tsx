import { Outlet } from 'react-router-dom';
import Header from './components/Header';

/**
 * @설명
 * 이 Layout 컴포넌트는 애플리케이션의 전반적인 레이아웃을 정의합니다.
 * Header 컴포넌트를 통해 공통 네비게이션을 표시하고,
 * react-router-dom의 Outlet 컴포넌트를 사용하여 중첩된 라우트의 자식 요소를 렌더링합니다.
 *
 * `Outlet` 컴포넌트는 `react-router-dom`에서 제공되며,
 * 중첩된 라우트의 자식 요소를 렌더링하는 역할을 합니다.
 * 예를 들어, `App.tsx`에서 정의된 라우팅 구조를 보면
 * `<Route path="/" element={<Layout />}>` 내부에 `<Route index element={<Home />} />` 와 `<Route path="about" element={<About />} />`가 있습니다.
 * 사용자가 `/` 경로로 이동하면 Home 컴포넌트가 `<Outlet />` 위치에 렌더링되고,
 * `/about` 경로로 이동하면 About 컴포넌트가 `<Outlet />` 위치에 렌더링됩니다.
 *
 * 이를 통해 모든 페이지에서 공통적으로 보여져야 하는 UI (예: 헤더, 푸터, 네비게이션)는 Layout 컴포넌트에서 관리하고,
 * 각 페이지별로 달라지는 내용은 `<Outlet />`을 통해 유동적으로 보여줄 수 있습니다.
 */
const Layout = () => {
  return (
    <>
      <Header />
      
      {/* 메인 콘텐츠 영역: 이곳에 현재 라우트에 해당하는 자식 컴포폰트(예: Home, About)가 렌더링됩니다. */}
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default Layout;
