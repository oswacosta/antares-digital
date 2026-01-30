// materiales.js - Sistema COMPLETO de Gestión de Materiales

// Datos de ejemplo COMPLETOS (10 materiales)
const materialesEjemplo = [
  {
    id: "MAT001",
    nombre: "Cable eléctrico 2mm",
    categoria: "Eléctrico",
    subcategoria: "Cables",
    descripcion: "Cable de cobre, 2mm, recubierto PVC",
    unidad: "metro",
    stock: 500,
    stockMinimo: 100,
    ubicacion: "Almacén A",
    proveedor: "Cables S.A.",
    precio: 0.45,
    fechaAlta: "12/11/2025",
    estado: "Activo",
    observaciones: "Uso en instalaciones básicas"
  },
  {
    id: "MAT002",
    nombre: "Tornillo M6 acero inox",
    categoria: "Ferretería",
    subcategoria: "Tornillería",
    descripcion: "Tornillo M6, acero inoxidable, cabeza hex.",
    unidad: "unidad",
    stock: 2000,
    stockMinimo: 500,
    ubicacion: "Estantería 3",
    proveedor: "Ferrosur",
    precio: 0.08,
    fechaAlta: "10/11/2025",
    estado: "Activo",
    observaciones: "Compatible con perfil aluminio"
  },
  {
    id: "MAT003",
    nombre: "Pintura acrílica blanca 5L",
    categoria: "Pintura",
    subcategoria: "Acrílica",
    descripcion: "Pintura blanca, interior, lavable",
    unidad: "bote",
    stock: 35,
    stockMinimo: 10,
    ubicacion: "Almacén B",
    proveedor: "Pinturas Iberia",
    precio: 12.50,
    fechaAlta: "05/11/2025",
    estado: "Activo",
    observaciones: "No usar en exteriores"
  },
  {
    id: "MAT004",
    nombre: "Guantes de seguridad nitrilo",
    categoria: "Seguridad",
    subcategoria: "Protección manos",
    descripcion: "Guantes talla M, resistentes a químicos",
    unidad: "par",
    stock: 150,
    stockMinimo: 50,
    ubicacion: "Estantería 1",
    proveedor: "SegurEquipos",
    precio: 1.20,
    fechaAlta: "01/11/2025",
    estado: "Activo",
    observaciones: "Reposición mensual"
  },
  {
    id: "MAT005",
    nombre: "Tubo PVC 40mm",
    categoria: "Fontanería",
    subcategoria: "Tubería",
    descripcion: "Tubo PVC presión, 40mm diámetro",
    unidad: "metro",
    stock: 300,
    stockMinimo: 50,
    ubicacion: "Almacén C",
    proveedor: "Plásticos del Sur",
    precio: 0.90,
    fechaAlta: "03/11/2025",
    estado: "Activo",
    observaciones: "Uso en redes de agua fría"
  },
  {
    id: "MAT006",
    nombre: "Lámpara LED 18W",
    categoria: "Iluminación",
    subcategoria: "LED",
    descripcion: "Lámpara LED, 18W, 6500K, rosca E27",
    unidad: "unidad",
    stock: 120,
    stockMinimo: 30,
    ubicacion: "Estantería 2",
    proveedor: "LuzTotal",
    precio: 3.75,
    fechaAlta: "08/11/2025",
    estado: "Activo",
    observaciones: "Bajo consumo energético"
  },
  {
    id: "MAT007",
    nombre: "Cemento Portland 25kg",
    categoria: "Construcción",
    subcategoria: "Material base",
    descripcion: "Cemento gris, uso general",
    unidad: "saco",
    stock: 80,
    stockMinimo: 20,
    ubicacion: "Patio exterior",
    proveedor: "Cemex",
    precio: 6.90,
    fechaAlta: "06/11/2025",
    estado: "Activo",
    observaciones: "Almacenar en lugar seco"
  },
  {
    id: "MAT008",
    nombre: "Mascarilla FFP2",
    categoria: "Seguridad",
    subcategoria: "Protección respiratoria",
    descripcion: "Mascarilla FFP2, sin válvula",
    unidad: "unidad",
    stock: 500,
    stockMinimo: 100,
    ubicacion: "Estantería 4",
    proveedor: "RespiraBien",
    precio: 0.65,
    fechaAlta: "02/11/2025",
    estado: "Activo",
    observaciones: "Uso obligatorio en almacén"
  },
  {
    id: "MAT009",
    nombre: "Papel A4 80g",
    categoria: "Oficina",
    subcategoria: "Papelería",
    descripcion: "Resma de 500 hojas, blanco, 80g",
    unidad: "resma",
    stock: 60,
    stockMinimo: 20,
    ubicacion: "Oficina central",
    proveedor: "Papelería Madrid",
    precio: 3.20,
    fechaAlta: "04/11/2025",
    estado: "Activo",
    observaciones: "Para impresoras láser"
  },
  {
    id: "MAT010",
    nombre: "Disolvente universal 1L",
    categoria: "Químicos",
    subcategoria: "Limpieza técnica",
    descripcion: "Disolvente para limpieza de herramientas",
    unidad: "litro",
    stock: 40,
    stockMinimo: 10,
    ubicacion: "Almacén químico",
    proveedor: "Quimicor",
    precio: 4.50,
    fechaAlta: "07/11/2025",
    estado: "Activo",
    observaciones: "Uso con protección adecuada"
  }
];

