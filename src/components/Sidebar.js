import { removeSession } from "@/utils.js";
import { navigateTo } from "@/router/router.js";

export default function Sidebar() {
  
  setTimeout(() => {
    const logoutBtn = document.querySelector("#logoutBtn");
    
    if (logoutBtn) {
      logoutBtn.addEventListener("click", (e) => {
        e.preventDefault();
        removeSession(); 
        navigateTo("/");
      });
    }
  }, 0);

  return `
    <aside class="w-64 border-r border-gray-200 bg-white h-screen p-6 flex flex-col">
      <h2 class="text-xl font-bold mb-10 text-gray-800 tracking-tight">
        ReservaApp
      </h2>

      <nav class="flex flex-col gap-2 flex-grow">
        <a href="/home" 
           class="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors font-medium text-sm" 
           data-link>
          Inicio
        </a>
        
        </nav>

      <div class="border-t border-gray-100 pt-4">
        <button
          id="logoutBtn"
          class="w-full text-left px-4 py-2 text-sm font-medium text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
        >
          Cerrar sesión
        </button>
      </div>
    </aside>
  `;
}