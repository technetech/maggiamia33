const fs = require('fs');
const path = require('path');

// 1. Rename files
if (fs.existsSync('index.html') && !fs.existsSync('home.html')) {
    fs.renameSync('index.html', 'home.html');
}
if (fs.existsSync('login.html')) {
    fs.renameSync('login.html', 'index.html'); // login is now index
}

// 2. Update vite.config.js
let viteConfig = fs.readFileSync('vite.config.js', 'utf8');
viteConfig = viteConfig.replace("main: resolve(__dirname, 'index.html')", "main: resolve(__dirname, 'index.html')");
viteConfig = viteConfig.replace("login: resolve(__dirname, 'login.html')", "home: resolve(__dirname, 'home.html')");
fs.writeFileSync('vite.config.js', viteConfig, 'utf8');

// 3. Update JS Logic redirects
const jsFiles = {
    'src/js/home.js': [
        { from: "window.location.href = '/login.html';", to: "window.location.href = '/';" },
        { from: "// window.location.href = '/login.html';", to: "window.location.href = '/';" },
        { from: "window.location.href = '/login.html'", to: "window.location.href = '/'" }
    ],
    'src/js/login.js': [
        { from: "window.location.href = '/index.html';", to: "window.location.href = '/home.html';" }
    ],
    'src/js/maggia.js': [
        { from: "window.location.href = '/login.html';", to: "window.location.href = '/';" }
    ],
    'src/js/biblioteca.js': [
        { from: "window.location.href = '/login.html';", to: "window.location.href = '/';" }
    ]
};

for (const [file, replacements] of Object.entries(jsFiles)) {
    if (fs.existsSync(file)) {
        let content = fs.readFileSync(file, 'utf8');
        for (const r of replacements) {
            content = content.replace(r.from, r.to);
        }
        fs.writeFileSync(file, content, 'utf8');
    }
}