// Variables globales
let materialEditando = null;
let modoAdmin = false;
let filtrosActivos = {};

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
  console.log('Página de materiales cargada');
  inicializarMateriales();
  cargarMateriales();
  configurarEventListeners();
});

function inicializarMateriales() {
  if (!localStorage.getItem('materiales')) {
    localStorage.setItem('materiales', JSON.stringify(materialesEjemplo));
    console.log('Materiales de ejemplo cargados');
  }
}

function cargarMateriales() {
  const materiales = JSON.parse(localStorage.getItem('materiales')) || [];
  const cuerpoTabla = document.getElementById('cuerpoTablaMateriales');
  const totalMateriales = document.getElementById('totalMateriales');
  
  cuerpoTabla.innerHTML = '';
  totalMateriales.textContent = materiales.length;
  
  if (materiales.length === 0) {
    cuerpoTabla.innerHTML = `
      <tr>
        <td colspan="8" style="text-align: center; padding: 2rem;">
          No hay materiales en el inventario
        </td>
      </tr>
    `;
    return;
  }
  
  materiales.forEach(material => {
    const fila = crearFilaMaterial(material);
    cuerpoTabla.appendChild(fila);
  });
}

function crearFilaMaterial(material) {
  const fila = document.createElement('tr');
  const claseStock = obtenerClaseStock(material);
  
  fila.innerHTML = `
    <td>${material.id}</td>
    <td>${material.nombre}</td>
    <td>${material.categoria}</td>
    <td class="${claseStock}">${material.stock} ${material.unidad}</td>
    <td>${material.ubicacion}</td>
    <td>${material.precio}€</td>
    <td><span class="estado ${material.estado.toLowerCase()}">${material.estado}</span></td>
    <td class="acciones">
      <button class="btn-icono editar" data-id="${material.id}" title="Editar material">✏️</button>
      <button class="btn-icono eliminar" data-id="${material.id}" title="Eliminar material">🗑️</button>
    </td>
  `;
  
  return fila;
}

function obtenerClaseStock(material) {
  if (material.stock === 0) return 'sin-stock';
  if (material.stock < material.stockMinimo * 0.5) return 'stock-critico';
  if (material.stock <= material.stockMinimo) return 'stock-bajo';
  return '';
}

