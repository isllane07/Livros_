import React from "react";
import {
  SafeAreaView,
  FlatList,
  Text,
  View,
  StyleSheet,
  Image,
  TouchableOpacity
} from "react-native";

const livros = [
{
id:"1",
titulo:"O massacre da familia Hope",
autor:"Riley Sager",
ano:2024,
genero:"Thriller psicológico",
status:"lido",
poster:"https://m.media-amazon.com/images/I/815bfY-u6-L.jpg",
sinopse:"Uma história de suspense e terror psicológico sobre uma família envolta em segredos."
},

{
id:"2",
titulo:"Jantar secreto",
autor:"Raphael Montes",
ano:2016,
genero:"Suspense",
status:"lido",
poster:"https://m.media-amazon.com/images/I/71AeB1+8dZL._AC_UF1000,1000_QL80_.jpg",
sinopse:"Um jantar entre amigos se transforma em uma trama cheia de segredos sombrios."
},

{
id:"3",
titulo:"Suicidas",
autor:"Raphael Montes",
ano:2012,
genero:"Thriller psicológico",
status:"lido",
poster:"https://m.media-amazon.com/images/I/81XqiNjr5OL._UF1000,1000_QL80_.jpg",
sinopse:"Um grupo de jovens participa de um jogo mortal que testa amizade e sobrevivência."
},

{
id:"4",
titulo:"Dias perfeitos",
autor:"Raphael Montes",
ano:2014,
genero:"Thriller psicológico",
status:"lido",
poster:"https://m.media-amazon.com/images/I/911dJOlJkBL._UF1000,1000_QL80_.jpg",
sinopse:"Um thriller sobre obsessão e segredos perigosos."
},

{
id:"5",
titulo:"A empregada",
autor:"Freida McFadden",
ano:2022,
genero:"Mistério",
status:"lido",
poster:"https://images.dlivros.org/Freida-McFadden/empregada-freida-mcfadden_large.webp",
sinopse:"Uma governanta descobre segredos perturbadores na casa onde trabalha."
},

{
id:"6",
titulo:"Uma mulher no escuro",
autor:"Raphael Montes",
ano:2022,
genero:"Thriller psicológico",
status:"lido",
poster:"https://m.media-amazon.com/images/I/91OyxWEVdDL.jpg",
sinopse:"Uma mulher assombrada pelo passado se envolve em uma trama de crimes."
},

{
id:"7",
titulo:"O vilarejo",
autor:"Raphael Montes",
ano:2015,
genero:"Terror",
status:"lido",
poster:"https://m.media-amazon.com/images/I/81JaIN9NExL.jpg",
sinopse:"Contos de terror que revelam os segredos sombrios de uma vila."
},

{
id:"8",
titulo:"Flores para Algernon",
autor:"Daniel Keyes",
ano:1966,
genero:"Ficção científica",
status:"lido",
poster:"https://m.media-amazon.com/images/I/71VrMtcmE9L.jpg",
sinopse:"A vida de Charlie muda após um experimento que aumenta sua inteligência."
},

{
id:"9",
titulo:"A paciente silenciosa",
autor:"Alex Michaelides",
ano:2019,
genero:"Thriller psicológico",
status:"lido",
poster:"https://m.media-amazon.com/images/I/61pn-nW1FtL._UF1000,1000_QL80_.jpg",
sinopse:"Uma mulher mata o marido e nunca mais fala uma palavra."
},

{
id:"10",
titulo:"Uma familia feliz",
autor:"Raphael Montes",
ano:2024,
genero:"Thriller psicológico",
status:"lido",
poster:"https://m.media-amazon.com/images/I/81WjGu5a5ZL.jpg",
sinopse:"Segredos obscuros por trás de uma família aparentemente perfeita."
},

{
id:"11",
titulo:"A mulher na janela",
autor:"A.J. Finn",
ano:2018,
genero:"Thriller psicológico",
status:"lido",
poster:"https://m.media-amazon.com/images/I/91a9tr5nyAL._UF1000,1000_QL80_.jpg",
sinopse:"Uma mulher agorafóbica acredita ter testemunhado um crime."
},

{
id:"12",
titulo:"Amêndoas",
autor:"Won-Pyung Sohn",
ano:2023,
genero:"Juvenil",
status:"lido",
poster:"https://m.media-amazon.com/images/I/81a7PuUDrTL._UF1000,1000_QL80_.jpg",
sinopse:"Um garoto que não consegue sentir emoções aprende sobre empatia."
},

{
id:"13",
titulo:"Casas estranhas",
autor:"Uketsu",
ano:2025,
genero:"Horror psicológico",
status:"lido",
poster:"https://m.media-amazon.com/images/I/81-m2B4F9hL.jpg",
sinopse:"Uma planta de casa aparentemente normal esconde segredos perturbadores."
},


{
id:"14",
titulo:"Parte do Seu Mundo",
autor:"Abby Jimenez",
ano:2022,
genero:"Romance contemporâneo",
status:"lido",
poster:"https://m.media-amazon.com/images/I/71+Ww-fu9FL.jpg",
sinopse:"Alexis, uma médica de família tradicional, se apaixona por Daniel, um carpinteiro mais jovem, e precisa escolher entre cumprir expectativas ou seguir seu coração."
},

{
id:"15",
titulo:"O peso do pássaro morto",
autor:"Aline Bei",
ano:2017,
genero:"Romance / Literatura brasileira",
status:"lido",
poster:"https://m.media-amazon.com/images/I/71vZ6BOtB0L._UF1000,1000_QL80_.jpg",
sinopse:"O livro narra a vida de uma mulher dos 8 aos 52 anos, mostrando como perdas, traumas e amores moldam sua trajetória e amadurecimento."
},

{
  id: "16",
  titulo: "Para Sempre Seu",
  autor: "Abby Jimenez",
  ano: 2023,
  genero: "Romance contemporâneo",
  status: "lido",
  poster: "https://m.media-amazon.com/images/I/71XkuUMEq5L._UF1000,1000_QL80_.jpg",
  sinopse: "Após uma tragédia, Briana aprende a confiar e se entregar ao amor novamente, descobrindo que o passado pode coexistir com um futuro cheio de esperança."
},

{
id:"17",
titulo:"Desenhos ocultos",
autor:"Jason Rekulak",
ano:2022,
genero:"Thriller psicológico",
status:"lido",
poster:"https://m.media-amazon.com/images/I/81cJQuGQQVL._UF1000,1000_QL80_.jpg",
sinopse:"Os desenhos de uma criança revelam algo sobrenatural."
},

{
  id: "18",
  titulo: "A vida é curta demais pra viver o mínimo das coisas",
  autor: "Iandê Albuquerque",
  ano: 2024,
  genero: "Autoajuda / Desenvolvimento pessoal",
  status: "lido",
  poster: "https://m.media-amazon.com/images/I/71E-++cvOAL._AC_UF1000,1000_QL80_.jpg",
  sinopse: "Um convite para viver a vida com mais intensidade e coragem, enfrentando medos e aproveitando cada momento, lembrando que a vida é curta demais para ser vivida de forma mínima." 
},

{
  id: "19",
  titulo: "Quero me pedir desculpas por todas as vezes que me culpei",
  autor: "Iandê Albuquerque",
  ano: 2023,
  genero: "Autoajuda / Desenvolvimento pessoal",
  status: "lido",
  poster: "https://m.media-amazon.com/images/I/716qkgSgxNL._UF1000,1000_QL80_.jpg",
  sinopse: "Uma obra que convida o leitor a se perdoar, deixar a culpa para trás e resgatar o amor-próprio, aprendendo a viver de forma mais leve e consciente."
},

{
  id: "20",
  titulo: "A Última Carta",
  autor: "Rebecca Yarros",
  ano: 2025,
  genero: "Romance contemporâneo",
  status: "lido",
  poster: "https://m.media-amazon.com/images/I/81NjNkmjBqL.jpg",
  sinopse: "Beckett, um soldado endurecido pela guerra, atende ao último pedido do amigo morto e vai cuidar de sua irmã Ella e seus filhos em Telluride. A conexão que cresce entre eles, forjada em cartas e dor, desafia segredos, luto e medo, enquanto dois corações aprendem a amar e recomeçar." 
},

{
  id: "21",
  titulo: "Até o Fim do Verão",
  autor: "Abby Jimenez",
  ano: 2024,
  genero: "Romance contemporâneo",
  status: "lido",
  poster: "https://m.media-amazon.com/images/I/81LcML07DAL.jpg",
  sinopse:
    "Após um verão intenso e inesperado, dois corações que não deveriam se encontrar precisam decidir se o que viveram à beira-mar pode sobreviver às suas realidades de volta à rotina — aprendendo que o amor verdadeiro pode aparecer nos momentos mais improváveis."
},

{
  id: "22",
  titulo: "Prometa que vai se lembrar de mim",
  autor: "Abby Jimenez",
  ano: 2023,
  genero: "Romance contemporâneo",
  status: "lido",
  poster: "https://m.media-amazon.com/images/I/81pO4kHuYTL._AC_UF1000,1000_QL80_.jpg",
  sinopse:
    "Após uma perda devastadora, dois corações se encontram num caminho inesperado entre lembranças, saudade e amor. 'Prometa que vai se lembrar de mim' é uma história sobre resiliência, cura e a força de manter viva a memória de quem amamos enquanto abraça a chance de recomeçar."
},

{
  id: "23",
  titulo: "Playlist para um Final Feliz",
  autor: "Abby Jimenez",
  ano: 2024,
  genero: "Romance contemporâneo",
  status: "quero ler",
  poster: "https://m.media-amazon.com/images/I/71+ML0MzCkL.jpg",
  sinopse:
    "Dois anos após perder o noivo, Sloan ainda não conseguiu seguir em frente — até que um cãozinho perdido entra em sua vida e começa a transformar seu coração. Quando o verdadeiro dono aparece, um músico em turnê, Sloan e Jason se aproximam aos poucos por mensagens e telefonemas, descobrindo que amor e cura podem surgir de formas inesperadas, mesmo entre desafios e inseguranças." 
},

{
  id: "24",
  titulo: "As Irmãs Blue",
  autor: "Coco Mellors",
  ano: 2024,
  genero: "Romance contemporâneo / Família",
  status: "quero ler",
  poster: "https://m.media-amazon.com/images/I/71HzmtVEWIL.jpg",
  sinopse:
    "Após a morte inesperada da irmã Nicky, as três irmãs Blue — Avery, Bonnie e Lucky — precisam retornar a Nova York para enfrentar o passado, confrontar feridas antigas e lidar com suas diferenças enquanto tentam impedir a venda do apartamento onde cresceram. Uma história sobre luto, identidade, perdão e redescobrir a vida."},
    
{
  id: "25",
  titulo: "Minha Melhor Parte",
  autor: "Hannah Bonam",
  ano: 2023,
  genero: "Romance contemporâneo",
  status: "lido",
  poster: "https://m.media-amazon.com/images/I/81A7dIAnhhL.jpg",
  sinopse:
    "Uma história sensível sobre amor, cura e reinvenção. Após uma fase marcada pela dor e inseguranças, a protagonista reencontra forças para viver e amar novamente quando cruza caminhos com alguém especial que a faz enxergar sua melhor versão, descobrindo que o amor pode nascer das partes que mais duvidamos em nós mesmos."
},

{
id:"26",
titulo:"Imperfeitos",
autor:"Christina Lauren",
ano:2022,
genero:"Comédia romântica",
status:"lido",
poster:"https://m.media-amazon.com/images/I/616U6mSP3lL._AC_UF1000,1000_QL80_.jpg",
sinopse:"Dois rivais fingem ser um casal durante uma viagem."
},

{
id:"27",
titulo:"Amor teoricamente",
autor:"Ali Hazelwood",
ano:2023,
genero:"Comédia romântica",
status:"lido",
poster:"https://m.media-amazon.com/images/I/81iUrbors9L.jpg",
sinopse:"Uma física teórica se envolve com um rival acadêmico."
},

{
id:"28",
titulo:"Se não fosse por você",
autor:"Laura Amorim",
ano:2022,
genero:"Comédia romântica",
status:"lido",
poster:"https://m.media-amazon.com/images/I/81F8bXAWIgL._UF1000,1000_QL80_.jpg",
sinopse:"Um namoro de mentira acaba virando algo real."
},

{
id:"29",
titulo:"Olá, estranho",
autor:"Katherine Center",
ano:2025,
genero:"Romance",
status:"lido",
poster:"https://m.media-amazon.com/images/I/71M-rZJ6OCL.jpg",
sinopse:"Uma artista perde a capacidade de reconhecer rostos."
},

{
id:"30",
titulo:"Pedra Papel Tesoura",
autor:"Alice Feeney",
ano: 2021,
genero:"Thriller psicológico",
status:"lendo",
poster:"https://darkside.vtexassets.com/arquivos/ids/194843/pedra_papel_mini_capa.png?v=638459378197670000",
totalPaginas: 520,
paginasLidas: 180,
sinopse:"Um casal tenta salvar o casamento em uma viagem isolada cheia de segredos."
},

{
id: "31",
titulo: "Se você me entende, por favor me explica ",
autor: "Pedro Salomão",
ano: 2020,
genero: "Poesia",
status: "lido",
poster: "https://m.media-amazon.com/images/I/719udrTdYDL.jpg",
sinopse: "É uma obra poética que reflete sobre a inconstância da vida e a transformação pessoal"
},

{
  id: "32",
  titulo: "Sete anos entre nós",
  autor: "Ashley Poston",
  ano: 2025 ,
  genero: "Romance contemporâneo",
  status: "quero ler",
  poster: "https://m.media-amazon.com/images/I/512ds3MUCfL._AC_UF1000,1000_QL80_.jpg",
  sinopse: "Clementine conhece um homem misterioso em seu apartamento, mas descobre que ele vive sete anos no passado. Entre encontros impossíveis e sentimentos crescentes, ela precisa decidir se vale a pena lutar por um amor que desafia o tempo."
},

{
  id: "33",
  titulo: "Depois das brasas",
  autor: "Aly Martinez",
  ano: 2023,
  genero: "Romance contemporâneo",
  status: "quero ler",
  poster: "https://m.media-amazon.com/images/I/81mHTQ0dp-L._UF1000,1000_QL80_.jpg",
  sinopse: "Após uma explosão devastadora tirar a vida de seus cônjuges, Bree e Eason se unem pela dor e pela responsabilidade de cuidar de seus filhos. Enquanto tentam reconstruir suas vidas, uma amizade inesperada surge e pode se transformar em um amor capaz de nascer das cinzas da tragédia."
},

{
  id: "34",
  titulo: "O rouxinol",
  autor: "Kristin Hannah",
  ano: 2015,
  genero: "Romance histórico",
  status: "quero ler",
  poster: "https://m.media-amazon.com/images/I/71fkOQuKS5L._AC_UF1000,1000_QL80_.jpg",
  sinopse: "Durante a ocupação nazista na França, duas irmãs enfrentam a guerra de maneiras diferentes enquanto lutam para sobreviver e proteger quem amam."
},

{
  id: "35",
  titulo: "Tudo que deixamos inacabado",
  autor: "Rebecca Yarros",
  ano: 2021,
  genero: "Romance contemporâneo",
  status: "quero ler",
  poster: "https://m.media-amazon.com/images/I/8148ztBU3BL._AC_UF1000,1000_QL80_.jpg",
  sinopse: "Depois da morte de sua famosa bisavó Scarlett Stanton, Georgia Stanton herda a missão de terminar o último romance que ela deixou inacabado. Para isso, ela precisa trabalhar ao lado de Noah Harrison, um escritor arrogante e best-seller contratado pela editora. Enquanto analisam os capítulos e cartas deixados por Scarlett, eles descobrem uma intensa história de amor do passado entre Scarlett e o piloto Jameson, durante a Segunda Guerra Mundial. Entre conflitos, revelações e sentimentos inesperados, Georgia e Noah percebem que o passado e o presente podem estar mais conectados do que imaginavam."
},

{
  id: "36",
  titulo: "A vida é muito curta",
  autor: "Abby Jimenez",
  ano: 2021 ,
  genero: "Romance contemporâneo",
  status: "quero ler",
  poster: "https://m.media-amazon.com/images/I/71Oeu0eJv6L.jpg",
  sinopse: "Vanessa Price vive intensamente cada dia, acreditando que sua vida pode ser curta devido a uma doença genética que já afetou sua família. Quando precisa cuidar inesperadamente de sua sobrinha, sua rotina muda completamente — e tudo se complica ainda mais com a chegada de Adrian Copeland, um advogado gentil e organizado que se torna seu vizinho. Enquanto lidam com desafios pessoais, os dois desenvolvem uma conexão inesperada que os faz repensar o amor e o futuro."
},

{
  id: "37",
  titulo: "Apenas amigos?",
  autor: "Abby Jimenez",
  ano: 2022 ,
  genero: "Romance contemporâneo",
  status: "lendo",
   totalPaginas: 392,
  paginasLidas: 182,
  poster: "https://m.media-amazon.com/images/I/71LZGsVl7eL.jpg",
  sinopse: "Kristen Petersen está determinada a manter seu coração protegido após experiências amorosas difíceis. Quando conhece Josh Copeland, um homem aparentemente perfeito, surge uma forte atração — mas há um problema: ela acredita que ele nunca poderá ser mais do que um amigo. Enquanto enfrentam seus próprios traumas e inseguranças, Kristen e Josh precisam decidir se vale a pena arriscar a amizade por algo mais profundo." 
},

{
  id: "38",
  titulo: "Corte de espinhos e rosas",
  autor: "Sarah J. Maas",
  ano: 2015,
  genero: "Fantasia, romance // Ficção jovem adulta",
  status: "quero ler",
  poster: "https://m.media-amazon.com/images/I/81qMLIEhMYL.jpg",
  sinopse: "Feyre Archeron é uma jovem caçadora que luta para sustentar sua família em um mundo dividido entre humanos e feéricos. Após matar um lobo na floresta, ela é levada para o reino mágico de Prythian como punição, onde descobre que o animal era, na verdade, uma criatura feérica. Lá, Feyre passa a conviver com Tamlin, um poderoso grão-senhor, e acaba envolvida em uma trama sombria que ameaça todo o reino. Entre perigos, magia e romance, ela precisa encontrar uma forma de salvar a si mesma e aqueles que ama."  
},

{
  id: "39",
  titulo: "Quarta asa",
  autor: "Rebecca Yarros",
  ano: 2024,
  genero: "Romantasia",
  status: "quero ler",
  poster: "https://m.media-amazon.com/images/I/91d26e09EeL.jpg",
  sinopse: "A história acompanha Violet Sorrengail, uma jovem frágil que é forçada a entrar numa academia militar brutal onde os alunos treinam para se tornar cavaleiros de dragões. Lá, ela precisa sobreviver a provas mortais, fazer alianças e enfrentar inimigos — inclusive o misterioso e perigoso Xaden. Enquanto luta para não morrer, Violet descobre segredos sobre o reino e sobre si mesma."  
}

];

