import CoverPage from '../components/CoverPage';
import RenderLayout from './RenderLayout';

const Index = () => {
  // `?render=1` is a debug view used by scripts/check-layout-overflow.mjs (see src/layouts/README.md).
  const params = new URLSearchParams(window.location.search);
  if (params.get('render') === '1') return <RenderLayout params={params} />;
  return <CoverPage />;
};

export default Index;