function configurarEventListeners() {
  // Botón Nuevo Material
  document.getElementById('btnNuevoMaterial').addEventListener('click', abrirModalNuevoMaterial);
  
  // Botón Modo Administración
  document.getElementById('btnModoAdmin').addEventListener('click', toggleModoAdmin);
  
  // Botón Buscar
  document.getElementById('btnBuscarMaterial').addEventListener('click', function() {
    const termino = document.getElementById('buscadorMateriales').value;
    if (termino) {
      buscarMateriales(termino);
    } else {
      cargarMateriales();
    }
  });
  
  // Buscar al presionar Enter
  document.getElementById('buscadorMateriales').addEventListener('keyup', function(e) {
    if (e.key === 'Enter') {
      document.getElementById('btnBuscarMaterial').click();
    }
  });
  
  // Delegación de eventos para botones de editar/eliminar
  document.getElementById('cuerpoTablaMateriales').addEventListener('click', function(e) {
    if (e.target.closest('.editar')) {
      const id = e.target.closest('.editar').dataset.id;
      editarMaterial(id);
    }
    
    if (e.target.closest('.eliminar')) {
      const id = e.target.closest('.eliminar').dataset.id;
      eliminarMaterial(id);
    }
  });

  // Formulario de material
  document.getElementById('formMaterial').addEventListener('submit', guardarMaterial);
  
  // Cerrar modal
  document.querySelector('.cerrar').addEventListener('click', cerrarModal);
  document.getElementById('btnCancelarMaterial').addEventListener('click', cerrarModal);
  
  // === NUEVOS EVENT LISTENERS PARA FASE 3 ===
  
  // Filtros avanzados
  document.getElementById('btnToggleFiltros').addEventListener('click', toggleFiltros);
  document.getElementById('btnAplicarFiltros').addEventListener('click', aplicarFiltros);
  document.getElementById('btnLimpiarFiltros').addEventListener('click', limpiarFiltros);
  
  // Filtros en tiempo real
  document.getElementById('filtroUbicacion').addEventListener('input', aplicarFiltros);
  document.getElementById('filtroProveedor').addEventListener('input', aplicarFiltros);
  document.getElementById('filtroPrecioMax').addEventListener('input', aplicarFiltros);
  
  // Generar informe (reemplaza el alert anterior)
  document.getElementById('btnGenerarInforme').addEventListener('click', abrirModalInforme);
}

// === FUNCIONALIDADES CRUD EXISTENTES ===

function abrirModalNuevoMaterial() {
  materialEditando = null;
  document.getElementById('tituloModalMaterial').textContent = 'Nuevo Material';
  document.getElementById('formMaterial').reset();
  document.getElementById('modalMaterial').style.display = 'flex';
}

function obtenerMaterialPorId(id) {
  const materiales = JSON.parse(localStorage.getItem('materiales')) || [];
  return materiales.find(m => m.id === id);
}

function editarMaterial(id) {
  const material = obtenerMaterialPorId(id);
  if (!material) return;
  
  materialEditando = material;
  
  document.getElementById('tituloModalMaterial').textContent = 'Editar Material';
  document.getElementById('nombreMaterial').value = material.nombre;
  document.getElementById('categoriaMaterial').value = material.categoria;
  document.getElementById('subcategoriaMaterial').value = material.subcategoria || '';
  document.getElementById('descripcionMaterial').value = material.descripcion || '';
  document.getElementById('unidadMaterial').value = material.unidad;
  document.getElementById('stockMaterial').value = material.stock;
  document.getElementById('stockMinimoMaterial').value = material.stockMinimo;
  document.getElementById('ubicacionMaterial').value = material.ubicacion;
  document.getElementById('proveedorMaterial').value = material.proveedor || '';
  document.getElementById('precioMaterial').value = material.precio;
  document.getElementById('observacionesMaterial').value = material.observaciones || '';
  
  document.getElementById('modalMaterial').style.display = 'flex';
}

