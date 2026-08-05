document.addEventListener('DOMContentLoaded', () => {
  let allPets = [];
  let allUsers = [];
  let currentSpecies = 'all';

  // DOM Elements
  const petsGrid = document.getElementById('petsGrid');
  const totalPetsCount = document.getElementById('totalPetsCount');
  const availablePetsCount = document.getElementById('availablePetsCount');
  const adoptedPetsCount = document.getElementById('adoptedPetsCount');
  const searchInput = document.getElementById('searchInput');
  const speciesChips = document.querySelectorAll('.filter-chip');

  // Modals
  const adoptModal = document.getElementById('adoptModal');
  const addPetModal = document.getElementById('addPetModal');
  const mockModal = document.getElementById('mockModal');

  // Buttons
  const openAddPetModalBtn = document.getElementById('openAddPetModalBtn');
  const openMockModalBtn = document.getElementById('openMockModalBtn');
  const closeAdoptModal = document.getElementById('closeAdoptModal');
  const cancelAdoptBtn = document.getElementById('cancelAdoptBtn');
  const closeAddPetModal = document.getElementById('closeAddPetModal');
  const cancelAddPetBtn = document.getElementById('cancelAddPetBtn');
  const closeMockModal = document.getElementById('closeMockModal');
  const cancelMockBtn = document.getElementById('cancelMockBtn');

  // Forms
  const adoptForm = document.getElementById('adoptForm');
  const addPetForm = document.getElementById('addPetForm');
  const mockForm = document.getElementById('mockForm');

  // Initialize Data
  init();

  async function init() {
    await fetchPets();
    await fetchUsers();
    setupEventListeners();
  }

  async function fetchPets() {
    try {
      const res = await fetch('/api/pets');
      const data = await res.json();
      if (data.status === 'success') {
        allPets = data.payload || [];
        updateStats();
        renderPets();
      }
    } catch (err) {
      showToast('Error al cargar catálogo de mascotas', 'error');
    }
  }

  async function fetchUsers() {
    try {
      const res = await fetch('/api/users');
      const data = await res.json();
      if (data.status === 'success') {
        allUsers = data.payload || [];
        populateUserDropdown();
      }
    } catch (err) {
      console.warn('No se pudieron cargar usuarios para adopción', err);
    }
  }

  function updateStats() {
    totalPetsCount.textContent = allPets.length;
    const available = allPets.filter(p => !p.adopted).length;
    availablePetsCount.textContent = available;
    adoptedPetsCount.textContent = allPets.length - available;
  }

  function renderPets() {
    const searchTerm = searchInput.value.toLowerCase().trim();

    const filtered = allPets.filter(pet => {
      const matchesSearch = pet.name.toLowerCase().includes(searchTerm) || 
                            pet.breed.toLowerCase().includes(searchTerm) ||
                            pet.specie.toLowerCase().includes(searchTerm);
      
      const matchesSpecies = currentSpecies === 'all' || 
                             (currentSpecies === 'Otros' 
                               ? !['Perro', 'Gato'].includes(pet.specie) 
                               : pet.specie === currentSpecies);

      return matchesSearch && matchesSpecies;
    });

    if (filtered.length === 0) {
      petsGrid.innerHTML = `
        <div class="loading-spinner">
          🐾 No se encontraron mascotas que coincidan con la búsqueda.
        </div>
      `;
      return;
    }

    petsGrid.innerHTML = filtered.map(pet => {
      const petId = pet.id || pet._id;
      const ownerInfo = pet.adopted && pet.owner 
        ? `<div class="pet-owner-info">Adoptado por: <strong>${pet.owner.first_name || 'Usuario'} ${pet.owner.last_name || ''}</strong></div>`
        : '';

      return `
        <div class="pet-card">
          <div class="pet-image-wrapper">
            <img src="${pet.image || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80'}" alt="${pet.name}" class="pet-image" onerror="this.src='https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80'">
            <span class="pet-badge-status ${pet.adopted ? 'adopted' : 'available'}">
              ${pet.adopted ? 'Adoptado ❤️' : 'En Adopción ✨'}
            </span>
          </div>
          <div class="pet-body">
            <h3 class="pet-name">${pet.name}</h3>
            <div class="pet-meta">
              <span>${pet.specie}</span>
              <span>${pet.breed || 'Mestizo'}</span>
              <span>${pet.age} ${pet.age === 1 ? 'año' : 'años'}</span>
            </div>
            ${ownerInfo}
            ${!pet.adopted ? `
              <button class="btn btn-primary adopt-btn" data-id="${petId}" data-name="${pet.name}">
                Adoptar 🐾
              </button>
            ` : `
              <button class="btn btn-secondary" disabled>
                Hogar Encontrado
              </button>
            `}
          </div>
        </div>
      `;
    }).join('');

    // Attach adopt click events
    document.querySelectorAll('.adopt-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.dataset.id;
        const name = e.currentTarget.dataset.name;
        openAdoptModal(id, name);
      });
    });
  }

  function populateUserDropdown() {
    const adoptUserSelect = document.getElementById('adoptUserSelect');
    if (allUsers.length === 0) {
      adoptUserSelect.innerHTML = '<option value="">No hay usuarios registrados</option>';
      return;
    }
    adoptUserSelect.innerHTML = allUsers.map(u => {
      const userId = u.id || u._id;
      return `<option value="${userId}">${u.first_name} ${u.last_name} (${u.email})</option>`;
    }).join('');
  }

  function openAdoptModal(petId, petName) {
    document.getElementById('adoptPetId').value = petId;
    document.getElementById('adoptPetName').textContent = petName;
    adoptModal.classList.add('active');
  }

  function closeModals() {
    adoptModal.classList.remove('active');
    addPetModal.classList.remove('active');
    mockModal.classList.remove('active');
  }

  function setupEventListeners() {
    // Search input
    searchInput.addEventListener('input', renderPets);

    // Filter chips
    speciesChips.forEach(chip => {
      chip.addEventListener('click', (e) => {
        speciesChips.forEach(c => c.classList.remove('active'));
        e.currentTarget.classList.add('active');
        currentSpecies = e.currentTarget.dataset.species;
        renderPets();
      });
    });

    // Open Add Pet Modal
    openAddPetModalBtn.addEventListener('click', () => {
      addPetModal.classList.add('active');
    });

    // Open Mock Modal
    openMockModalBtn.addEventListener('click', () => {
      mockModal.classList.add('active');
    });

    // Close Modals
    [closeAdoptModal, cancelAdoptBtn, closeAddPetModal, cancelAddPetBtn, closeMockModal, cancelMockBtn].forEach(btn => {
      if (btn) btn.addEventListener('click', closeModals);
    });

    // Submit Adoption Form
    adoptForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const petId = document.getElementById('adoptPetId').value;
      const userId = document.getElementById('adoptUserSelect').value;

      if (!userId) {
        showToast('Selecciona un usuario para realizar la adopción', 'error');
        return;
      }

      try {
        const res = await fetch(`/api/adoptions/${userId}/${petId}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' }
        });
        const data = await res.json();

        if (res.ok && data.status === 'success') {
          showToast('¡Adopción completada con éxito! 🎉 ❤️');
          closeModals();
          await fetchPets();
          await fetchUsers();
        } else {
          showToast(data.message || 'Error al procesar la adopción', 'error');
        }
      } catch (err) {
        showToast('Error de conexión con el servidor', 'error');
      }
    });

    // Submit Add Pet Form
    addPetForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const newPet = {
        name: document.getElementById('petName').value.trim(),
        specie: document.getElementById('petSpecie').value,
        age: parseInt(document.getElementById('petAge').value, 10),
        breed: document.getElementById('petBreed').value.trim() || 'Mestizo',
        image: document.getElementById('petImage').value.trim()
      };

      try {
        const res = await fetch('/api/pets', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            // Default token or guest fallback
            'Authorization': 'Bearer demo-token'
          },
          body: JSON.stringify(newPet)
        });
        const data = await res.json();

        if (res.ok || data.status === 'success') {
          showToast('Mascota registrada exitosamente 🐾');
          addPetForm.reset();
          closeModals();
          await fetchPets();
        } else {
          showToast(data.message || 'Error al registrar la mascota', 'error');
        }
      } catch (err) {
        showToast('Error de servidor al guardar la mascota', 'error');
      }
    });

    // Submit Mock Form
    mockForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const users = parseInt(document.getElementById('mockUsersCount').value, 10);
      const pets = parseInt(document.getElementById('mockPetsCount').value, 10);

      const submitBtn = document.getElementById('submitMockBtn');
      submitBtn.textContent = 'Generando... ⏳';
      submitBtn.disabled = true;

      try {
        const res = await fetch('/api/mocks/generateData', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ users, pets })
        });
        const data = await res.json();

        if (data.status === 'success') {
          showToast(`✨ Se generaron ${pets} mascotas y ${users} usuarios mock!`);
          closeModals();
          await fetchPets();
          await fetchUsers();
        } else {
          showToast(data.message || 'Error al generar mocks', 'error');
        }
      } catch (err) {
        showToast('Error conectando con el generador de mocks', 'error');
      } finally {
        submitBtn.textContent = 'Generar e Insertar ✨';
        submitBtn.disabled = false;
      }
    });
  }

  function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${type === 'success' ? '✅' : '⚠️'}</span> <div>${message}</div>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }
});
