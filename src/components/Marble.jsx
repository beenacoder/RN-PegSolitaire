// src/components/Marble.js
import React from 'react';
import { Pressable, Animated, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

// Escala en base al ancho de pantalla (ej: en móviles chicos será más chico)
const BASE_SIZE = 48;
const SCALE = width / 400; // 400 ≈ tamaño de referencia (pantallas medianas)
const MARBLE_SIZE = BASE_SIZE * SCALE;

export default function Marble({ x, y, animatedXY, onPress, isSelected }) {
  const handlePress = () => {
    if (typeof onPress === 'function') onPress(x, y);
  };

  return (
    <Animated.View
      style={{
        position: 'absolute',
        width: MARBLE_SIZE,
        height: MARBLE_SIZE,
        transform: animatedXY.getTranslateTransform(), // mantiene animación
      }}
    >
      <Pressable
        onPress={handlePress}
        style={{
          width: '100%',
          height: '100%',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        android_ripple={{ color: 'rgba(0,0,0,0.1)' }}
      >
        {/* Base / cuerpo (madera) */}
        <Animated.View
          style={{
            width: MARBLE_SIZE * 0.7,
            height: MARBLE_SIZE * 0.3,
            borderRadius: MARBLE_SIZE * 0.18,
            backgroundColor: '#8B4513',
            marginTop: MARBLE_SIZE * 0.45,
            shadowColor: '#000',
            shadowOffset: { width: 2, height: 4 },
            shadowOpacity: 0.35,
            shadowRadius: 4,
            elevation: 4,
          }}
        />

        {/* Tapa roja (parte superior) */}
        <Animated.View
          style={{
            position: 'absolute',
            top: 0,
            width: MARBLE_SIZE * 0.7,
            height: MARBLE_SIZE * 0.7,
            borderRadius: MARBLE_SIZE * 0.35,
            backgroundColor: '#b30000',
            borderWidth: isSelected ? 2 : 0,
            borderColor: isSelected ? '#fff' : 'transparent',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.6,
            shadowRadius: 3,
          }}
        />
      </Pressable>
    </Animated.View>
  );
}
















// // src/components/Marble.js
// import React from 'react';
// import { Pressable, Animated } from 'react-native';

// const MARBLE_SIZE = 48; // debe coincidir con el offset que se usa en PegSolitaire

// export default function Marble({ x, y, animatedXY, onPress, isSelected }) {
//   const handlePress = () => {
//     if (typeof onPress === 'function') onPress(x, y);
//   };

//   return (
//     <Animated.View
//       style={{
//         position: 'absolute',
//         width: MARBLE_SIZE,
//         height: MARBLE_SIZE,
//         // animatedXY ya contiene la posición absoluta (incluye offset para centrar)
//         transform: animatedXY.getTranslateTransform(),
//       }}
//     >
//       <Pressable
//         onPress={handlePress}
//         style={{
//           width: '100%',
//           height: '100%',
//           alignItems: 'center',
//           justifyContent: 'center',
//         }}
//         android_ripple={{ color: 'rgba(0,0,0,0.1)' }}
//       >
//         {/* Base / cuerpo (madera) */}
//         <Animated.View
//           style={{
//             width: 34,
//             height: 14,
//             borderRadius: 9,
//             backgroundColor: '#8B4513',
//             marginTop: 22,
//             shadowColor: '#000',
//             shadowOffset: { width: 2, height: 4 },
//             shadowOpacity: 0.35,
//             shadowRadius: 4,
//             elevation: 4,
//           }}
//         />

//         {/* Tapa roja (parte superior) */}
//         <Animated.View
//           style={{
//             position: 'absolute',
//             top: 0,
//             width: 34,
//             height: 34,
//             borderRadius: 17,
//             backgroundColor: '#b30000',
//             borderWidth: isSelected ? 2 : 0,
//             borderColor: isSelected ? '#fff' : 'transparent',
//             shadowColor: '#000',
//             shadowOffset: { width: 0, height: 2 },
//             shadowOpacity: 0.6,
//             shadowRadius: 3,
//           }}
//         />
//       </Pressable>
//     </Animated.View>
//   );
// }