function guardarMaterial(e) {
  e.preventDefault();
  
  const materialData = {
    nombre: document.getElementById('nombreMaterial').value,
    categoria: document.getElementById('categoriaMaterial').value,
    subcategoria: document.getElementById('subcategoriaMaterial').value,
    descripcion: document.getElementById('descripcionMaterial').value,
    unidad: document.getElementById('unidadMaterial').value,
    stock: parseInt(document.getElementById('stockMaterial').value),
    stockMinimo: parseInt(document.getElementById('stockMinimoMaterial').value),
    ubicacion: document.getElementById('ubicacionMaterial').value,
    proveedor: document.getElementById('proveedorMaterial').value,
    precio: parseFloat(document.getElementById('precioMaterial').value),
    observaciones: document.getElementById('observacionesMaterial').value,
    fechaAlta: new Date().toLocaleDateString('es-ES'),
    estado: 'Activo'
  };
  
  let materiales = JSON.parse(localStorage.getItem('materiales')) || [];
  
  if (materialEditando) {
    // UPDATE
    const index = materiales.findIndex(m => m.id === materialEditando.id);
    if (index !== -1) {
      materiales[index] = { ...materialEditando, ...materialData };
    }
  } else {
    // CREATE
    const nuevoId = 'MAT' + String(materiales.length + 1).padStart(3, '0');
    materialData.id = nuevoId;
    materiales.push(materialData);
  }
  
  localStorage.setItem('materiales', JSON.stringify(materiales));
  cerrarModal();
  cargarMateriales();
  
  alert(materialEditando ? 'Material actualizado correctamente' : 'Material creado correctamente');
}

function eliminarMaterial(id) {
  const material = obtenerMaterialPorId(id);
  if (!material) return;
  
  if (confirm(`¿Estás seguro de que quieres eliminar el material "${material.nombre}"?`)) {
    const materiales = JSON.parse(localStorage.getItem('materiales')) || [];
    const materialesActualizados = materiales.filter(m => m.id !== id);
    
    localStorage.setItem('materiales', JSON.stringify(materialesActualizados));
    cargarMateriales();
    alert(`Material "${material.nombre}" eliminado correctamente`);
  }
}

function toggleModoAdmin() {
  modoAdmin = !modoAdmin;
  const btn = document.getElementById('btnModoAdmin');
  const columnasAcciones = document.querySelectorAll('.acciones');
  
  if (modoAdmin) {
    btn.textContent = '👤 Modo Usuario';
    btn.style.background = '#0077ff';
    columnasAcciones.forEach(columna => {
      columna.style.display = 'table-cell';
    });
  } else {
    btn.textContent = '⚙️ Modo Administración';
    btn.style.background = '';
    columnasAcciones.forEach(columna => {
      columna.style.display = 'none';
    });
  }
}

function cerrarModal() {
  document.getElementById('modalMaterial').style.display = 'none';
  materialEditando = null;
}

// === BÚSQUEDA BÁSICA ===

function buscarMateriales(termino) {
  const materiales = JSON.parse(localStorage.getItem('materiales')) || [];
  const terminoLower = termino.toLowerCase();
  
  const materialesFiltrados = materiales.filter(material => 
    material.nombre.toLowerCase().includes(terminoLower) ||
    material.categoria.toLowerCase().includes(terminoLower) ||
    material.descripcion.toLowerCase().includes(terminoLower) ||
    material.ubicacion.toLowerCase().includes(terminoLower)
  );
  
  mostrarMaterialesFiltrados(materialesFiltrados);
}

function mostrarMaterialesFiltrados(materiales) {
  const cuerpoTabla = document.getElementById('cuerpoTablaMateriales');
  const totalMateriales = document.getElementById('totalMateriales');
  
  cuerpoTabla.innerHTML = '';
  totalMateriales.textContent = `${materiales.length} materiales encontrados`;
  
  if (materiales.length === 0) {
    cuerpoTabla.innerHTML = `
      <tr>
        <td colspan="8" style="text-align: center; padding: 2rem;">
          No se encontraron materiales que coincidan con la búsqueda
        </td>
      </tr>
    `;
    return;
  }
  
  materiales.forEach(material => {
    const fila = crearFilaMaterial(material);
    cuerpoTabla.appendChild(fila);
  });
}

