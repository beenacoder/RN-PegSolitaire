import { useState } from 'react';
import { View, ImageBackground, StyleSheet, Text, SafeAreaView, useWindowDimensions, Image } from 'react-native';
import PegSolitaire from './src/components/PegSolitaire';
import PegButton from './src/components/PegButton';
import maderaFondo from './assets/madera_fondo.jpg';
import { TutorialModal } from './src/components/TutorialModal';
import logo from './assets/logo.png';
import { TABLEROS } from './src/utils/board';

export default function App() {
  const [pantalla, setPantalla] = useState('menu');
  const [showTutorial, setShowTutorial] = useState(false);
  const [tableroSeleccionado, setTableroSeleccionado] = useState(null);
  const { width, height } = useWindowDimensions();

  const salirApp = () => {
    if (Platform.OS === 'android') {
      BackHandler.exitApp();
    }
  };

  const titleFontSize = Math.min(width * 0.1, 42);
  const menuGap = Math.max(15, height * 0.02);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {pantalla === 'menu' && (
        <ImageBackground source={maderaFondo} style={styles.fondo}>
          {showTutorial && (
            <TutorialModal visible={showTutorial} onClose={() => setShowTutorial(false)} />
          )}

          <View style={styles.container}>
            <Image
              style={[styles.image, { width: width * 0.6, height: (width * 0.6) * 0.9 }]}
              source={logo}
              resizeMode="contain"
            />

            <View style={[styles.menu, { gap: menuGap }]}>
              <PegButton label="▶ Jugar" onPress={() => setPantalla('juego')} />
              <PegButton label="Instrucciones" onPress={() => setShowTutorial(true)} />
              <PegButton label="❌ Salir" onPress={salirApp} />
            </View>
          </View>
        </ImageBackground>
      )}

      {pantalla === 'juego' && (
        <PegSolitaire
          tablero={tableroSeleccionado}
          onVolver={() => {
            setPantalla('menu');
            setTableroSeleccionado(null);
          }}
          onSeleccionarTablero={(tablero) => setTableroSeleccionado(tablero)}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fondo: {
    flex: 1,
    resizeMode: 'cover',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  menu: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
});





















// import { useState } from 'react';
// import { View, ImageBackground, StyleSheet, Text, SafeAreaView, useWindowDimensions, Image } from 'react-native';
// import PegSolitaire from './src/components/PegSolitaire';
// import PegButton from './src/components/PegButton';
// import maderaFondo from './assets/madera_fondo.jpg';
// import { TutorialModal } from './src/components/TutorialModal';
// import logo from './assets/logo.png';
// import { TABLEROS } from './src/utils/board';

// export default function App() {
//   const [pantalla, setPantalla] = useState('menu');
//   const [showTutorial, setShowTutorial] = useState(false);
//   const [tableroSeleccionado, setTableroSeleccionado] = useState(null); // 👈 nuevo estado
//   const { width, height } = useWindowDimensions();

//   const salirApp = () => {
//     if (Platform.OS === 'android') {
//       BackHandler.exitApp();
//     }
//   };

//   const titleFontSize = Math.min(width * 0.1, 42);
//   const menuGap = Math.max(15, height * 0.02);

//   return (
//     <SafeAreaView style={{ flex: 1 }}>
//       {pantalla === 'menu' && (
//         <ImageBackground source={maderaFondo} style={styles.fondo}>
//           {showTutorial && (
//             <TutorialModal visible={showTutorial} onClose={() => setShowTutorial(false)} />
//           )}

//           <View style={styles.container}>
//             <Image
//               style={[
//                 styles.image,
//                 { width: width * 0.6, height: (width * 0.6) * 0.9 }
//               ]}
//               source={logo}
//               resizeMode="contain"
//             />

//             <View style={[styles.menu, { gap: menuGap }]}>
//               <Text style={{ fontSize: titleFontSize, color: 'white', fontWeight: 'bold' }}>
//                 Selecciona un tablero
//               </Text>

//               <PegButton label="▶ Clásico" onPress={() => {
//                 setTableroSeleccionado(TABLEROS.clasico);
//                 setPantalla('juego');
//               }} />

//               <PegButton label="▶ Mini" onPress={() => {
//                 setTableroSeleccionado(TABLEROS.mini);
//                 setPantalla('juego');
//               }} />

//               <PegButton label="▶ Plus" onPress={() => {
//                 setTableroSeleccionado(TABLEROS.plus);
//                 setPantalla('juego');
//               }} />

//               <PegButton label="Instrucciones" onPress={() => setShowTutorial(true)} />
//               <PegButton label="❌ Salir" onPress={salirApp} />
//             </View>
//           </View>
//         </ImageBackground>
//       )}

//       {pantalla === 'juego' && tableroSeleccionado && (
//         <PegSolitaire tablero={tableroSeleccionado} onVolver={() => setPantalla('menu')} />
//       )}
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   fondo: {
//     flex: 1,
//     resizeMode: 'cover',
//   },
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 20,
//   },
//   menu: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     width: '100%',
//   },
// });


























// import { useState } from 'react';
// import { View, ImageBackground, StyleSheet, Text, SafeAreaView, useWindowDimensions, Image } from 'react-native';
// import PegSolitaire from './src/components/PegSolitaire';
// import PegButton from './src/components/PegButton';
// import maderaFondo from './assets/madera_fondo.jpg';
// import { TutorialModal } from './src/components/TutorialModal';
// import logo from './assets/logo.png'

// export default function App() {
//   const [pantalla, setPantalla] = useState('menu');
//   const [showTutorial, setShowTutorial] = useState(false);
//   const { width, height } = useWindowDimensions();

//   const salirApp = () => {
//     if (Platform.OS === 'android') {
//       BackHandler.exitApp();
//     }
//     // en iOS no hace nada porque no está permitido cerrar la app
//   };

//   // Ajustar tamaños dinámicos
//   const titleFontSize = Math.min(width * 0.1, 42); // máximo 42, pero escala en pantallas chicas
//   const menuGap = Math.max(15, height * 0.02); // separación proporcional al alto

//   return (
//     <SafeAreaView style={{ flex: 1 }}>
//       {pantalla === 'menu' && (
//         <ImageBackground source={maderaFondo} style={styles.fondo}>
//           {showTutorial && (
//             <TutorialModal visible={showTutorial} onClose={() => setShowTutorial(false)} />
//           )}

//           <View style={styles.container}>
//             <Image
//               style={[
//                 styles.image,
//                 { width: width * 0.6, height: (width * 0.6) * 0.9 } // ancho 60% del ancho de pantalla, alto en proporción
//               ]}
//               source={logo}
//               resizeMode="contain"
//             />

            
//             <View style={[styles.menu, { gap: menuGap }]}>
//               <PegButton label="▶ Jugar" onPress={() => setPantalla('juego')} />
//               <PegButton label="Instrucciones" onPress={() => setShowTutorial(true)} />
//               <PegButton label="❌ Salir" onPress={salirApp} />
//             </View>
//           </View>
//         </ImageBackground>
//       )}

//       {pantalla === 'juego' && (
//         <PegSolitaire onVolver={() => setPantalla('menu')} />
//       )}
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   fondo: {
//     flex: 1,
//     resizeMode: 'cover',
//   },
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 20,
//   },
//   menu: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     width: '100%',
//   },
// });
