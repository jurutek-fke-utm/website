import { Layout } from "./components/Layout";
import { About } from "./pages/About";
import { Activities } from "./pages/Activities";
import { Contact } from "./pages/Contact";
import { Gallery } from "./pages/Gallery";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Partners } from "./pages/Partners";
import { Resources } from "./pages/Resources";
import { usePage, type Page } from "./router";

const views: Record<Page, () => JSX.Element> = {
  home: Home,
  about: About,
  activities: Activities,
  resources: Resources,
  gallery: Gallery,
  partners: Partners,
  contact: Contact,
  notfound: NotFound,
};

export function App() {
  const page = usePage();
  const View = views[page];
  return (
    <Layout page={page}>
      <View />
    </Layout>
  );
}
