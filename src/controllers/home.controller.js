import ReservationCard from "@/components/ReservationCard.js";
import { getReservations, createReservation, deleteReservation, updateReservation } from "@/services/reservation.service.js";
import { getSession } from "@/utils.js";

let reservations = [];
let editingId = null; // Guarda el ID de la reserva que se está editando

export const homeController = async () => {
  const container = document.querySelector("#reservationsContainer");
  const user = getSession();

  if (!container || !user) return;

  try {
    reservations = await getReservations();
  } catch (error) {
    console.error("Error al cargar reservas:", error);
  }

  const renderList = () => {
    const filtered = user.role === "admin" 
      ? reservations 
      : reservations.filter(r => String(r.userId) === String(user.id));

    container.innerHTML = filtered?.length
      ? filtered.map(r => {
          // Si el ID coincide, se renderiza la tarjeta en modo formulario
          const isEditing = String(r.id) === String(editingId);
          return ReservationCard(r, isEditing);
        }).join("")
      : `<p class="text-center col-span-2 py-10 text-slate-400">No hay reservas registradas.</p>`;
  };

  // Botón gestionar del Admin
  const manageBtn = document.querySelector("#manage-btn");
  if (manageBtn) {
    manageBtn.addEventListener("click", () => {
      document.querySelector("#reservationsSection")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  // Crear reservas
  const form = document.querySelector("#booking-form");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const newRes = {
        id: String(Date.now()),
        userId: user.id,
        userName: user.name,
        workspace: form.workspace.value,
        date: form.date.value,
        startHour: form.startHour.value,
        endHour: form.endHour.value,
        reason: form.reason.value,
        status: "Pendiente"
      };

      try {
        const saved = await createReservation(newRes);
        reservations.push(saved);
        renderList();
        form.reset();
      } catch (error) {
        alert("Error al guardar la reserva.");
      }
    });
  }

  // Evento contenedor
  container.addEventListener("click", async (e) => {
    const id = e.target.dataset.id;
    if (!id) return;

    // 1. ELIMINAR
    if (e.target.classList.contains("delete-btn")) {
      if (confirm("¿Deseas eliminar esta reserva?")) {
        try {
          await deleteReservation(id);
          reservations = reservations.filter(r => String(r.id) !== String(id));
          renderList();
        } catch (error) {
          alert("Error al eliminar.");
        }
      }
    }

    // 2. APROBAR
    if (e.target.classList.contains("approve-btn")) {
      try {
        const updated = await updateReservation(id, { status: "Aprobada" });
        const index = reservations.findIndex(r => String(r.id) === String(id));
        if (index !== -1) {
          reservations[index] = updated;
          renderList();
        }
      } catch (error) {
        alert("Error al aprobar.");
      }
    }

    // 3. RECHAZAR
    if (e.target.classList.contains("reject-btn")) {
      try {
        const updated = await updateReservation(id, { status: "Rechazada" });
        const index = reservations.findIndex(r => String(r.id) === String(id));
        if (index !== -1) {
          reservations[index] = updated;
          renderList();
        }
      } catch (error) {
        alert("Error al rechazar.");
      }
    }

    // 4. ACTIVAR MODO EDICIÓN
    if (e.target.classList.contains("edit-btn")) {
      editingId = id;
      renderList();
    }

    // 5. CANCELAR EDICIÓN
    if (e.target.classList.contains("cancel-btn")) {
      editingId = null;
      renderList();
    }
  });

  // Capturar el envío del formulario interno de edición 
  container.addEventListener("submit", async (e) => {
    if (e.target.classList.contains("edit-form")) {
      e.preventDefault();
      const id = e.target.dataset.id;
      const formEdit = e.target;

      const updatedFields = {
        workspace: formEdit.editWorkspace.value,
        date: formEdit.editDate.value,
        startHour: formEdit.editStart.value,
        endHour: formEdit.editEnd.value,
        reason: formEdit.editReason.value
      };

      try {
        const updated = await updateReservation(id, updatedFields);
        const index = reservations.findIndex(r => String(r.id) === String(id));
        if (index !== -1) {
          reservations[index] = updated;
        }
        editingId = null; // Cerramos el formulario de edición
        renderList();
      } catch (error) {
        alert("Error al actualizar los datos de la reserva.");
      }
    }
  });

  renderList();
};