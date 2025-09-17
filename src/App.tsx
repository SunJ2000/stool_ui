import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Navigate,
  useLocation,
} from 'react-router-dom';
import { ConfigProvider, Layout, Menu } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import root from './routes';

const { Sider, Content } = Layout;

const AppContent = () => {
  const location = useLocation();
  const selectedKeys = useMemo(() => [location.pathname], [location]);
  const [openKeys, setOpenKeys] = useState<string[]>([]);

  useEffect(() => {
    const pathSnippets = location.pathname.split('/').filter((i) => i);
    const openKeys = pathSnippets.map(
      (_, index) => `/${pathSnippets.slice(0, index + 1).join('/')}`,
    );
    setOpenKeys(openKeys);
  }, []);
  return (
    <Layout style={{ height: '100vh', width: '100vw' }}>
      <Sider trigger={null} collapsible className="sider">
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={selectedKeys}
          openKeys={openKeys}
          onOpenChange={setOpenKeys}
          items={Object.values(root).map((item) => ({
            key: item.path,
            label: item.children ? item.title : <Link to={item.path}>{item.title}</Link>,
            children:
              item.children &&
              Object.values(item.children).map((child) => ({
                key: item.path + child.path,
                label: <Link to={item.path + child.path}>{child.title}</Link>,
              })),
          }))}
        />
      </Sider>
      <Content className="content">
        <Routes>
          {Object.values(root).map((item) =>
            item.children ? (
              Object.values(item.children).map((child) => (
                <Route
                  key={item.path + child.path}
                  path={item.path + child.path}
                  element={child.element}
                />
              ))
            ) : (
              <Route key={item.path} path={item.path} element={item.element} />
            ),
          )}
          <Route path="*" element={<Navigate to="/aitoken" replace />} />
        </Routes>
      </Content>
    </Layout>
  );
};
const App = () => {
  return (
    <ConfigProvider>
      <Router>
        <AppContent />
      </Router>
    </ConfigProvider>
  );
};

export default App;