// === FUNCIONALIDAD DE FILTROS AVANZADOS (FASE 3) ===

function toggleFiltros() {
  const filtrosContenido = document.getElementById('filtrosContenido');
  const btnToggle = document.getElementById('btnToggleFiltros');
  
  if (filtrosContenido.style.display === 'none') {
    filtrosContenido.style.display = 'block';
    btnToggle.textContent = 'Ocultar Filtros';
  } else {
    filtrosContenido.style.display = 'none';
    btnToggle.textContent = 'Mostrar Filtros';
  }
}

function aplicarFiltros() {
  const categoria = document.getElementById('filtroCategoria').value;
  const stock = document.getElementById('filtroStock').value;
  const ubicacion = document.getElementById('filtroUbicacion').value.toLowerCase();
  const proveedor = document.getElementById('filtroProveedor').value.toLowerCase();
  const precioMax = document.getElementById('filtroPrecioMax').value;
  
  filtrosActivos = { categoria, stock, ubicacion, proveedor, precioMax };
  
  const materiales = JSON.parse(localStorage.getItem('materiales')) || [];
  const materialesFiltrados = materiales.filter(material => {
    // Filtro por categoría
    if (categoria && material.categoria !== categoria) return false;
    
    // Filtro por estado de stock
    if (stock) {
      switch (stock) {
        case 'bajo':
          if (material.stock > material.stockMinimo || material.stock === 0) return false;
          break;
        case 'critico':
          if (material.stock >= material.stockMinimo * 0.5) return false;
          break;
        case 'normal':
          if (material.stock <= material.stockMinimo) return false;
          break;
        case 'sin-stock':
          if (material.stock > 0) return false;
          break;
      }
    }
    
    // Filtro por ubicación
    if (ubicacion && !material.ubicacion.toLowerCase().includes(ubicacion)) return false;
    
    // Filtro por proveedor
    if (proveedor && !material.proveedor.toLowerCase().includes(proveedor)) return false;
    
    // Filtro por precio máximo
    if (precioMax && material.precio > parseFloat(precioMax)) return false;
    
    return true;
  });
  
  mostrarMaterialesFiltrados(materialesFiltrados);
  actualizarContadorFiltros(materialesFiltrados.length);
}

function limpiarFiltros() {
  document.getElementById('filtroCategoria').value = '';
  document.getElementById('filtroStock').value = '';
  document.getElementById('filtroUbicacion').value = '';
  document.getElementById('filtroProveedor').value = '';
  document.getElementById('filtroPrecioMax').value = '';
  
  filtrosActivos = {};
  cargarMateriales();
  document.getElementById('contadorFiltros').textContent = '';
}

function actualizarContadorFiltros(cantidad) {
  const contador = document.getElementById('contadorFiltros');
  const total = JSON.parse(localStorage.getItem('materiales')).length;
  contador.textContent = `${cantidad} de ${total} materiales`;
}

// === GENERACIÓN DE INFORMES PDF (FASE 3) ===

