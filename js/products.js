// Configuración general de la tienda
const STORE_CONFIG = {
    storeName: "VaporAle Store",
    whatsappNumber: "5491123456789", // Formato internacional sin '+' ni espacios
    currency: "$",
    instagramUser: "@vaporale.oficial",
    minAge: 18,
    deliveryInfo: "Envíos a todo el país / Entregas en el día",
    adminPin: "1234" // PIN por defecto para acceder al panel de administración
};

// Categorías disponibles (100% equipos recargables e insumos)
const CATEGORIES = [
    { id: "all", name: "Todos los productos", icon: "fa-th-large" },
    { id: "pods", name: "Pods Recargables", icon: "fa-microchip" },
    { id: "mods", name: "Equipos & Mods", icon: "fa-bolt" },
    { id: "atomizadores", name: "Atomizadores", icon: "fa-burn" },
    { id: "resistencias", name: "Resistencias & Coils", icon: "fa-cog" },
    { id: "liquidos", name: "Líquidos & Sales", icon: "fa-tint" },
    { id: "baterias", name: "Baterías & Cargadores", icon: "fa-battery-full" }
];

// Catálogo inicial de equipos recargables e insumos de vapeo
const PRODUCTS = [
    {
        id: "vape-01",
        name: "Vaporesso XROS 3 Pod Kit",
        category: "pods",
        brand: "Vaporesso",
        price: 42000,
        badge: "Pod Top",
        specs: "1000mAh • Carga USB-C • Flujo regulable",
        description: "Pod recargable de alta precisión con tecnología antifugas SSS, modo Pulse constante y compatibilidad total con cartuchos XROS.",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
        inStock: true
    },
    {
        id: "vape-02",
        name: "OXVA Xlim Pro Pod System",
        category: "pods",
        brand: "OXVA",
        price: 46500,
        badge: "Recomendado",
        specs: "30W Max • 1000mAh • Pantalla OLED",
        description: "Pod recargable compacto con potencia regulable hasta 30W, control de aire lateral y recarga superior antifugas.",
        image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=600&q=80",
        inStock: true
    },
    {
        id: "vape-03",
        name: "Voopoo Drag 4 177W Box Mod Kit",
        category: "mods",
        brand: "Voopoo",
        price: 118000,
        badge: "Semi Pro",
        specs: "177W • Doble 18650 • Chip GENE.TT 2.0",
        description: "Equipo semi profesional con acabados en madera y cuero, tanque UFORCE-L y control de temperatura avanzado.",
        image: "https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=600&q=80",
        inStock: true
    },
    {
        id: "vape-04",
        name: "GeekVape Aegis Legend 2 (L200) Kit",
        category: "mods",
        brand: "GeekVape",
        price: 129000,
        badge: "Alta Potencia",
        specs: "200W • IP68 Resistente • Doble 18650",
        description: "Mod semi profesional ultra resistente al agua y golpes. Incluye atomizador Z Sub-Ohm 2021 de flujo de aire superior.",
        image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=600&q=80",
        inStock: true
    },
    {
        id: "vape-05",
        name: "GeekVape Zeus X RTA Atomizador",
        category: "atomizadores",
        brand: "GeekVape",
        price: 48000,
        badge: "RTA Dual Coil",
        specs: "4.5ml • Flujo Superior • Reparable",
        description: "Atomizador reparable RTA diseñado para máximo sabor y cero fugas. Deck sin postes compatible con single o dual coil.",
        image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80",
        inStock: true
    },
    {
        id: "vape-06",
        name: "Resistencias Vaporesso XROS (Pack x4)",
        category: "resistencias",
        brand: "Vaporesso",
        price: 16000,
        badge: "Repuesto Original",
        specs: "0.6 / 0.8 Ohm • Malla COREX • Pack x4",
        description: "Cartuchos recargables de repuesto con tecnología COREX Heating Tech para sabor puro y mayor vida útil.",
        image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80",
        inStock: true
    },
    {
        id: "vape-07",
        name: "Resistencias Voopoo PnP Mesh (Pack x5)",
        category: "resistencias",
        brand: "Voopoo",
        price: 19500,
        badge: "Sub-Ohm Coils",
        specs: "0.15 / 0.3 Ohm • 32-80W • Pack x5",
        description: "Coils de malla de alto rendimiento para equipos Drag y Argus. Gran producción de vapor y respuesta rápida.",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
        inStock: true
    },
    {
        id: "vape-08",
        name: "Nasty Juice Bad Blood 60ml (Freebase)",
        category: "liquidos",
        brand: "Nasty Juice",
        price: 15500,
        badge: "E-Liquid 60ml",
        specs: "60ml • 70VG/30PG • 3mg Nicotina",
        description: "Líquido para equipos Sub-Ohm y atomizadores. Grosella negra madura con notas dulces y toque fresco.",
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
        inStock: true
    },
    {
        id: "vape-09",
        name: "BLVK Unicorn Lychee Nic Salt 30ml",
        category: "liquidos",
        brand: "BLVK",
        price: 16800,
        badge: "Salt Nic",
        specs: "30ml • 35mg Salt Nic • Para Pods",
        description: "Sal de nicotina formulada específicamente para pods recargables. Sabor a lichi dulce con terminación fría.",
        image: "https://images.unsplash.com/photo-1514733670139-4d87a1941d55?auto=format&fit=crop&w=600&q=80",
        inStock: true
    },
    {
        id: "vape-10",
        name: "Batería Sony Murata VTC6 18650",
        category: "baterias",
        brand: "Sony / Murata",
        price: 17500,
        badge: "Original 18650",
        specs: "3000mAh • 30A Descarga • 18650",
        description: "Celda de litio de alta descarga ideal para mods regulados de una o dos baterías. Máxima autonomía y seguridad.",
        image: "https://images.unsplash.com/photo-1619725002198-6a689b72f41d?auto=format&fit=crop&w=600&q=80",
        inStock: true
    },
    {
        id: "vape-11",
        name: "Cargador Inteligente Nitecore i2 Dual",
        category: "baterias",
        brand: "Nitecore",
        price: 28000,
        badge: "Carga Segura",
        specs: "2 Bahías • 18650 / 21700 • Corte Auto",
        description: "Cargador externo inteligente con detección automática de voltaje y protección contra sobrecarga para tus baterías.",
        image: "https://images.unsplash.com/photo-1619725002198-6a689b72f41d?auto=format&fit=crop&w=600&q=80",
        inStock: true
    }
];
