// PegButton.jsx — botón animado con haptic feedback y responsive
import React, { useRef } from "react";
import { Animated, Pressable, Text, StyleSheet } from "react-native";
import * as Haptics from "expo-haptics";
import {
  responsiveWidth,
  responsiveHeight,
  responsiveFontSize,
} from "react-native-responsive-dimensions";

export default function PegButton({ label, onPress, style, disabled }) {
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); // vibración sutil
    Animated.spring(scale, {
      toValue: 0.94,
      useNativeDriver: true,
      speed: 40,
      bounciness: 0,
    }).start();
  };

  const pressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 40,
      bounciness: 6,
    }).start();
  };

  const handlePress = () => {
    if (typeof onPress === "function") {
      onPress();
    }
  };

  return (
    <Pressable
      onPress={handlePress}
      onPressIn={pressIn}
      onPressOut={pressOut}
      disabled={disabled}
      style={({ pressed }) => [
        styles.wrapper,
        style,
        pressed && styles.pressedWrapper,
      ]}
    >
      <Animated.View
        style={[
          styles.button,
          { transform: [{ scale }] },
          disabled && styles.disabled,
        ]}
      >
        <Text style={styles.label}>{label}</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: responsiveHeight(1),
  },
  pressedWrapper: {
    opacity: 0.95,
  },
  button: {
    backgroundColor: "#c79a66", // madera clara
    paddingVertical: responsiveHeight(1.8),
    paddingHorizontal: responsiveWidth(6),
    borderRadius: responsiveWidth(4),
    borderWidth: 2,
    borderColor: "#8b5e34",
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 6,
    alignItems: "center",
    justifyContent: "center",
    minWidth: responsiveWidth(30),
  },
  label: {
    color: "#fff8e0",
    fontWeight: "700",
    fontSize: responsiveFontSize(2.2),
    textShadowColor: "rgba(0,0,0,0.25)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  disabled: {
    backgroundColor: "#a88f77",
    borderColor: "#7f6a52",
  },
});



















// // PegButton.jsx — botón animado estilo madera (sin imágenes)
// import React, { useRef } from 'react';
// import { Animated, Pressable, Text, StyleSheet } from 'react-native';

// export default function PegButton({ label, onPress, style, disabled }) {
//   const scale = useRef(new Animated.Value(1)).current;
//   const shadowOffset = useRef(new Animated.Value(6)).current; // para "hundir" sombra
//   const pressIn = () => {
//   Animated.spring(scale, { toValue: 0.95, useNativeDriver: true, speed: 40, bounciness: 0 }).start();
// };
// const pressOut = () => {
//   Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 40, bounciness: 6 }).start();
// };

//   return (
//     <Pressable
//       onPress={onPress}
//       onPressIn={pressIn}
//       onPressOut={pressOut}
//       disabled={disabled}
//       style={({ pressed }) => [styles.wrapper, style, pressed && styles.pressedWrapper]}
//     >
//       <Animated.View
//         style={[
//           styles.button,
//           { transform: [{ scale }], shadowOffset: { width: 0, height: 6 } },
//           disabled && styles.disabled,
//         ]}
//       >
//         <Text style={styles.label}>{label}</Text>
//       </Animated.View>
//     </Pressable>
//   );
// }

// const styles = StyleSheet.create({
//   wrapper: {
//     marginVertical: 8,
//   },
//   pressedWrapper: {
//     opacity: 0.95,
//   },
//   button: {
//     backgroundColor: '#c79a66', // madera clara
//     paddingVertical: 12,
//     paddingHorizontal: 24,
//     borderRadius: 14,
//     borderWidth: 2,
//     borderColor: '#8b5e34',
//     shadowColor: '#000',
//     shadowOpacity: 0.35,
//     shadowRadius: 6,
//     elevation: 6,
//     alignItems: 'center',
//     justifyContent: 'center',
//     minWidth: 100,
//   },
//   label: {
//     color: '#fff8e0',
//     fontWeight: '700',
//     fontSize: 18,
//     textShadowColor: 'rgba(0,0,0,0.25)',
//     textShadowOffset: { width: 1, height: 1 },
//     textShadowRadius: 2,
//   },
//   disabled: {
//     backgroundColor: '#a88f77',
//     borderColor: '#7f6a52',
//   },
// });