function abrirModalInforme() {
  // Crear modal dinámico para selección de informe
  const modalHTML = `
    <div id="modalInforme" class="modal">
      <div class="modal-contenido modal-informe">
        <span class="cerrar-informe">&times;</span>
        <h3>📊 Generar Informe PDF</h3>
        <p>Selecciona el tipo de informe que deseas generar:</p>
        
        <div class="opciones-informe">
          <div class="opcion-informe" data-tipo="inventario-completo">
            <div class="icono-informe">📋</div>
            <div class="detalle-informe">
              <h5>Inventario Completo</h5>
              <p>Lista completa de todos los materiales en stock</p>
            </div>
          </div>
          
          <div class="opcion-informe" data-tipo="stock-bajo">
            <div class="icono-informe">⚠️</div>
            <div class="detalle-informe">
              <h5>Stock Bajo y Crítico</h5>
              <p>Materiales que necesitan reposición urgente</p>
            </div>
          </div>
          
          <div class="opcion-informe" data-tipo="por-categoria">
            <div class="icono-informe">📁</div>
            <div class="detalle-informe">
              <h5>Por Categoría</h5>
              <p>Informe organizado por categorías de materiales</p>
            </div>
          </div>
        </div>
        
        <div class="form-acciones">
          <button class="btn secundario" id="btnCancelarInforme">Cancelar</button>
          <button class="btn" id="btnGenerarPDF">Generar PDF</button>
        </div>
      </div>
    </div>
  `;
  
  // Insertar modal en el DOM
  document.body.insertAdjacentHTML('beforeend', modalHTML);
  
  // Configurar event listeners del modal
  const modalInforme = document.getElementById('modalInforme');
  let tipoInformeSeleccionado = 'inventario-completo';
  
  // Selección de tipo de informe
  document.querySelectorAll('.opcion-informe').forEach(opcion => {
    opcion.addEventListener('click', function() {
      document.querySelectorAll('.opcion-informe').forEach(o => o.classList.remove('activo'));
      this.classList.add('activo');
      tipoInformeSeleccionado = this.dataset.tipo;
    });
  });
  
  // Seleccionar primera opción por defecto
  document.querySelector('.opcion-informe').classList.add('activo');
  
  // Generar PDF
  document.getElementById('btnGenerarPDF').addEventListener('click', function() {
    generarInformePDF(tipoInformeSeleccionado);
    modalInforme.remove();
  });
  
  // Cerrar modal
  document.querySelector('.cerrar-informe').addEventListener('click', function() {
    modalInforme.remove();
  });
  
  document.getElementById('btnCancelarInforme').addEventListener('click', function() {
    modalInforme.remove();
  });
  
  modalInforme.style.display = 'flex';
}

function generarInformePDF(tipo) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  const materiales = JSON.parse(localStorage.getItem('materiales')) || [];
  
  let materialesFiltrados = [];
  let titulo = '';
  
  // Filtrar materiales según el tipo de informe
  switch (tipo) {
    case 'inventario-completo':
      materialesFiltrados = materiales;
      titulo = 'INVENTARIO COMPLETO';
      break;
      
    case 'stock-bajo':
      materialesFiltrados = materiales.filter(m => m.stock <= m.stockMinimo);
      titulo = 'STOCK BAJO Y CRÍTICO';
      break;
      
    case 'por-categoria':
      // Agrupar por categoría
      const materialesPorCategoria = {};
      materiales.forEach(material => {
        if (!materialesPorCategoria[material.categoria]) {
          materialesPorCategoria[material.categoria] = [];
        }
        materialesPorCategoria[material.categoria].push(material);
      });
      generarInformePorCategoria(materialesPorCategoria);
      return;
  }
  
  // Configuración del documento
  doc.setFontSize(16);
  doc.setTextColor(0, 0, 0);
  doc.text(titulo, 105, 20, { align: 'center' });
  
  // Información de la empresa
  doc.setFontSize(10);
  doc.text('Antares Digital', 20, 35);
  doc.text('Sistema de Gestión de Materiales', 20, 41);
  doc.text(`Fecha: ${new Date().toLocaleDateString('es-ES')}`, 20, 47);
  doc.text(`Total materiales: ${materialesFiltrados.length}`, 20, 53);
  
  // Línea separadora
  doc.setDrawColor(0, 0, 0);
  doc.line(20, 60, 190, 60);
  
  // Cabecera de la tabla
  let yPosition = 70;
  doc.setFontSize(12);
  doc.text('INVENTARIO DE MATERIALES', 20, yPosition);
  
  yPosition += 10;
  
  // Tabla de materiales
  doc.setFontSize(8);
  
  // Cabecera de tabla
  doc.setFillColor(240, 240, 240);
  doc.rect(20, yPosition, 170, 6, 'F');
  doc.text('ID', 22, yPosition + 4);
  doc.text('NOMBRE', 35, yPosition + 4);
  doc.text('CATEG', 90, yPosition + 4);
  doc.text('STOCK', 110, yPosition + 4);
  doc.text('UBICACIÓN', 130, yPosition + 4);
  doc.text('PRECIO', 160, yPosition + 4);
  doc.text('ESTADO', 175, yPosition + 4);
  
  yPosition += 10;
  
  // Filas de materiales
  materialesFiltrados.forEach(material => {
    if (yPosition > 270) {
      doc.addPage();
      yPosition = 20;
    }
    
    const stockText = `${material.stock} ${material.unidad}`;
    const estadoStock = material.stock <= material.stockMinimo ? 'BAJO' : 'OK';
    
    doc.text(material.id, 22, yPosition);
    doc.text(material.nombre.substring(0, 30), 35, yPosition);
    doc.text(material.categoria.substring(0, 10), 90, yPosition);
    doc.text(stockText, 110, yPosition);
    doc.text(material.ubicacion.substring(0, 15), 130, yPosition);
    doc.text(`${material.precio}€`, 160, yPosition);
    doc.text(estadoStock, 175, yPosition);
    
    yPosition += 6;
  });
  
  // Pie de página
  yPosition += 10;
  doc.setFontSize(10);
  doc.text('Sistema de Gestión de Materiales - Antares Digital', 105, yPosition, { align: 'center' });
  
  // Guardar PDF
  const fecha = new Date().toISOString().split('T')[0];
  doc.save(`informe_${tipo}_${fecha}.pdf`);
}

