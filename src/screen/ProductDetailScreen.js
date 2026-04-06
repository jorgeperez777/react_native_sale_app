import * as React from 'react';
import { Dimensions, Image, Text, View } from 'react-native';
import { getProduct } from '../services/ProductService';

const ProductDetailScreen = props => {
  const { slug = null } = props.route.params;
  const [product, setProduct] = React.useState({});
  const [isLoading, setIsLoading] = React.useState(true);
  const { width, height } = Dimensions.get('window');

  React.useEffect(() => {
    getProduct({ slug: slug })
      .then(response => setProduct(response.data.data))
      .catch(error => console.log(error, 'error'))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <View>
      <Image
        source={{ uri: product.url_image }}
        alt={product.name}
        style={{
          width: width, // Hace que la imagen ocupe el 100% del ancho disponible
          height: height / 10, // Altura de la imagen adaptada al ancho
          resizeMode: 'contain', // Asegura que la imagen se recorte y se ajuste bien
          backgroundColor: 'gray',
        }}
      />
      <Text>{product.name}</Text>
    </View>
  );
};

export default ProductDetailScreen;
