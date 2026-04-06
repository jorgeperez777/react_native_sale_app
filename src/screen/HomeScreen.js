import React, { useEffect } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { getProducts } from '../services/ProductService';

const HomeScreen = ({ navigation }) => {
  const [isLoading, setIsLoading] = React.useState(true);
  const [listProducts, setListProducts] = React.useState(true);
  const { width, height } = Dimensions.get('window');

  React.useEffect(() => {
    setIsLoading(true);
    getProducts({ size_items: 10, page: 1 })
      .then(response => setListProducts(response.data.data))
      .catch(error => console.log(error, 'error'))
      .finally(() => setIsLoading(false));
  }, []);

  const onPressItem = item => {
    navigation.navigate('ProductDetailScreen', { slug: item.slug });
  };

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={listProducts}
        keyExtractor={(item, _index) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => onPressItem(item)}>
            <Image
              source={{ uri: item.url_image }}
              alt={item.name}
              style={{
                width: width, // Hace que la imagen ocupe el 100% del ancho disponible
                height: height / 10, // Altura de la imagen adaptada al ancho
                resizeMode: 'contain', // Asegura que la imagen se recorte y se ajuste bien
                backgroundColor: 'gray',
              }}
            />
            <Text>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default HomeScreen;
