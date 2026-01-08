import { Outlet } from "react-router-dom";
import mainImg from "../../assets/main.png"; 

function AuthLayout() {
  return (
    <div className="flex min-h-screen w-full">

      {/* LEFT IMAGE SECTION */}
      <div className="hidden lg:block w-1/2 items-center justify-center relative">
        <img
          src={mainImg}
          alt="UrbanVibe"
          className="absolute inset-0 w-full h-full object-contain"
        />
      </div>

      {/* RIGHT FORM SECTION */}
      <div className="flex flex-1 items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
        <Outlet />
      </div>

    </div>
  );
}

export default AuthLayout;

