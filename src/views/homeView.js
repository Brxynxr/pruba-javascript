import Sidebar from "@/components/Sidebar.js";
import { getSession } from "@/utils.js";
import { homeController } from "@/controllers/home.controller.js";

export default function homeView() {
  const user = getSession();

  setTimeout(() => {
    homeController();
  });

  return `
    <div class="flex">

      ${Sidebar()}

      <main class="flex-1 p bg-slate-100 min-h-screen">

        <div class="">
          <h1 class="text-sm font-bold">
            Bienvenido ${user?.name}
          </h1>
          <p class="text-orange-900">
            Rol: ${user?.role}
          </p>
        </div>

        ${user?.role === "admin"
          ? `
              <section class="bg-white p-5 rounded-lg shadow mb-6">
                <h2 class="font-bold text-xl mb-2">
                  Panel Administrador
                </h2>
                <p>
                  Puedes visualizar todas las reservas.
                </p>
                <button class="mt-3 bg-blue-600 text-white px-4 py-2 rounded">
                  Gestionar Reservas
                </button>
              </section>
            `
          : `
              <section class="bg-white p-5 rounded-lg shadow mb-6">
                <h2 class="font-bold text-xl mb-4">
                  Panel Usuario - Nueva Reserva
                </h2>
                
                <form id="booking-form" class="space-y-3">
                  <div>
                    <label class="block text-xs font-bold mb-1">Espacio:</label>
                    <select name="workspace" required class="border p-2 rounded w-full bg-white">
                      <option value="" disabled selected>Selecciona un espacio</option>
                      <option value="Sala A">Sala A</option>
                      <option value="Sala B">Sala B</option>
                      <option value="Oficina 101">Oficina 101</option>
                    </select>
                  </div>

                  <div class="grid grid-cols-3 gap-2">
                    <div>
                      <label class="block text-xs font-bold mb-1">Fecha:</label>
                      <input type="date" name="date" required class="border p-2 rounded w-full">
                    </div>
                    <div>
                      <label class="block text-xs font-bold mb-1">Inicio:</label>
                      <input type="time" name="startHour" required class="border p-2 rounded w-full">
                    </div>
                    <div>
                      <label class="block text-xs font-bold mb-1">Fin:</label>
                      <input type="time" name="endHour" required class="border p-2 rounded w-full">
                    </div>
                  </div>

                  <div>
                    <label class="block text-xs font-bold mb-1">Motivo:</label>
                    <input type="text" name="reason" placeholder="Ej. Daily Meeting" required class="border p-2 rounded w-full">
                  </div>

                  <button type="submit" class="mt-2 bg-green-600 text-white px-4 py-2 rounded w-full md:w-auto cursor-pointer">
                    Confirmar Reserva
                  </button>
                </form>
              </section>
            `
        }

        <section class="bg-white p-5 rounded-lg shadow">
          <div class="flex justify-between items-center mb-4">
            <h2 class="font-bold text-xl">Reservas</h2>
            <span class="text-sm text-slate-500">
              ${user?.role === "admin" ? "Mostrando todas las reservas" : "Mostrando únicamente tus reservas"}
            </span>
          </div>

          <div id="reservationsContainer" class="grid gap-4 md:grid-cols-2">
            <div class="w-full text-center py-8 col-span-2">
              <p class="text-emerald-800">Cargando reservas ...</p>
            </div>
          </div>
        </section>

      </main>

    </div>
  `;
}