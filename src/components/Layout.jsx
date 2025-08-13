import Header from "./Header";
import Breadcrumbs from "./Breadcrumbs";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Breadcrumbs />
      <main className="container mx-auto p-4 md:p-6">{children}</main>
    </div>
  );
};

export default Layout;
