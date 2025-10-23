// Estructura de Ubigeo: Departamento -> Provincias -> Distritos
const ubigeo = {
    "Amazonas": {
        "Chachapoyas": ["Chachapoyas", "Asunción", "Balsas", "Cheto", "Leimebamba"],
        "Bagua": ["Bagua", "Aramango", "Copallín", "El Parco", "Imaza"],
        "Bongará": ["Jumbilla", "Corosha", "Cuispes", "Recta", "Yambrasbamba"]
    },
    "Áncash": {
        "Huaraz": ["Huaraz", "Independencia", "Cochabamba", "Jangas", "La Libertad"],
        "Carhuaz": ["Carhuaz", "Acopampa", "Amashca", "Anta"],
        "Santa": ["Chimbote", "Coishco", "Moro", "Nepeña", "Nuevo Chimbote"]
    },
    "Apurímac": {
        "Abancay": ["Abancay", "Chacoche", "Circa", "Curahuasi"],
        "Andahuaylas": ["Andahuaylas", "Andarapa", "Chiara", "Huancaray"],
        "Aymaraes": ["Chalhuanca", "Capaya", "Caraybamba", "Colcabamba"]
    },
    "Arequipa": {
        "Arequipa": ["Arequipa", "Cayma", "Cerro Colorado", "Jacobo Hunter"],
        "Camana": ["Camana", "José María Quimper", "Nicolás de Piérola"],
        "Islay": ["Mollendo", "Cocachacra", "Dean Valdivia", "Punta de Bombón"]
    },
    "Ayacucho": {
        "Huamanga": ["Ayacucho", "Acocro", "Carmen Alto", "Chiara"],
        "Huanta": ["Huanta", "Ayahuanco", "Huamanguilla", "Iguain"],
        "La Mar": ["San Miguel", "Anchihuay", "Anco", "Chungui"]
    },
    "Cajamarca": {
        "Cajamarca": ["Cajamarca", "Asunción", "Chetilla", "Cospán"],
        "Cutervo": ["Cutervo", "Callayuc", "Choros", "La Ramada"],
        "Jaén": ["Jaén", "Bellavista", "Colasay", "Pomahuaca"]
    },
    "Callao": {
        "Callao": ["Callao", "Bellavista", "Carmen de la Legua", "La Perla", "La Punta"]
    },
    "Cusco": {
        "Cusco": ["Cusco", "San Jerónimo", "San Sebastián", "Santiago"],
        "La Convención": ["Quillabamba", "Echarate", "Maranura", "Santa Teresa"],
        "Urubamba": ["Urubamba", "Chinchero", "Ollantaytambo", "Yucay"]
    },
    "Huancavelica": {
        "Huancavelica": ["Huancavelica", "Acobambilla", "Cuenca", "Huando"],
        "Tayacaja": ["Pampas", "Acostambo", "Colcabamba", "Huaribamba"]
    },
    "Huánuco": {
        "Huánuco": ["Huánuco", "Amarilis", "Chinchao", "Pillco Marca"],
        "Leoncio Prado": ["Tingo María", "Daniel Alomía Robles", "Rupa-Rupa"]
    },
    "Ica": {
        "Ica": ["Ica", "La Tinguiña", "Los Aquijes", "Pachacútec"],
        "Nazca": ["Nazca", "Changuillo", "El Ingenio", "Vista Alegre"],
        "Pisco": ["Pisco", "Huancano", "Paracas", "San Andrés"]
    },
    "Junín": {
        "Huancayo": ["Huancayo", "Chilca", "El Tambo", "Pilcomayo"],
        "Tarma": ["Tarma", "Acobamba", "Huaricolca", "La Unión"],
        "Chanchamayo": ["La Merced", "Perené", "Pichanaki", "San Luis de Shuaro"]
    },
    "La Libertad": {
        "Trujillo": ["Trujillo", "El Porvenir", "Florencia de Mora", "La Esperanza"],
        "Ascope": ["Ascope", "Casa Grande", "Chicama", "Paiján"],
        "Otuzco": ["Otuzco", "Agallpampa", "Charat", "La Cuesta"]
    },
    "Lambayeque": {
        "Chiclayo": ["Chiclayo", "José Leonardo Ortiz", "La Victoria", "Pimentel"],
        "Lambayeque": ["Lambayeque", "Mochumí", "Mórrope", "Pacora"],
        "Ferreñafe": ["Ferreñafe", "Cañaris", "Incahuasi", "Pítipo"]
    },
    "Lima": {
        "Lima": ["Cercado de Lima", "Ate", "Breña", "Comas", "Jesús María", "Miraflores", "San Isidro", "San Juan de Lurigancho"],
        "Barranca": ["Barranca", "Paramonga", "Pativilca", "Supe"],
        "Huaral": ["Huaral", "Atavillos Alto", "Atavillos Bajo", "Aucallama"],
        "Cañete": ["San Vicente", "Asia", "Calango", "Mala"]
    },
    "Loreto": {
        "Maynas": ["Iquitos", "Alto Nanay", "Fernando Lores", "Punchana"],
        "Alto Amazonas": ["Yurimaguas", "Balsapuerto", "Lagunas"],
        "Requena": ["Requena", "Jenaro Herrera", "Saquena"]
    },
    "Madre de Dios": {
        "Tambopata": ["Puerto Maldonado", "Inambari", "Las Piedras", "Laberinto"],
        "Tahuamanu": ["Iñapari", "Iberia", "Tahuamanu"]
    },
    "Moquegua": {
        "Mariscal Nieto": ["Moquegua", "Carumas", "Samegua", "Torata"],
        "Ilo": ["Ilo", "El Algarrobal", "Pacocha"]
    },
    "Pasco": {
        "Pasco": ["Cerro de Pasco", "Huachón", "Huariaca"],
        "Oxapampa": ["Oxapampa", "Chontabamba", "Huancabamba"]
    },
    "Piura": {
        "Piura": ["Piura", "Castilla", "Catacaos", "La Arena"],
        "Sullana": ["Sullana", "Bellavista", "Ignacio Escudero"],
        "Talara": ["Pariñas", "El Alto", "La Brea", "Los Órganos"]
    },
    "Puno": {
        "Puno": ["Puno", "Acora", "Chucuito", "Platería"],
        "San Román": ["Juliaca", "Cabana", "Caracoto"],
        "El Collao": ["Ilave", "Capazo", "Conduriri"]
    },
    "San Martín": {
        "Moyobamba": ["Moyobamba", "Calzada", "Habana", "Soritor"],
        "Tarapoto": ["Tarapoto", "Cacatachi", "La Banda de Shilcayo"],
        "Bellavista": ["Bellavista", "San Pablo", "San Rafael"]
    },
    "Tacna": {
        "Tacna": ["Tacna", "Alto de la Alianza", "Ciudad Nueva", "Pocollay"],
        "Jorge Basadre": ["Locumba", "Ilabaya", "Ite"]
    },
    "Tumbes": {
        "Tumbes": ["Tumbes", "Corrales", "La Cruz"],
        "Contralmirante Villar": ["Zorritos", "Canoas de Punta Sal"]
    },
    "Ucayali": {
        "Coronel Portillo": ["Pucallpa", "Callería", "Manantay", "Yarinacocha"],
        "Padre Abad": ["Aguaytía", "Irazola", "Curimaná"]
    }
};