function generarInformePorCategoria(materialesPorCategoria) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  
  let yPosition = 20;
  
  doc.setFontSize(16);
  doc.text('INFORME POR CATEGORÍAS', 105, yPosition, { align: 'center' });
  yPosition += 15;
  
  doc.setFontSize(10);
  doc.text('Antares Digital - Sistema de Gestión de Materiales', 105, yPosition, { align: 'center' });
  doc.text(`Fecha: ${new Date().toLocaleDateString('es-ES')}`, 105, yPosition + 5, { align: 'center' });
  
  yPosition += 15;
  
  // Por cada categoría
  Object.keys(materialesPorCategoria).forEach(categoria => {
    const materiales = materialesPorCategoria[categoria];
    
    if (yPosition > 250) {
      doc.addPage();
      yPosition = 20;
    }
    
    // Título de categoría
    doc.setFontSize(12);
    doc.setFillColor(240, 240, 240);
    doc.rect(20, yPosition, 170, 6, 'F');
    doc.text(`CATEGORÍA: ${categoria} (${materiales.length} materiales)`, 22, yPosition + 4);
    yPosition += 10;
    
    // Cabecera de tabla
    doc.setFontSize(8);
    doc.rect(20, yPosition, 170, 6, 'F');
    doc.text('ID', 22, yPosition + 4);
    doc.text('NOMBRE', 40, yPosition + 4);
    doc.text('STOCK', 100, yPosition + 4);
    doc.text('PRECIO', 130, yPosition + 4);
    doc.text('PROVEEDOR', 150, yPosition + 4);
    yPosition += 8;
    
    // Materiales de la categoría
    materiales.forEach(material => {
      if (yPosition > 270) {
        doc.addPage();
        yPosition = 20;
      }
      
      doc.text(material.id, 22, yPosition);
      doc.text(material.nombre.substring(0, 35), 40, yPosition);
      doc.text(`${material.stock} ${material.unidad}`, 100, yPosition);
      doc.text(`${material.precio}€`, 130, yPosition);
      doc.text(material.proveedor.substring(0, 20), 150, yPosition);
      
      yPosition += 5;
    });
    
    yPosition += 10;
  });
  
  const fecha = new Date().toISOString().split('T')[0];
  doc.save(`informe_categorias_${fecha}.pdf`);
}