// 4. Update Navigation Links & Translations in HTML
const translations = {
    // Nav Links
    'href="/index.html"': 'href="/home.html"',
    'href="/login.html"': 'href="/"',
    
    // Global & Nav Text
    '>Início<': '>Inicio<',
    '>Biblioteca<': '>Biblioteca<',
    '>Maggia<': '>Maggia<',
    '>Categorias<': '>Categorias<',
    
    // Home (home.html)
    'Magia &amp; Contos': 'Magia & Cuentos',
    'Magia & Contos': 'Magia & Cuentos',
    'Onde a imaginação se torna realidade.': 'Donde la imaginación se hace realidad.',
    'Embarque em jornadas mágicas, aprenda lições valiosas e descubra mundos novos todas as noites com': 'Embárcate en viajes mágicos, aprende lecciones valiosas y descubre nuevos mundos cada noche con',
    'Começar Jornada': 'Comenzar Viaje',
    'Crie histórias únicas usando inteligência mágica.': 'Crea historias únicas usando inteligencia mágica.',
    'Explore nossa coleção de contos encantados.': 'Explora nuestra colección de cuentos encantados.',
    'Recomendado para Você': 'Recomendado para ti',
    'Baseado nas suas leituras favoritas': 'Basado en tus lecturas favoritas',
    'Ver Todos': 'Ver Todos',
    'Mundos': 'Mundos',
    'Personagens': 'Personajes',
    'Audiolivros': 'Audiolibros',
    'Privacidade': 'Privacidad',
    'Termos de Uso': 'Términos de Uso',
    'Para Pais': 'Para Padres',
    
    // Login (index.html)
    'Onde a magia começa': 'Donde la magia comienza',
    'Entre no seu mundo de contos e descubra aventuras incríveis a cada página.': 'Entra a tu mundo de cuentos y descubre aventuras increíbles en cada página.',
    'Bem-vindo(a) de volta!': '¡Bienvenido(a) de vuelta!',
    'Escolha como deseja acessar sua biblioteca mágica.': 'Elige cómo deseas acceder a tu biblioteca mágica.',
    'Continuar com Google': 'Continuar con Google',
    'ou com e-mail': 'o con e-mail',
    'Seu e-mail': 'Tu correo',
    'Sua senha mágica': 'Tu contraseña mágica',
    'Esqueceu a senha?': '¿Olvidaste la contraseña?',
    'Entrar na Magia': 'Entrar a la Magia',
    'Ainda não tem uma conta?': '¿Aún no tienes cuenta?',
    'Criar meu Mundo': 'Crear mi Mundo',
    
    // Descubrir (descubrir.html)
    'Descubra a Magia': 'Descubre la Magia',
    'Explore novos mundos e personagens inesquecíveis.': 'Explora nuevos mundos y personajes inolvidables.',
    'Procurar contos...': 'Buscar cuentos...',
    'Novo Conto': 'Nuevo Cuento',
    'Meu Mundo': 'Mi Mundo',
    'Continue lendo...': 'Sigue leyendo...',
    'Explorar': 'Explorar',
    'Favoritos': 'Favoritos',
    'Histórico': 'Historial',
    'Desafios': 'Desafíos',
    'Perto de Mim': 'Cerca de Mí',
    'Destaque': 'Destacado',
    'O Mistério da Árvore Suspirante': 'El Misterio del Árbol Suspirante',
    'Acompanhe a pequena Luna em uma jornada mágica para descobrir por que a árvore mais antiga do bosque está tão triste ultimamente. Uma aventura sobre empatia e natureza.': 'Acompaña a la pequeña Luna en un viaje mágico para descubrir por qué el árbol más antiguo del bosque está tan triste últimamente. Una aventura sobre empatía y naturaleza.',
    '12 min de leitura': '12 min de lectura',
    'Ler Agora': 'Leer Ahora',
    'Tudo': 'Todo',
    'Criaturas': 'Criaturas',
    'Espaço': 'Espacio',
    'Natureza': 'Naturaleza',
    'Amizade': 'Amistad',
    'O Dragão das Nuvens': 'El Dragón de las Nubes',
    'Nero não cospe fogo, ele sopra nuvens de algodão doce! Uma história sobre ser diferente.': 'Nero no escupe fuego, ¡él sopla nubes de algodón de azúcar! Una historia sobre ser diferente.',
    'Aventura': 'Aventura',
    'Ler agora': 'Leer ahora',
    'Fantasia': 'Fantasía',
    'Gatos Astronautas': 'Gatos Astronautas',
    'Explorando planetas de queijo e estrelas de açúcar em uma nave espacial mágica.': 'Explorando planetas de queso y estrellas de azúcar en una nave espacial mágica.',
    
    // Biblioteca (biblioteca.html)
    'Sua Biblioteca Mágica': 'Tu Biblioteca Mágica',
    'Todos os seus contos favoritos e criações em um só lugar.': 'Todos tus cuentos favoritos y creaciones en un solo lugar.',
    'Voltar a ler': 'Volver a leer',
    'A Estrela Cadente Que Queria Dormir': 'La Estrella Fugaz Que Quería Dormir',
    'Progresso': 'Progreso',
    'Meus Contos': 'Mis Cuentos',
    'A Floresta dos Sussurros': 'El Bosque de los Susurros',
    'Criado em 12 Out': 'Creado el 12 Oct',
    'Em Andamento': 'En Progreso',
    'O Pequeno Relojoeiro das Nuvens': 'El Pequeño Relojero de las Nubes',
    'Criado em 05 Out': 'Creado el 05 Oct',
    'Finalizado': 'Finalizado'
};

const htmlFiles = ['index.html', 'home.html', 'descubrir.html', 'biblioteca.html'];

for (const file of htmlFiles) {
    if (fs.existsSync(file)) {
        let content = fs.readFileSync(file, 'utf8');
        
        // Fix any remaining /src/js/login.js to /src/js/index.js if we wanted to rename it, but we can leave login.js as is
        // We do need to make sure translations are applied.
        for (const [pt, es] of Object.entries(translations)) {
            // Using split.join to replace all occurrences
            content = content.split(pt).join(es);
        }
        
        fs.writeFileSync(file, content, 'utf8');
    }
}
console.log('Scripts and files successfully renamed and translated.');
