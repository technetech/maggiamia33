const fs = require('fs');

const translations = {
    'Minha Biblioteca': 'Mi Biblioteca',
    'Onde todas as suas aventuras mágicas são guardadas com carinho.': 'Donde todas tus aventuras mágicas se guardan con cariño.',
    'Procurar uma história...': 'Buscar una historia...',
    '>Lendo<': '>Leyendo<',
    'Crie sua própria aventura mágica hoje mesmo!': '¡Crea tu propia aventura mágica hoy mismo!',
    'O Mistério do Bosque Dourado': 'El Misterio del Bosque Dorado',
    'Embarque com o coelho Bento em uma jornada para encontrar as luzes perdidas da floresta.': 'Embárcate con el conejo Bento en un viaje para encontrar las luces perdidas del bosque.',
    'Concluído': 'Completado',
    'Continuar Lendo': 'Continuar Leyendo',
    'Pingo é um pequeno dragão que tem medo de fogo, mas adora soprar bolhas de sabão mágicas.': 'Pingo es un pequeño dragón que tiene miedo al fuego, pero le encanta soplar burbujas de jabón mágicas.',
    'A Biblioteca que Voava': 'La Biblioteca que Volaba',
    'O Corvo Que Colecionava Cores': 'El Cuervo Que Coleccionaba Colores',
    'Uma fábula sobre como um pássaro preto ajudou a pintar o arco-íris mais brilhante do mundo.': 'Una fábula sobre cómo un pájaro negro ayudó a pintar el arcoíris más brillante del mundo.',
    'Ler Novamente': 'Leer Nuevamente',
    'Meu Mundo': 'Mi Mundo',
    'lang="pt-br"': 'lang="es"'
};

const file = 'biblioteca.html';

if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    for (const [pt, es] of Object.entries(translations)) {
        content = content.split(pt).join(es);
    }
    fs.writeFileSync(file, content, 'utf8');
    console.log('biblioteca.html completely translated to Spanish.');
}
