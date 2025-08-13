import { useNavigate, useLocation } from "react-router-dom";

const Breadcrumbs = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <div className="bg-white border-b border-gray-200 px-4 md:px-6 py-3">
      <nav className="flex" aria-label="Breadcrumb">
        <ol className="flex items-center space-x-2">
          <li>
            <button
              onClick={() => handleNavigation("/")}
              className="text-gray-500 hover:text-gray-700 text-sm"
            >
              Dashboard
            </button>
          </li>
          {location.pathname !== "/" && (
            <>
              <li>
                <span className="text-gray-400">/</span>
              </li>
              <li>
                <span className="text-gray-900 text-sm font-medium capitalize">
                  {location.pathname.slice(1) || "Dashboard"}
                </span>
              </li>
            </>
          )}
        </ol>
      </nav>
    </div>
  );
};

export default Breadcrumbs;
