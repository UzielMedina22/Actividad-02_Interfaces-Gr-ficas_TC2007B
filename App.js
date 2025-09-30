import { StyleSheet, Text, View, Image, SectionList } from 'react-native';

const Cell = (props) => {
  const randomNumber = Math.floor(Math.random() * 100 + 50);
  return (
    <View style={styles.profContainer}>
      <Text>{props.id}.</Text>
      <Image
        style={styles.profImage}
        source={{
          uri: `https://picsum.photos/${randomNumber}`,
          width: 100,
          height: 100,
        }}
      />
      <Text> Hola, soy {props.name}.</Text>
    </View>
  );
};

const Header = (props) => {
  return (
    <Text style={styles.header}> {props.name} </Text>
  );
}

const DATA = [
  {
    title: "Profesores",
    data: [
      {id: 1, name: "Mario"},
      {id: 2, name: "Edgar"},
      {id: 3, name: "Armando"},
      {id: 4, name: "Federico"}
    ]
  },
  {
    title: "Alumnos",
    data: [
      {id: 1, name: "Uziel"},
      {id: 2, name: "Jorge"},
      {id: 3, name: "Rubén"},
      {id: 4, name: "Felipe"},
      {id: 5, name: "Nicolás"},
      {id: 6, name: "Pablo"},
      {id: 7, name: "Miguel"},
      {id: 8, name: "Sebastián"},
      {id: 9, name: "Luis Pablo"},
      {id: 10, name: "Araceli"}
    ]
  }
]

export default App = () => {
  return (
    <SectionList 
      sections={DATA}
      keyExtractor={(item) => item.id}
      renderItem={({item}) => <Cell id={item.id} name={item.name} />}
      renderSectionHeader = {
        ({section: {title}}) => <Header name={title}/>}
    />
  );
};

const styles = StyleSheet.create({
  profContainer: {
    flexDirection: 'row',
    padding: 10,
    margin: 10,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  profImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginLeft: 10,
    marginRight: 10
  },
  header: {
    fontSize: 24,
    fontWeight: "bold"
  }
});