// Referencias a los selectores
const departamentoSelect = document.getElementById('departamento');
const provinciaSelect = document.getElementById('provincia');
const distritoSelect = document.getElementById('distrito');

// Cambio de departamento
departamentoSelect.addEventListener('change', () => {
    const departamento = departamentoSelect.value;
    provinciaSelect.innerHTML = '<option value="">Seleccione</option>';
    distritoSelect.innerHTML = '<option value="">Seleccione</option>';

    if (departamento && ubigeo[departamento]) {
        Object.keys(ubigeo[departamento]).forEach(prov => {
            const option = document.createElement('option');
            option.value = prov;
            option.textContent = prov;
            provinciaSelect.appendChild(option);
        });
    }
});

// Cambio de provincia
provinciaSelect.addEventListener('change', () => {
    const departamento = departamentoSelect.value;
    const provincia = provinciaSelect.value;
    distritoSelect.innerHTML = '<option value="">Seleccione</option>';

    if (departamento && provincia && ubigeo[departamento][provincia]) {
        ubigeo[departamento][provincia].forEach(dist => {
            const option = document.createElement('option');
            option.value = dist;
            option.textContent = dist;
            distritoSelect.appendChild(option);
        });
    }
});


// === SUBIDA DE FOTOGRAFÍAS DESDE EL DISPOSITIVO ===
function mostrarFoto(event, index) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = document.getElementById(`preview${index}`);
            img.src = e.target.result;
            img.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
}

// Limita las casillas numéricas a un solo dígito
document.querySelectorAll('.num-celda').forEach(input => {
  input.addEventListener('input', () => {
    if (input.value.length > 1) {
      input.value = input.value.slice(0, 1);
    }
  });
});


