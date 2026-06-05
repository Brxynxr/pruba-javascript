import { getSession } from "@/utils.js";

export default function ReservationCard(reservation, isEditing = false) {
  const { id, workspace, date, startHour, endHour, reason, status, userName } = reservation;
  const user = getSession();

  let statusColor = "bg-slate-200 text-slate-700";
  if (status === "Aprobada") statusColor = "bg-blue-100 text-blue-800";
  if (status === "Rechazada") statusColor = "bg-red-100 text-red-800";

  // MODO EDICIÓN ACTIVADO
  if (isEditing) {
    return `
      <div class="bg-white border p-4 rounded shadow-sm flex flex-col justify-between id="card-${id}"">
        <form class="edit-form space-y-2" data-id="${id}">
          <h3 class="font-bold text-sm mb-2 text-blue-600">Editando Reserva</h3>
          
          <div>
            <label class="block text-xs font-bold mb-1">Espacio:</label>
            <select name="editWorkspace" class="border p-1 text-sm rounded w-full bg-white">
              <option value="Sala A" ${workspace === "Sala A" ? "selected" : ""}>Sala A</option>
              <option value="Sala B" ${workspace === "Sala B" ? "selected" : ""}>Sala B</option>
              <option value="Oficina 101" ${workspace === "Oficina 101" ? "selected" : ""}>Oficina 101</option>
            </select>
          </div>

          <div class="grid grid-cols-3 gap-1">
            <div>
              <label class="block text-xs font-bold mb-1">Fecha:</label>
              <input type="date" name="editDate" value="${date}" class="border p-1 text-xs rounded w-full">
            </div>
            <div>
              <label class="block text-xs font-bold mb-1">Inicio:</label>
              <input type="time" name="editStart" value="${startHour}" class="border p-1 text-xs rounded w-full">
            </div>
            <div>
              <label class="block text-xs font-bold mb-1">Fin:</label>
              <input type="time" name="editEnd" value="${endHour}" class="border p-1 text-xs rounded w-full">
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold mb-1">Motivo:</label>
            <input type="text" name="editReason" value="${reason}" class="border p-1 text-sm rounded w-full">
          </div>

          <div class="mt-4 flex gap-2 border-t pt-2 justify-end">
            <button type="button" data-id="${id}" class="cancel-btn bg-slate-400 text-white text-xs px-3 py-1 rounded cursor-pointer">
              Cancelar
            </button>
            <button type="submit" class="bg-blue-600 text-white text-xs px-3 py-1 rounded cursor-pointer">
              Guardar
            </button>
          </div>
        </form>
      </div>
    `;
  }

  // MODO VISTA NORMAL
  return `
    <div class="bg-white border p-4 rounded shadow-sm flex flex-col justify-between">
      <div>
        <div class="flex justify-between items-start mb-2">
          <h3 class="font-bold text-lg">${workspace}</h3>
          <span class="text-xs font-bold px-2 py-1 rounded ${statusColor}">
            ${status}
          </span>
        </div>
        
        <p class="text-sm text-slate-600 mb-1"><strong>Usuario:</strong> ${userName}</p>
        <p class="text-sm text-slate-600 mb-1"><strong>Fecha:</strong> ${date}</p>
        <p class="text-sm text-slate-600 mb-1"><strong>Hora:</strong> ${startHour} - ${endHour}</p>
        <p class="text-sm text-slate-700 mt-2 italic">"${reason}"</p>
      </div>

      <div class="mt-4 flex gap-2 border-t pt-3 justify-between items-center">
        <div class="flex gap-1 flex-wrap">
          ${user?.role === "admin"
      ? `
              <button data-id="${id}" class="approve-btn bg-blue-600 text-white text-xs px-2 py-1 rounded cursor-pointer">
                Aprobar
              </button>
              <button data-id="${id}" class="reject-btn bg-slate-700 text-white text-xs px-2 py-1 rounded cursor-pointer">
                Rechazar
              </button>
              <button data-id="${id}" class="edit-btn bg-slate-200 text-slate-800 text-xs px-2 py-1 rounded cursor-pointer">
                Editar
              </button>
              `
      : ""
    }
        </div>
        
        <button data-id="${id}" class="delete-btn bg-red-600 text-white text-xs px-2 py-1 rounded cursor-pointer">
          Eliminar
        </button>
      </div>
    </div>
  `;
}