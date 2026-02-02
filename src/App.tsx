import { RouterProvider } from "react-router-dom";
import routes from "./shared/routes/route";
import { Toaster } from "./shared/components/ui/sonner";

const App = () => {
  return (
    <>
      <RouterProvider router={routes} />
      <Toaster richColors position="top-right" closeButton={true} />
    </>
  );
};

export default App;
