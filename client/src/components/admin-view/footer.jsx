import { Separator } from "../ui/separator";

function AdminFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white border-t border-gray-800 mt-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© {currentYear} UrbanVibe E-commerce Admin Panel. All rights reserved.</p>
          <p className="text-center md:text-right">
            Developed by{" "}
            <span className="font-semibold text-white">Ankit Kumar Singhal</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default AdminFooter;

