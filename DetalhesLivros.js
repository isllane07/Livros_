import React from "react";
import { View, Text, Image, StyleSheet, ScrollView } from "react-native";

const DetalhesLivros = ({ route }) => {

  const { livro } = route.params;

  return (
    <ScrollView style={styles.container}>

      <Image source={{ uri: livro.poster }} style={styles.poster} />

      <Text style={styles.titulo}>{livro.titulo}</Text>

      <Text style={styles.autor}>{livro.autor}</Text>

      <Text style={styles.info}>
        {livro.ano} • {livro.genero}
      </Text>

      <Text style={styles.sinopse}>{livro.sinopse}</Text>

    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a1a",
    padding: 20
  },
  poster: {
    width: 250,
    height: 350,
    alignSelf: "center",
    borderRadius: 12,
    marginBottom: 20
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff"
  },
  autor: {
    fontSize: 18,
    color: "#ccc",
    marginBottom: 8
  },
  info: {
    fontSize: 16,
    color: "#aaa",
    marginBottom: 16
  },
  sinopse: {
    fontSize: 16,
    color: "#ddd",
    lineHeight: 22
  }
});

export default DetalhesLivros;