const ListaLivros = ({ navigation }) => {

  const abrirLivro = (livro) => {
    navigation.navigate("DetalhesLivros", { livro });
  };

  const renderLivro = ({ item }) => {
    const progresso = item.totalPaginas
  ? Math.round((item.paginasLidas / item.totalPaginas) * 100)
  : null;
  return (
    <TouchableOpacity
      style={styles.livroContainer}
      onPress={() => abrirLivro(item)}
    >
      {/* Capa do livro */}
      <Image source={{ uri: item.poster }} style={styles.poster} />

      <View style={styles.infoContainer}>
        {/* Título, autor e ano/gênero */}
        <Text style={styles.titulo}>{item.titulo}</Text>
        <Text style={styles.autor}>{item.autor}</Text>
        <Text style={styles.ano}>{item.ano} • {item.genero}</Text>
        {progresso !== null && (
  <>
    <Text style={styles.progressoTexto}>
      {progresso}% lido
    </Text>

    <View style={styles.barra}>
      <View
        style={[
          styles.barraProgresso,
          { width: `${progresso}%` }
        ]}
      />
    </View>
  </>
)}
)}
)}

        {/* Etiqueta de status embaixo */}
        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor:
                item.status === 'lido'
                  ? '#4caf50'   // verde
                  : item.status === 'quero ler'
                  ? '#f44336'   // vermelho
                  : '#ff9800',  // laranja (se quiser manter "lendo")
        paddingVertical: 4,
        paddingHorizontal: 10,
        borderRadius: 12,
        alignSelf: 'flex-start', // ajusta a largura ao texto
        marginTop: 8, 
            },
          ]}
        >
          <Text style={styles.statusTexto}>
            {item.status === 'lido'
              ? 'Lido'
              : item.status === 'quero ler'
              ? 'Quero Ler'
              : 'Lendo'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
  
};

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={livros}
        renderItem={renderLivro}
        keyExtractor={(item) => item.id}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a1a",
    padding: 16
  },
  livroContainer: {
    flexDirection: "row",
    backgroundColor: "#2d2d2d",
    borderRadius: 12,
    marginBottom: 16,
    padding: 12
  },
  poster: {
    width: 80,
    height: 120,
    borderRadius: 8
  },
  infoContainer: {
    marginLeft: 12,
    justifyContent: "center",
    flex:1
  },
  titulo: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff"
  },
  autor: {
    fontSize: 14,
    color: "#aaa"
  },
  ano: {
    fontSize: 14,
    color: "#ccc"
  },
  progressoTexto: {
  color: "#90caf9",
  fontSize: 13,
  marginTop: 6
},

barra: {
  height: 6,
  backgroundColor: "#444",
  borderRadius: 5,
  marginTop: 4,
  overflow: "hidden"
},

barraProgresso: {
  height: "100%",
  backgroundColor: "#4caf50"
}
});

export default ListaLivros;