import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './navigation/rootNavigation';
import { CartProvider } from './context/cartContext';

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </CartProvider>
  );
}